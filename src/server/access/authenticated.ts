import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isAuthenticated = (args: AccessArgs<User>) => boolean

/**
 * Access rule for people who are logged in to the admin.
 *
 * @param args - What Payload passes to the rule. Only the user of the request is used.
 * @returns `true` when someone is logged in.
 *
 * @example
 * access: { create: authenticated }
 */
export const authenticated: isAuthenticated = ({ req: { user } }) => {
  return Boolean(user)
}
