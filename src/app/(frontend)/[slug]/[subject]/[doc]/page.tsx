import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

import { DocumentHero } from '@/components/site/document-hero'
import { getProgramSubject, getResources } from '@/utilities/eduQueries'
import { resourceTypes } from '@/utilities/resourceTypes'

type Args = { params: Promise<{ slug: string; subject: string; doc: string }> }

/** Every resource of one type. With only one, visitors go straight to it. */
export default async function ResourceTypePage({ params }: Args) {
  const { slug, subject: subjectSlug, doc } = await params
  const resourceType = resourceTypes[doc]
  const ctx = await getProgramSubject(slug, subjectSlug)
  if (!resourceType || !ctx) notFound()
  const { program, subject } = ctx
  const base = `/${program.slug}/${subject.slug}`

  const resources = await getResources(
    { subject: { equals: subject.id }, type: { equals: resourceType.type } },
    ['-year', 'title'],
  )
  if (resources.length === 1) redirect(`${base}/${doc}/${encodeURIComponent(resources[0]!.slug)}`)

  return (
    <main>
      <DocumentHero
        crumbs={[
          { label: program.title, href: `/${program.slug}` },
          { label: subject.title, href: base },
        ]}
        label={resourceType.label}
        title={`${program.title} ${subject.title} ${resourceType.label}`}
      />
      <div className="container min-h-[50svh] py-10 sm:py-14">
        {resources.length ? (
          <ul className="list-disc space-y-2 pl-6 text-lg marker:text-primary">
            {resources.map((resource) => (
              <li key={resource.id}>
                <Link
                  href={`${base}/${doc}/${resource.slug}`}
                  className="inline-block py-1 wrap-break-word text-primary underline-offset-4 hover:underline"
                >
                  {resource.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-muted-foreground">Nothing published here yet.</p>
        )}
      </div>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, doc } = await params
  const ctx = await getProgramSubject(slug, subject)
  const resourceType = resourceTypes[doc]
  return ctx && resourceType
    ? { title: `${ctx.program.title} ${ctx.subject.title} ${resourceType.label}` }
    : {}
}
