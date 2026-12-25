// Sample Class 10 data so every route has something to show. Run: pnpm payload run src/scripts/seedEdu.ts
// All text is placeholder; replace it in the admin panel.
import config from '@payload-config'
import { getPayload } from 'payload'

import { toSlug } from '../utilities/eduHelpers'

const rt = (...paras: string[]) => ({
  root: {
    type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const,
    children: paras.map((text) => ({
      type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0,
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

const payload = await getPayload({ config })

const existing = await payload.find({ collection: 'programs', where: { slug: { equals: 'class-10' } }, limit: 1 })
if (existing.docs.length) {
  payload.logger.info('class-10 already exists, skipping seed')
  process.exit(0)
}

const subjectNames = ['Nepali', 'English', 'Compulsory Mathematics', 'Science and Technology', 'Social Studies', 'Optional Mathematics']
const subjects = []
for (const title of subjectNames) {
  subjects.push(await payload.create({ collection: 'subjects', data: { title, slug: title === 'Science and Technology' ? 'science' : toSlug(title) } }))
}
const science = subjects.find((s) => s.slug === 'science')!

await payload.create({ collection: 'programs', data: { title: 'Class 10', slug: 'class-10', subjects: subjects.map((s) => s.id) } })

const chapters = []
for (const [i, title] of ['Force', 'Pressure', 'Energy'].entries()) {
  chapters.push(await payload.create({ collection: 'chapters', data: { title, slug: toSlug(title), number: i + 1, subject: science.id } }))
}

const published = { _status: 'published' as const }
for (const ch of chapters) {
  await payload.create({ collection: 'resources', data: { ...published, title: `${ch.title} notes`, slug: toSlug(`${ch.title} notes`), type: 'notes', subject: science.id, chapter: ch.id, content: rt(`Sample notes for ${ch.title}. Replace this with the real chapter notes.`) } })
  await payload.create({ collection: 'resources', data: { ...published, title: `${ch.title} questions`, slug: toSlug(`${ch.title} questions`), type: 'questions', subject: science.id, chapter: ch.id, content: rt('Sample question: replace with a real question.', 'Sample answer: replace with a real answer.') } })
}
await payload.create({ collection: 'resources', data: { ...published, title: 'Science syllabus', slug: toSlug('Science syllabus'), type: 'syllabus', subject: science.id, content: rt('Sample syllabus. Replace with the current CDC syllabus.') } })
await payload.create({ collection: 'resources', data: { ...published, title: 'Science specification grid', slug: toSlug('Science specification grid'), type: 'spec_grid', subject: science.id, content: rt('Sample specification grid. Replace with the current marks distribution.') } })
for (const year of [2081, 2080]) {
  await payload.create({ collection: 'resources', data: { ...published, title: `SEE ${year} Science`, slug: toSlug(`SEE ${year} Science`), type: 'past_paper', year, subject: science.id, content: rt(`Sample ${year} paper. Replace with the real paper and solutions.`) } })
}

const video = 'jNQXAC9IVRw' // placeholder public video
await payload.create({
  collection: 'courses',
  data: {
    ...published,
    title: 'Science crash course (sample)',
    slug: 'science-crash-course',
    subject: science.id,
    description: 'Sample course. Replace the lessons with your own YouTube videos.',
    lessons: [
      { title: 'Introduction to force', slug: 'introduction-to-force', youtubeId: video, chapter: chapters[0]!.id },
      { title: "Newton's laws of motion", slug: 'newtons-laws', youtubeId: video, chapter: chapters[0]!.id },
      { title: 'Pressure in liquids', slug: 'pressure-in-liquids', youtubeId: video, chapter: chapters[1]!.id },
      { title: 'Exam tips', slug: 'exam-tips', youtubeId: video },
    ],
  },
})

payload.logger.info('Seeded Class 10 sample data')
process.exit(0)
