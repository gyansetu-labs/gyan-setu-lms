import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath } from 'next/cache'

/**
 * Payload hook that refreshes the team page, so an edit shows on it right away.
 *
 * @param args - What Payload passes to the hook: the saved or deleted member and the request.
 * @returns The member, unchanged.
 *
 * @example
 * hooks: { afterChange: [revalidateTeam], afterDelete: [revalidateTeam] }
 */
export const revalidateTeam: CollectionAfterChangeHook & CollectionAfterDeleteHook = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    revalidatePath('/team')
  }
  return doc
}
