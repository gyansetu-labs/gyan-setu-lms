import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DocumentLayout } from '@/components/site/document-layout'
import { getProgramSubject, getResources } from '@/utilities/eduQueries'
import { resourceTypes } from '@/utilities/resourceTypes'

type Args = {
  params: Promise<{ slug: string; subject: string; doc: string; resource: string }>
}

const loadResource = async ({ params }: Args) => {
  const { slug, subject, doc, resource: resourceSlug } = await params
  const resourceType = resourceTypes[doc]
  const ctx = await getProgramSubject(slug, subject)
  if (!resourceType || !ctx) return null

  const resources = await getResources({
    subject: { equals: ctx.subject.id },
    type: { equals: resourceType.type },
  })
  const decodedSlug = decodeURIComponent(resourceSlug) // Nepali letters arrive encoded
  const resource = resources.find((r) => r.slug === decodedSlug)
  return resource ? { ...ctx, resource, resourceType, hasList: resources.length > 1 } : null
}

export default async function ResourcePage(args: Args) {
  const ctx = await loadResource(args)
  if (!ctx) notFound()
  const { program, subject, resource, resourceType, hasList } = ctx
  const base = `/${program.slug}/${subject.slug}`

  return (
    <DocumentLayout
      crumbs={[
        { label: program.title, href: `/${program.slug}` },
        { label: subject.title, href: base },
        ...(hasList
          ? [{ label: resourceType.label, href: `${base}/${(await args.params).doc}` }]
          : []),
      ]}
      label={hasList ? resource.title : resourceType.label}
      resource={resource}
    />
  )
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const ctx = await loadResource(args)
  return ctx ? { title: `${ctx.resource.title} | ${ctx.program.title} ${ctx.subject.title}` } : {}
}
