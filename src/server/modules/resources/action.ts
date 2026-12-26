import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Resource } from '@/payload-types'

/**
 * Gets the address details and the last change of every published resource, for lists such as the
 * sitemap and the menus. Calls during one request share the result.
 *
 * @returns The resources, without their content. The subject is only its id.
 *
 * @example
 * const resources = await getAllResources() // [{ slug: 'see-2081', type: 'past_paper', … }]
 */
export const getAllResources = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'resources',
    select: { slug: true, type: true, subject: true, updatedAt: true },
    pagination: false,
    depth: 0,
    overrideAccess: false,
  })
  return docs
})

/**
 * Gets the published resources of one type in a subject, such as its past papers. The ones without
 * an exam year come first, then the newest year. Calls for the same subject and type during one
 * request share the result.
 *
 * @param subjectId - The id of the subject.
 * @param type - The type of the resources, such as `past_paper`.
 * @returns The resources with their files.
 *
 * @example
 * const papers = await getResourcesByType(subject.id, 'past_paper')
 */
export const getResourcesByType = cache(async (subjectId: number, type: Resource['type']) => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'resources',
    where: { subject: { equals: subjectId }, type: { equals: type } },
    sort: ['-year', 'title'],
    pagination: false,
    depth: 2, // Also loads the pages linked in the caption of an image.
    populate: { subjects: { slug: true } },
    overrideAccess: false,
  })
  return docs
})
