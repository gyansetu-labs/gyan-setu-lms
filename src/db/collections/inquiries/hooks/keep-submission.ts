import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Payload hook that keeps what a visitor sent. After an inquiry is created only its status can
 * change, even through the API. The date it was sent stays the same too.
 *
 * @param args - What Payload passes to the hook: the new data, the saved inquiry and the operation.
 * @returns The new inquiry when it is created, or the saved one with the new status.
 *
 * @example
 * hooks: { beforeChange: [keepSubmission] }
 */
export const keepSubmission: CollectionBeforeChangeHook = ({ data, operation, originalDoc }) =>
  operation === 'update' ? { ...originalDoc, status: data.status ?? originalDoc.status } : data
