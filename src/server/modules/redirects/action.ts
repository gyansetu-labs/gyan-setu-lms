import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

/**
 * Gets every redirect with the page it leads to. The list is cached, because many pages check it.
 * `revalidateRedirects` refreshes it when a redirect changes, and `revalidatePage` when a page does.
 *
 * @returns The redirects from the admin.
 *
 * @example
 * const redirects = await getRedirects()
 */
export const getRedirects = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise })
    const { docs } = await payload.find({ collection: 'redirects', depth: 1, pagination: false })
    return docs
  },
  ['redirects'],
  { tags: ['redirects'] },
)
