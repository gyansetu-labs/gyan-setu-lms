import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidateTag } from 'next/cache'

/**
 * Payload hook that refreshes the cached redirects after one is saved or deleted, so the change
 * shows on the site. The cache is made by `getRedirects`.
 *
 * @param args - What Payload passes to the hook: the saved or deleted redirect and the request.
 * @returns The redirect, unchanged.
 *
 * @example
 * hooks: { afterChange: [revalidateRedirects], afterDelete: [revalidateRedirects] }
 */
export const revalidateRedirects: CollectionAfterChangeHook & CollectionAfterDeleteHook = ({
  doc,
  req: { payload },
}) => {
  payload.logger.info(`Revalidating redirects`)

  revalidateTag('redirects', 'max')

  return doc
}
