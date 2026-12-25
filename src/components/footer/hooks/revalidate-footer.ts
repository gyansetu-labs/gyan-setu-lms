import type { GlobalAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

/**
 * Payload hook that refreshes the cached footer after it is saved in the admin.
 * Set `disableRevalidate` in the context to skip it, for example in a script.
 *
 * @param args - What Payload passes to the hook: the saved footer and the request.
 * @returns The saved footer, unchanged.
 *
 * @example
 * hooks: { afterChange: [revalidateFooter] }
 */
export const revalidateFooter: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating footer`)

    revalidateTag('global_footer', 'max')
  }

  return doc
}
