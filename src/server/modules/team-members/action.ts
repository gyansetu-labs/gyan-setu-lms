import configPromise from '@payload-config'
import { getPayload } from 'payload'

/**
 * Gets the team: leadership first, then the subject experts, each in the order set in the admin.
 *
 * @param limit - The most members to get. Leave it out to get everyone.
 * @returns The members with their photos.
 *
 * @example
 * const firstFour = await getTeamMembers(4)
 */
export async function getTeamMembers(limit = 0) {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'team-members',
    sort: ['group', '_order'],
    limit,
    depth: 1,
    overrideAccess: false,
  })
  return docs
}
