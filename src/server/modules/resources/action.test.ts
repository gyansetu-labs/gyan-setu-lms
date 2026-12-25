import { beforeEach, expect, it, vi } from 'vitest'

import { getAllResources, getResourcesByType } from './action'

const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))

beforeEach(() => {
  find.mockReset()
})

it('gets every published resource without its content', async () => {
  const resources = [{ id: 1, slug: 'see-2081' }]
  find.mockResolvedValue({ docs: resources })

  expect(await getAllResources()).toBe(resources)
  const [options] = find.mock.calls[0]!
  expect(options).toMatchObject({
    collection: 'resources',
    pagination: false,
    overrideAccess: false,
  })
  expect(options.select).not.toHaveProperty('content')
})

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
