import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '@/payload-types'

/**
 * Refreshes every public page and the redirects. Not only the changed page, because its old path is
 * not known once a draft with a new path was saved, and other pages may link to it.
 */
function refreshPages() {
  revalidatePath('/(frontend)', 'layout')
  revalidateTag('redirects', 'max')
}

/**
 * Payload hook that refreshes the site after a custom page is saved, published or unpublished.
 * New and autosaved drafts are skipped, because visitors cannot see them. The admin also creates a
 * draft while it renders the create view, where Next.js does not allow a refresh.
 *
 * @param args - What Payload passes to the hook: the saved page, the operation and the request.
 * @returns The saved page, unchanged.
 *
 * @example
 * hooks: { afterChange: [revalidatePage] }
 */
export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  operation,
  req: { payload, context, query },
}) => {
  const isHiddenDraft =
    query?.autosave === 'true' || (operation === 'create' && doc._status === 'draft')

  if (!context.disableRevalidate && !isHiddenDraft) {
    payload.logger.info(`Revalidating pages after a change at /${doc.path}`)
    refreshPages()
  }

  return doc
}

/**
 * Payload hook that refreshes the site after a custom page is deleted, so it stops showing.
 *
 * @param args - What Payload passes to the hook: the deleted page and the request.
 * @returns The deleted page, unchanged.
 *
 * @example
 * hooks: { afterDelete: [revalidateDelete] }
 */
export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) refreshPages()

  return doc
}
