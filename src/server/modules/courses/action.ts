import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

/**
 * Gets a published course of a subject with its lessons. Calls for the same course during one
 * request share the result.
 *
 * @param subjectId - The id of the subject. Two subjects can have a course with the same slug.
 * @param slug - The slug of the course.
 * @returns The course, or `null` when there is none.
 *
 * @example
 * const course = await getCourseBySlug(subject.id, 'force-and-motion')
 */
export const getCourseBySlug = cache(async (subjectId: number, slug: string) => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'courses',
    where: { subject: { equals: subjectId }, slug: { equals: slug } },
    limit: 1,
    pagination: false,
    depth: 1,
    overrideAccess: false,
  })
  return docs[0] ?? null
})
