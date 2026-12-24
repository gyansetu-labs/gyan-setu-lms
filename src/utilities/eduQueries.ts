import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Subject } from '@/payload-types'

const payload = () => getPayload({ config: configPromise })

/** The slug of every class in the CMS. */
export const getProgramSlugs = async () => {
  const { docs } = await (await payload()).find({
    collection: 'programs',
    select: { slug: true },
    pagination: false,
    depth: 0,
    overrideAccess: false,
  })
  return docs.map(({ slug }) => slug)
}

export const getProgram = cache(async (slug: string) => {
  const { docs } = await (await payload()).find({
    collection: 'programs',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

/** The subject only resolves if it belongs to this program, so /class-10/physics 404s instead of leaking Class 11 content. */
export const getProgramSubject = cache(async (programSlug: string, subjectSlug: string) => {
  const program = await getProgram(programSlug)
  const subject = program?.subjects?.find((s): s is Subject => typeof s === 'object' && s.slug === subjectSlug)
  return program && subject ? { program, subject } : null
})

export const getChapters = cache(async (subjectId: number) => {
  const { docs } = await (await payload()).find({
    collection: 'chapters',
    where: { subject: { equals: subjectId } },
    sort: 'number',
    pagination: false,
    depth: 0,
  })
  return docs
})

export const getChapter = cache(async (subjectId: number, slug: string) => {
  const { docs } = await (await payload()).find({
    collection: 'chapters',
    where: { subject: { equals: subjectId }, slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  return docs[0] ?? null
})

// overrideAccess: false applies the read access rule, so visitors only ever see published versions.
export const getResources = async (where: Where, sort = 'title') => {
  const { docs } = await (await payload()).find({
    collection: 'resources',
    where,
    sort,
    pagination: false,
    depth: 1,
    overrideAccess: false,
  })
  return docs
}

export const getCourses = async (where: Where) => {
  const { docs } = await (await payload()).find({
    collection: 'courses',
    where,
    sort: 'title',
    pagination: false,
    depth: 1,
    overrideAccess: false,
  })
  return docs
}

/** Leadership first, then subject experts, each in the order set in the admin. */
export const getTeamMembers = async (limit = 0) => {
  const { docs } = await (await payload()).find({
    collection: 'team-members',
    sort: ['group', '_order'],
    limit,
    depth: 1,
    overrideAccess: false,
  })
  return docs
}
