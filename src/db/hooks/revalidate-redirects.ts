import type { CollectionAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

/**
 * Payload hook that refreshes the cached redirects after one is saved, so the change shows on the
 * site. The cache is made by `getRedirects`.
 *
 * @param args - What Payload passes to the hook: the saved redirect and the request.
 * @returns The saved redirect, unchanged.
 *
 * @example
 * hooks: { afterChange: [revalidateRedirects] }
 */
export const revalidateRedirects: CollectionAfterChangeHook = ({ doc, req: { payload } }) => {
  payload.logger.info(`Revalidating redirects`)

  revalidateTag('redirects', 'max')

  return doc
}
