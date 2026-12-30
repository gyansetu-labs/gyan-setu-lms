import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

const publishedRoutines = {
  collection: 'routines' as const,
  overrideAccess: false,
  depth: 0,
  sort: ['-publishedAt', '-id'],
}

/** The homepage needs only the newest published title and its link. */
export async function getLatestRoutine() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    ...publishedRoutines,
    limit: 1,
    pagination: false,
    select: { title: true, slug: true },
  })
  return docs[0] ?? null
}

/** Public summaries for the archive, sitemap and static routes. */
export async function getRoutines() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    ...publishedRoutines,
    pagination: false,
    select: { title: true, slug: true, summary: true, publishedAt: true, updatedAt: true },
  })
  return docs
}

/** The preview route verifies the editor's login before enabling draft mode. */
export const getRoutine = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'routines',
    where: { slug: { equals: slug } },
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return docs[0] ?? null
})
