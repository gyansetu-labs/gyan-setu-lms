import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EduShell, ResourceBody } from '@/components/edu'
import { getProgramSubject, getResources } from '@/utilities/eduQueries'

type Args = { params: Promise<{ slug: string; subject: string; year: string }> }

export default async function PastPaperPage({ params }: Args) {
  const { slug, subject: subjectSlug, year } = await params
  const ctx = await getProgramSubject(slug, subjectSlug)
  if (!ctx || !/^\d{4}$/.test(year)) notFound()
  const { program, subject } = ctx
  const base = `/${program.slug}/${subject.slug}`

  const papers = await getResources({ subject: { equals: subject.id }, type: { equals: 'past_paper' }, year: { equals: Number(year) } })
  if (!papers.length) notFound()
  return (
    <EduShell
      crumbs={[
        { label: program.title, href: `/${program.slug}` },
        { label: subject.title, href: base },
        { label: 'Past papers', href: `${base}/past-papers` },
        { label: year },
      ]}
      title={`${program.title} ${subject.title} ${year} question paper`}
    >
      <ResourceBody resources={papers} />
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, year } = await params
  const ctx = await getProgramSubject(slug, subject)
  return ctx ? { title: `${ctx.program.title} ${ctx.subject.title} ${year} question paper and solutions` } : {}
}
