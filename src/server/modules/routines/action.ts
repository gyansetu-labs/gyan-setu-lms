import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

/** Public summaries for the archive, sitemap and static routes. */
export async function getRoutines() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'routines',
    overrideAccess: false,
    pagination: false,
    depth: 0,
    sort: ['-publishedAt', '-id'],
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
