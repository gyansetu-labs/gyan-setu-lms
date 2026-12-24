import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EduShell, ResourceBody } from '@/components/edu'
import { getProgramSubject, getResources } from '@/utilities/eduQueries'

// Subject-level documents. Static siblings (chapters/, courses/, past-papers/) take precedence over this segment.
const DOCS = {
  syllabus: { type: 'syllabus', label: 'Syllabus' },
  'specification-grid': { type: 'spec_grid', label: 'Specification grid' },
  textbook: { type: 'textbook', label: 'Textbook' },
  'model-questions': { type: 'model_questions', label: 'Model questions' },
} as const

type Args = { params: Promise<{ slug: string; subject: string; doc: string }> }

export default async function SubjectDocPage({ params }: Args) {
  const { slug, subject: subjectSlug, doc } = await params
  const def = DOCS[doc as keyof typeof DOCS]
  const ctx = await getProgramSubject(slug, subjectSlug)
  if (!def || !ctx) notFound()
  const { program, subject } = ctx

  const resources = await getResources({ subject: { equals: subject.id }, type: { equals: def.type } })
  return (
    <EduShell
      crumbs={[{ label: program.title, href: `/${program.slug}` }, { label: subject.title, href: `/${program.slug}/${subject.slug}` }, { label: def.label }]}
      title={`${program.title} ${subject.title} ${def.label}`}
    >
      <ResourceBody resources={resources} />
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, doc } = await params
  const ctx = await getProgramSubject(slug, subject)
  const def = DOCS[doc as keyof typeof DOCS]
  return ctx && def ? { title: `${ctx.program.title} ${ctx.subject.title} ${def.label}` } : {}
}
