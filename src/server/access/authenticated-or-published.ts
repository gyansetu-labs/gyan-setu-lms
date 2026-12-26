import type { Access } from 'payload'

import { authenticated } from './authenticated'

/**
 * Access rule that shows published documents to everyone, and drafts only to people who are logged
 * in. The collection must have drafts turned on.
 *
 * @param args - What Payload passes to the rule. Only the user of the request is used.
 * @returns `true` when someone is logged in, otherwise a filter for published documents.
 *
 * @example
 * access: { read: authenticatedOrPublished }
 */
export const authenticatedOrPublished: Access = (args) => {
  if (authenticated(args)) {
    return true
  }

  return {
    _status: {
      equals: 'published',
    },
  }
}
