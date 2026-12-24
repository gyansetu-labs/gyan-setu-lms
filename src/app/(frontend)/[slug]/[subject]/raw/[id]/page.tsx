import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EduShell, ResourceBody } from '@/components/edu'
import { getProgramSubject, getResources } from '@/utilities/eduQueries'

type Args = { params: Promise<{ slug: string; subject: string; id: string }> }

const loadPage = async ({ params }: Args) => {
  const { slug, subject, id } = await params
  const ctx = await getProgramSubject(slug, subject)
  if (!ctx || !/^\d{1,9}$/.test(id)) return null

  const [page] = await getResources({
    id: { equals: Number(id) },
    subject: { equals: ctx.subject.id },
    type: { equals: 'raw' },
  })
  return page ? { ...ctx, page } : null
}

export default async function RawPage(args: Args) {
  const ctx = await loadPage(args)
  if (!ctx) notFound()
  const { program, subject, page } = ctx

  return (
    <EduShell
      crumbs={[
        { label: program.title, href: `/${program.slug}` },
        { label: subject.title, href: `/${program.slug}/${subject.slug}` },
        { label: page.title },
      ]}
      title={page.title}
    >
      <ResourceBody resources={[page]} />
    </EduShell>
  )
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const ctx = await loadPage(args)
  return ctx ? { title: `${ctx.page.title} | ${ctx.program.title} ${ctx.subject.title}` } : {}
}
