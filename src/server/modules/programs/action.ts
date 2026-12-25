import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Subject } from '@/payload-types'

/**
 * Gets the slug of every program.
 *
 * @returns The slugs, such as `['class-10']`.
 *
 * @example
 * const slugs = await getProgramSlugs()
 */
export async function getProgramSlugs() {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'programs',
    select: { slug: true },
    pagination: false,
    depth: 0,
    overrideAccess: false,
  })
  return docs.map(({ slug }) => slug)
}

/**
 * Gets a program with its subjects. Calls for the same slug during one request share the result.
 *
 * @param slug - The slug of the program, such as `class-10`.
 * @returns The program, or `null` when there is none.
 *
 * @example
 * const program = await getProgramBySlug('class-10')
 */
export const getProgramBySlug = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'programs',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    overrideAccess: false,
  })
  return docs[0] ?? null
})

/**
 * Gets a subject of a program. The subject must belong to the program, so /class-10/physics is not
 * found when only Class 11 has physics.
 *
 * @param programSlug - The slug of the program, such as `class-10`.
 * @param subjectSlug - The slug of the subject, such as `science`.
 * @returns The program and the subject, or `null` when one is missing.
 *
 * @example
 * const result = await getProgramSubject('class-10', 'science')
 */
export const getProgramSubject = cache(async (programSlug: string, subjectSlug: string) => {
  const program = await getProgramBySlug(programSlug)
  const subject = program?.subjects?.find(
    (subject): subject is Subject => typeof subject === 'object' && subject.slug === subjectSlug,
  )
  return program && subject ? { program, subject } : null
})
