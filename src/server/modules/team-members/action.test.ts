import { beforeEach, expect, it, vi } from 'vitest'

import { getTeamMembers } from './action'

const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))

const members = [{ id: 1, name: 'Sita' }]

beforeEach(() => {
  find.mockReset().mockResolvedValue({ docs: members })
})

it('gets everyone in the order set in the admin', async () => {
  expect(await getTeamMembers()).toBe(members)
  expect(find).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({
      collection: 'team-members',
      sort: ['group', '_order'],
      limit: 0,
      overrideAccess: false,
    }),
  )
})
