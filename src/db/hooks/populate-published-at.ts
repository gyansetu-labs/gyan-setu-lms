import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Payload hook that fills in the publish date before a document is saved.
 * It keeps a date the editor picked, and does nothing when the save has no request data.
 *
 * @param args - What Payload passes to the hook: the data to save, the operation and the request.
 * @returns The data to save, with `publishedAt` set to now if it was empty.
 *
 * @example
 * hooks: { beforeChange: [populatePublishedAt] }
 */
export const populatePublishedAt: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' || operation === 'update') {
    if (req.data && !req.data.publishedAt) {
      const now = new Date()
      return {
        ...data,
        publishedAt: now,
      }
    }
  }

  return data
}
