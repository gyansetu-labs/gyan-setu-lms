import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EduShell, LinkList, Section } from '@/components/edu'
import { getChapter, getCourses, getProgramSubject, getResources } from '@/utilities/eduQueries'

type Args = { params: Promise<{ slug: string; subject: string; chapter: string }> }

export default async function ChapterPage({ params }: Args) {
  const { slug, subject: subjectSlug, chapter: chapterSlug } = await params
  const ctx = await getProgramSubject(slug, subjectSlug)
  const chapter = ctx && (await getChapter(ctx.subject.id, chapterSlug))
  if (!ctx || !chapter) notFound()
  const { program, subject } = ctx
  const base = `/${program.slug}/${subject.slug}`
  const here = `${base}/chapters/${chapter.slug}`

  const [resources, courses] = await Promise.all([
    getResources({ chapter: { equals: chapter.id } }),
    getCourses({ 'lessons.chapter': { equals: chapter.id } }),
  ])
  const count = (t: string) => resources.filter((r) => r.type === t).length
  const videos = courses.flatMap((c) =>
    (c.lessons ?? [])
      .filter((l) => (typeof l.chapter === 'object' ? l.chapter?.id : l.chapter) === chapter.id)
      .map((l) => ({ href: `${base}/courses/${c.slug}/${l.slug}`, label: l.title, meta: c.title })),
  )

  return (
    <EduShell
      crumbs={[{ label: program.title, href: `/${program.slug}` }, { label: subject.title, href: base }, { label: `Unit ${chapter.number}` }]}
      title={`${chapter.number}. ${chapter.title}`}
    >
      <Section title="Study">
        <LinkList
          items={[
            { href: `${here}/notes`, label: 'Notes', meta: count('notes') ? undefined : 'Coming soon' },
            { href: `${here}/questions`, label: 'Questions and answers', meta: count('questions') ? undefined : 'Coming soon' },
          ]}
        />
      </Section>
      {videos.length > 0 && (
        <Section title="Videos for this chapter">
          <LinkList items={videos} />
        </Section>
      )}
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, chapter } = await params
  const ctx = await getProgramSubject(slug, subject)
  const ch = ctx && (await getChapter(ctx.subject.id, chapter))
  return ctx && ch ? { title: `${ch.title}: ${ctx.program.title} ${ctx.subject.title} notes and questions` } : {}
}
