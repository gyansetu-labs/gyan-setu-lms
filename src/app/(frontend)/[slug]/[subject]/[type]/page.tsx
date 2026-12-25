import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentPage } from '@/components/site/document-page'
import { LinkList } from '@/components/site/link-list'
import { getProgramSubject } from '@/server/modules/programs/action'
import { getResourcesByType } from '@/server/modules/resources/action'
import { getStaticParams } from '@/server/modules/static-params/action'
import { getResourceType } from '@/shared/lib/resource-types'
import { getSubjectCrumbs, getSubjectPath } from '@/shared/lib/subject'

type Args = { params: Promise<{ slug: string; subject: string; type: string }> }

export const generateStaticParams = () => getStaticParams('[slug]/[subject]/[type]')

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, type } = await params
  const resourceType = getResourceType(type)
  const found = await getProgramSubject(slug, subject)
  return resourceType && found
    ? { title: `${found.program.title} ${found.subject.title} ${resourceType.label}` }
    : generateCustomPageMetadata([slug, subject, type])
}

/**
 * Every resource of one type, such as /class-10/science/past-papers, or else a custom page. With
 * only one resource, visitors go straight to it.
 */
export default async function ResourceTypePage({ params }: Args) {
  const { slug, subject: subjectSlug, type } = await params
  const resourceType = getResourceType(type)
  const found = await getProgramSubject(slug, subjectSlug)
  if (!resourceType || !found) return <CustomPage segments={[slug, subjectSlug, type]} />
  const { program, subject } = found

  const resources = await getResourcesByType(subject.id, resourceType.type)
  const typePath = `${getSubjectPath(program, subject)}/${type}`
  if (resources.length === 1) redirect(`${typePath}/${encodeURIComponent(resources[0]!.slug)}`)

  return (
    <DocumentPage
      crumbs={getSubjectCrumbs(program, subject)}
      label={resourceType.label}
      title={`${program.title} ${subject.title} ${resourceType.label}`}
    >
      {resources.length ? (
        <LinkList
          items={resources.map(({ title, slug }) => ({
            label: title,
            href: `${typePath}/${slug}`,
          }))}
        />
      ) : (
        <p className="text-lg text-muted-foreground">Nothing published here yet.</p>
      )}
    </DocumentPage>
  )
}
