import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

/**
 * Refreshes every public page and the redirects. Not only the page of the changed document, because
 * its old address is not known once a draft with a new one was saved, and other pages show it too.
 */
function refreshSite() {
  revalidatePath('/(frontend)', 'layout')
  revalidateTag('redirects', 'max')
}

/**
 * Payload hook that refreshes the site after a document is saved, published or unpublished, so the
 * change shows right away. For collections that visitors see on the public pages.
 * New and autosaved drafts are skipped, because visitors cannot see them. The admin also creates a
 * draft while it renders the create view, where Next.js does not allow a refresh.
 *
 * @param args - What Payload passes to the hook: the saved document, its collection, the operation
 * and the request.
 * @returns The saved document, unchanged.
 *
 * @example
 * hooks: { afterChange: [revalidateSite] }
 */
export const revalidateSite: CollectionAfterChangeHook = ({
  collection,
  doc,
  operation,
  req: { payload, context, query },
}) => {
  const isHiddenDraft =
    query?.autosave === 'true' || (operation === 'create' && doc._status === 'draft')

  if (!context.disableRevalidate && !isHiddenDraft) {
    payload.logger.info(`Revalidating the site after a change in ${collection.slug}`)
    refreshSite()
  }

  return doc
}

/**
 * Payload hook that refreshes the site after a document is deleted, so it stops showing.
 *
 * @param args - What Payload passes to the hook: the deleted document and the request.
 * @returns The deleted document, unchanged.
 *
 * @example
 * hooks: { afterDelete: [revalidateSiteOnDelete] }
 */
export const revalidateSiteOnDelete: CollectionAfterDeleteHook = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) refreshSite()

  return doc
}
