// Imports a subject's Markdown content (see content/README.md) into the CMS. Safe to re-run: it updates in place.
// Usage: pnpm payload run src/scripts/importContent.ts [contentDir] [programSlug] [subjectSlug]
import config from '@payload-config'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import fs from 'fs'
import { slug } from 'github-slugger'
import path from 'path'
import { getPayload, type Where } from 'payload'

import { resourceEditor } from '../collections/Resources'
import type { Resource } from '../payload-types'

const [dir = 'content/class-10/science', programSlug = 'class-10', subjectSlug = 'science'] = process.argv.slice(2)

type Unit = { number: number; slug: string; title: string }

const payload = await getPayload({ config })
const editorConfig = await editorConfigFactory.fromEditor({ config: payload.config, editor: resourceEditor })
const failures: string[] = []

const paragraph = (text: string) => ({
  root: {
    type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const,
    children: [{
      type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0,
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    }],
  },
})

const download = (url: string) =>
  fetch(url, { headers: { 'User-Agent': 'GyanSetuContentImporter/1.0' }, signal: AbortSignal.timeout(30_000) })

// Copies an external image into the Media library once (keyed by its URL) and returns the media id.
async function importImage(url: string, alt: string, title: string) {
  const existing = (await payload.find({ collection: 'media', where: { sourceUrl: { equals: url } }, limit: 1 })).docs[0]
  if (existing) return existing.id
  const t0 = Date.now()
  let res = await download(url)
  // Wikimedia rate-limits bursts with 429: wait (Retry-After if given) and try again a few times.
  for (let attempt = 1; res.status === 429 && attempt <= 4; attempt++) {
    const wait = (Number(res.headers.get('retry-after')) || 5 * attempt) * 1000
    payload.logger.warn(`Rate limited, retrying in ${wait / 1000}s: ${url}`)
    await new Promise((r) => setTimeout(r, wait))
    res = await download(url)
  }
  const type = res.headers.get('content-type') ?? ''
  if (!res.ok || !type.startsWith('image/')) throw new Error(`${res.status} ${type}`)
  const data = Buffer.from(await res.arrayBuffer())
  const [caption, credit] = title.split(/\s*Credit:\s*/)
  const doc = await payload.create({
    collection: 'media',
    data: { alt, caption: caption ? paragraph(caption.trim()) : undefined, credit: credit?.trim(), sourceUrl: url },
    file: { data, mimetype: type.split(';')[0]!, name: decodeURIComponent(url.split('/').pop()!), size: data.length },
  })
  payload.logger.info(`Image ${doc.id} saved in ${Date.now() - t0} ms: ${doc.filename}`)
  return doc.id
}

const IMAGE_LINE = /^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)\s*$/

// Image lines become placeholder paragraphs, then upload nodes after conversion (the converter has no image support).
async function toRichText(file: string) {
  const images: { alt: string; url: string; title: string }[] = []
  const markdown = fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .map((line) => {
      const m = line.match(IMAGE_LINE)
      if (!m) return line
      images.push({ alt: m[1]!, url: m[2]!, title: m[3] ?? '' })
      return `@@IMG${images.length - 1}@@`
    })
    .join('\n')
  const state = convertMarkdownToLexical({ editorConfig, markdown })
  const children = []
  for (const node of state.root.children as any[]) {
    const text = node.type === 'paragraph' && node.children?.length === 1 ? node.children[0].text : null
    const m = typeof text === 'string' ? text.match(/^@@IMG(\d+)@@$/) : null
    if (!m) {
      children.push(node)
      continue
    }
    const img = images[Number(m[1])]!
    try {
      const id = await importImage(img.url, img.alt, img.title)
      children.push({ type: 'upload', version: 3, format: '', id: crypto.randomUUID(), fields: {}, relationTo: 'media', value: id })
    } catch (e) {
      failures.push(`${file}: ${img.url} (${(e as Error).message})`)
    }
  }
  state.root.children = children
  return state
}

const program = (await payload.find({ collection: 'programs', where: { slug: { equals: programSlug } }, depth: 1, limit: 1 })).docs[0]
const subject = program?.subjects?.find((s) => typeof s === 'object' && s.slug === subjectSlug)
if (!subject || typeof subject !== 'object') throw new Error(`Subject "${subjectSlug}" not found in program "${programSlug}"`)

const units: Unit[] = JSON.parse(fs.readFileSync(path.join(dir, 'units.json'), 'utf8'))

// Chapters: upsert every unit, then remove chapters of this subject that are no longer listed.
const chapterIds = new Map<string, number>()
for (const u of units) {
  const data = { title: u.title, slug: u.slug, number: u.number, subject: subject.id }
  const found = (await payload.find({ collection: 'chapters', where: { subject: { equals: subject.id }, slug: { equals: u.slug } }, limit: 1 })).docs[0]
  const doc = found
    ? await payload.update({ collection: 'chapters', id: found.id, data })
    : await payload.create({ collection: 'chapters', data })
  chapterIds.set(u.slug, doc.id)
}
const stale = await payload.find({ collection: 'chapters', where: { subject: { equals: subject.id }, slug: { not_in: units.map((u) => u.slug) } }, pagination: false })
for (const ch of stale.docs) {
  await payload.delete({ collection: 'resources', where: { chapter: { equals: ch.id } } })
  await payload.delete({ collection: 'chapters', id: ch.id })
  payload.logger.info(`Removed old chapter: ${ch.title}`)
}

const upsertResource = async (where: Where, data: Omit<Resource, 'id' | 'slug' | 'createdAt' | 'updatedAt'>) => {
  const found = (await payload.find({ collection: 'resources', where, limit: 1, draft: true })).docs[0]
  const full = { ...data, slug: slug(data.title), _status: 'published' as const }
  if (found) await payload.update({ collection: 'resources', id: found.id, data: full })
  else await payload.create({ collection: 'resources', data: full })
}

let count = 0
const LABELS = { notes: 'Notes', questions: 'Questions and answers' } as const
for (const u of units) {
  const folder = path.join(dir, 'units', `${String(u.number).padStart(2, '0')}-${u.slug}`)
  for (const type of ['notes', 'questions'] as const) {
    const file = path.join(folder, `${type}.md`)
    if (!fs.existsSync(file)) continue
    const chapter = chapterIds.get(u.slug)!
    payload.logger.info(`Importing ${file}`)
    await upsertResource(
      { subject: { equals: subject.id }, chapter: { equals: chapter }, type: { equals: type } },
      { title: `${u.title}: ${LABELS[type]}`, type, subject: subject.id, chapter, content: await toRichText(file) },
    )
    count++
  }
}

const DOCS = [
  { file: 'syllabus.md', type: 'syllabus', title: 'Syllabus' },
  { file: 'specification-grid.md', type: 'spec_grid', title: 'Specification grid' },
] as const
for (const d of DOCS) {
  const file = path.join(dir, d.file)
  if (!fs.existsSync(file)) continue
  await upsertResource(
    { subject: { equals: subject.id }, type: { equals: d.type } },
    { title: `${subject.title} ${d.title.toLowerCase()}`, type: d.type, subject: subject.id, content: await toRichText(file) },
  )
  count++
}

payload.logger.info(`Imported ${units.length} chapters and ${count} resources into ${programSlug}/${subjectSlug}`)
if (failures.length) {
  payload.logger.error(`${failures.length} image(s) could not be imported and were left out:\n${failures.join('\n')}`)
  process.exit(1)
}
process.exit(0)
