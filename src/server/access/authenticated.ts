import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isAuthenticated = (args: AccessArgs<User>) => boolean

/**
 * Access rule for people who are logged in to the admin. An AI key counts only at `/api/mcp`, where
 * it acts as its owner within its own permissions. Payload also accepts the key in the rest of the
 * API, but there it would skip those permissions, so it is refused.
 *
 * @param args - What Payload passes to the rule. Only the user of the request is used.
 * @returns `true` when someone is logged in.
 *
 * @example
 * access: { create: authenticated }
 */
export const authenticated: isAuthenticated = ({ req: { user } }) => {
  return user?.collection === 'users'
}
