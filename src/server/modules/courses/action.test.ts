import { expect, it, vi } from 'vitest'

import { getCourseBySlug } from './action'

const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))

it('gets the published course of the subject', async () => {
  const course = { id: 1, slug: 'motion' }
  find.mockResolvedValue({ docs: [course] })

  expect(await getCourseBySlug(4, 'motion')).toBe(course)
  expect(find).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({
      collection: 'courses',
      where: { subject: { equals: 4 }, slug: { equals: 'motion' } },
      overrideAccess: false,
    }),
  )
})

it('returns null when there is no course', async () => {
  find.mockResolvedValue({ docs: [] })
  expect(await getCourseBySlug(4, 'nope')).toBeNull()
})
