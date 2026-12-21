import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EduShell, LinkList } from '@/components/edu'
import { getProgramSubject, getResources } from '@/utilities/eduQueries'

type Args = { params: Promise<{ slug: string; subject: string }> }

export default async function PastPapersPage({ params }: Args) {
  const { slug, subject: subjectSlug } = await params
  const ctx = await getProgramSubject(slug, subjectSlug)
  if (!ctx) notFound()
  const { program, subject } = ctx
  const base = `/${program.slug}/${subject.slug}`

  const papers = await getResources({ subject: { equals: subject.id }, type: { equals: 'past_paper' } }, '-year')
  const years = [...new Set(papers.map((p) => p.year).filter(Boolean))]
  return (
    <EduShell
      crumbs={[{ label: program.title, href: `/${program.slug}` }, { label: subject.title, href: base }, { label: 'Past papers' }]}
      title={`${program.title} ${subject.title} past papers`}
    >
      {years.length ? (
        <LinkList items={years.map((y) => ({ href: `${base}/past-papers/${y}`, label: `${y} BS` }))} />
      ) : (
        <p className="text-muted-foreground">No past papers published yet.</p>
      )}
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject } = await params
  const ctx = await getProgramSubject(slug, subject)
  return ctx ? { title: `${ctx.program.title} ${ctx.subject.title} past papers with solutions` } : {}
}
