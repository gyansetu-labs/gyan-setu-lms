import type { MetadataRoute } from 'next'

import { getAllPages } from '@/server/modules/pages/action'
import { getAllPrograms } from '@/server/modules/programs/action'
import { getAllResources } from '@/server/modules/resources/action'
import { resourceTypes } from '@/shared/lib/resource-types'

/** The sitemap is cached and made again at most once an hour. */
export const revalidate = 3600

/** Pages in the code that are not made from the CMS. */
const builtInPaths = ['', '/about', '/contact', '/team']

/**
 * Makes /sitemap.xml, the list of pages for search engines: the built-in pages, the custom pages,
 * and the programs with their subjects and published resources. Courses are left out while the site
 * does not link to them.
 *
 * @returns The addresses for Next.js. Pages from the CMS have the date of their last change.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, programs, resources] = await Promise.all([
    getAllPages(),
    getAllPrograms(),
    getAllResources(),
  ])

  const programEntries = programs.flatMap(({ slug, subjects, updatedAt }) => [
    { path: `/study-materials/${slug}`, updatedAt },
    { path: `/${slug}`, updatedAt },
    ...(subjects ?? []).flatMap((subject) => {
      if (typeof subject !== 'object') return []
      const subjectPath = `/${slug}/${subject.slug}`
      return [
        { path: subjectPath, updatedAt: subject.updatedAt },
        ...Object.entries(resourceTypes).flatMap(([typePath, resourceType]) =>
          resources
            .filter(({ subject: id, type }) => id === subject.id && type === resourceType?.type)
            .map((resource) => ({
              path: `${subjectPath}/${typePath}/${resource.slug}`,
              updatedAt: resource.updatedAt,
            })),
        ),
      ]
    }),
  ])

  return [
    ...builtInPaths.map((path) => ({ path, updatedAt: undefined })),
    ...pages.map(({ path, updatedAt }) => ({ path: `/${path}`, updatedAt })),
    ...programEntries,
  ].map(({ path, updatedAt }) => ({
    url: encodeURI(`${process.env.NEXT_PUBLIC_SERVER_URL}${path}`), // Slugs can have Nepali letters.
    lastModified: updatedAt,
  }))
}
