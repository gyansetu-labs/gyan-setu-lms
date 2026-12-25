import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { Resource } from '@/payload-types'

/**
 * Gets the published resources of one type in a subject, such as its past papers. The newest exam
 * year comes first.
 *
 * @param subjectId - The id of the subject.
 * @param type - The type of the resources, such as `past_paper`.
 * @returns The resources with their files.
 *
 * @example
 * const papers = await getResourcesByType(subject.id, 'past_paper')
 */
export async function getResourcesByType(subjectId: number, type: Resource['type']) {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'resources',
    where: { subject: { equals: subjectId }, type: { equals: type } },
    sort: ['-year', 'title'],
    pagination: false,
    depth: 1,
    overrideAccess: false,
  })
  return docs
}
