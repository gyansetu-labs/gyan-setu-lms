import { expect, it, vi } from 'vitest'

import { getResourcesByType } from './action'

const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))

it('gets the published resources of the type, newest exam year first', async () => {
  const papers = [{ id: 1, year: 2081 }]
  find.mockResolvedValue({ docs: papers })

  expect(await getResourcesByType(4, 'past_paper')).toBe(papers)
  expect(find).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({
      collection: 'resources',
      where: { subject: { equals: 4 }, type: { equals: 'past_paper' } },
      sort: ['-year', 'title'],
      overrideAccess: false,
    }),
  )
})
