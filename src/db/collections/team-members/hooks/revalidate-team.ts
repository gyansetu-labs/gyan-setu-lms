import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath } from 'next/cache'

/**
 * Payload hook that refreshes the home and team pages, which both list the team, so an edit shows
 * on them right away.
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
    revalidatePath('/')
    revalidatePath('/team')
  }
  return doc
}
