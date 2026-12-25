import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentLayout } from '@/components/site/document-layout'
import { getProgramSubject } from '@/server/modules/programs/action'
import { getResourcesByType } from '@/server/modules/resources/action'
import { resourceTypes } from '@/shared/lib/resource-types'

type Args = {
  params: Promise<{ slug: string; subject: string; doc: string; resource: string }>
}

/** The parts of the address, in order. */
const getSegments = async ({ params }: Args) => {
  const { slug, subject, doc, resource } = await params
  return [slug, subject, doc, resource]
}

const loadResource = async ({ params }: Args) => {
  const { slug, subject, doc, resource: resourceSlug } = await params
  const resourceType = resourceTypes[doc]
  const ctx = await getProgramSubject(slug, subject)
  if (!resourceType || !ctx) return null

  const resources = await getResourcesByType(ctx.subject.id, resourceType.type)
  const decodedSlug = decodeURIComponent(resourceSlug) // Nepali letters arrive encoded
  const resource = resources.find((r) => r.slug === decodedSlug)
  return resource ? { ...ctx, resource, resourceType, hasList: resources.length > 1 } : null
}

export default async function ResourcePage(args: Args) {
  const ctx = await loadResource(args)
  if (!ctx) return <CustomPage segments={await getSegments(args)} />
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
  return ctx
    ? { title: `${ctx.resource.title} | ${ctx.program.title} ${ctx.subject.title}` }
    : generateCustomPageMetadata(await getSegments(args))
}
