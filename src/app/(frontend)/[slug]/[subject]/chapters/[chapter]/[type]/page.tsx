import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EduShell, ResourceBody } from '@/components/edu'
import { getChapter, getProgramSubject, getResources } from '@/utilities/eduQueries'

const TYPES = { notes: 'Notes', questions: 'Questions and answers' } as const

type Args = { params: Promise<{ slug: string; subject: string; chapter: string; type: string }> }

export default async function ChapterResourcePage({ params }: Args) {
  const { slug, subject: subjectSlug, chapter: chapterSlug, type } = await params
  const label = TYPES[type as keyof typeof TYPES]
  const ctx = await getProgramSubject(slug, subjectSlug)
  const chapter = ctx && (await getChapter(ctx.subject.id, chapterSlug))
  if (!label || !ctx || !chapter) notFound()
  const { program, subject } = ctx
  const base = `/${program.slug}/${subject.slug}`

  const resources = await getResources({ chapter: { equals: chapter.id }, type: { equals: type } })
  return (
    <EduShell
      crumbs={[
        { label: program.title, href: `/${program.slug}` },
        { label: subject.title, href: base },
        { label: `Unit ${chapter.number}`, href: `${base}/chapters/${chapter.slug}` },
        { label },
      ]}
      title={`${chapter.title}: ${label}`}
    >
      <ResourceBody resources={resources} />
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, chapter, type } = await params
  const ctx = await getProgramSubject(slug, subject)
  const ch = ctx && (await getChapter(ctx.subject.id, chapter))
  const label = TYPES[type as keyof typeof TYPES]
  return ctx && ch && label ? { title: `${ch.title} ${label}: ${ctx.program.title} ${ctx.subject.title}` } : {}
}
