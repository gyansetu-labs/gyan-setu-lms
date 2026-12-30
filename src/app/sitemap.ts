import type { MetadataRoute } from 'next'

import { getAllPages } from '@/server/modules/pages/action'
import { getAllPrograms } from '@/server/modules/programs/action'
import { getAllResources } from '@/server/modules/resources/action'
import { getRoutines } from '@/server/modules/routines/action'
import { resourceTypes } from '@/shared/lib/resource-types'
import { getSubjectPath, getSubjects } from '@/shared/lib/subject'

/** The sitemap is cached and made again at most once an hour. */
export const revalidate = 3600

/** Pages in the code that are not made from the CMS. */
const builtInPaths = ['', '/contact', '/team', '/routines']

/**
 * Makes /sitemap.xml, the list of pages for search engines: the built-in pages, the custom pages,
 * and the programs with their subjects and published resources. Courses are left out while the site
 * does not link to them.
 *
 * @returns The addresses for Next.js. Pages from the CMS have the date of their last change.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, programs, resources, routines] = await Promise.all([
    getAllPages(),
    getAllPrograms(),
    getAllResources(),
    getRoutines(),
  ])

  const programEntries = programs.flatMap((program) => [
    { path: `/study-materials/${program.slug}`, updatedAt: program.updatedAt },
    { path: `/${program.slug}`, updatedAt: program.updatedAt },
    ...getSubjects(program).flatMap((subject) => {
      const subjectPath = getSubjectPath(program, subject)
      return [
        { path: subjectPath, updatedAt: subject.updatedAt },
        ...resourceTypes.flatMap(({ type, path }) =>
          resources
            .filter((resource) => resource.subject === subject.id && resource.type === type)
            .map(({ slug, updatedAt }) => ({ path: `${subjectPath}/${path}/${slug}`, updatedAt })),
        ),
      ]
    }),
  ])

  return [
    ...builtInPaths.map((path) => ({ path, updatedAt: undefined })),
    ...pages.map(({ path, updatedAt }) => ({ path: `/${path}`, updatedAt })),
    ...routines.map(({ slug, updatedAt }) => ({ path: `/routines/${slug}`, updatedAt })),
    ...programEntries,
  ].map(({ path, updatedAt }) => ({
    url: encodeURI(`${process.env.NEXT_PUBLIC_SERVER_URL}${path}`), // Slugs can have Nepali letters.
    lastModified: updatedAt,
  }))
}
