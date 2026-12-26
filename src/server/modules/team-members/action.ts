import configPromise from '@payload-config'
import { getPayload } from 'payload'

/**
 * Gets the team: leadership first, then the subject experts and the content team, each in the order set in the admin.
 *
 * @returns The members with their photos.
 *
 * @example
 * const members = await getTeamMembers()
 */
export async function getTeamMembers() {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'team-members',
    sort: ['group', '_order'],
    limit: 0, // Everyone.
    depth: 1,
    overrideAccess: false,
  })
  return docs
}
