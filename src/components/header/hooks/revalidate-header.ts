import type { GlobalAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

/**
 * Payload hook that refreshes the cached header after it is saved in the admin.
 * Set `disableRevalidate` in the context to skip it, for example in a script.
 *
 * @param args - What Payload passes to the hook: the saved header and the request.
 * @returns The saved header, unchanged.
 *
 * @example
 * hooks: { afterChange: [revalidateHeader] }
 */
export const revalidateHeader: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating header`)

    revalidateTag('global_header', 'max')
  }

  return doc
}
