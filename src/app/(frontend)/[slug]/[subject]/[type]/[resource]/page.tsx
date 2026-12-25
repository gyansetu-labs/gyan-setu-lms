import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentPage } from '@/components/site/document-page'
import { getProgramSubject } from '@/server/modules/programs/action'
import { getResourcesByType } from '@/server/modules/resources/action'
import { getStaticParams } from '@/server/modules/static-params/action'
import { getResourceType } from '@/shared/lib/resource-types'
import { getSubjectCrumbs, getSubjectPath } from '@/shared/lib/subject'

import { ResourceContent } from './(components)/resource-content'

type Args = { params: Promise<{ slug: string; subject: string; type: string; resource: string }> }

export const generateStaticParams = () => getStaticParams('[slug]/[subject]/[type]/[resource]')

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject: subjectSlug, type, resource: resourceSlug } = await params
  const resourceType = getResourceType(type)
  const found = await getProgramSubject(slug, subjectSlug)
  if (!resourceType || !found) {
    return generateCustomPageMetadata([slug, subjectSlug, type, resourceSlug])
  }
  const { program, subject } = found

  const resources = await getResourcesByType(subject.id, resourceType.type)
  const resource = resources.find(({ slug }) => slug === decodeURIComponent(resourceSlug))
  if (!resource) return generateCustomPageMetadata([slug, subjectSlug, type, resourceSlug])

  return { title: `${resource.title} | ${program.title} ${subject.title}` }
}

/** One resource, such as /class-10/science/past-papers/see-2081, or else a custom page. */
export default async function ResourcePage({ params }: Args) {
  const { slug, subject: subjectSlug, type, resource: resourceSlug } = await params
  const resourceType = getResourceType(type)
  const found = await getProgramSubject(slug, subjectSlug)
  if (!resourceType || !found) {
    return <CustomPage segments={[slug, subjectSlug, type, resourceSlug]} />
  }
  const { program, subject } = found

  const resources = await getResourcesByType(subject.id, resourceType.type)
  // Nepali letters arrive encoded.
  const resource = resources.find(({ slug }) => slug === decodeURIComponent(resourceSlug))
  if (!resource) return <CustomPage segments={[slug, subjectSlug, type, resourceSlug]} />

  // The list of a type with one resource only leads back here, so the breadcrumb leaves it out.
  const hasList = resources.length > 1
  const typeCrumb = {
    label: resourceType.label,
    href: `${getSubjectPath(program, subject)}/${type}`,
  }

  return (
    <DocumentPage
      crumbs={[...getSubjectCrumbs(program, subject), ...(hasList ? [typeCrumb] : [])]}
      label={hasList ? resource.title : resourceType.label}
      title={resource.title}
    >
      <ResourceContent resource={resource} />
    </DocumentPage>
  )
}
