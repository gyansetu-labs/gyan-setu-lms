import { beforeEach, expect, it, vi } from 'vitest'

import { getAllCourses, getCourseBySlug } from './action'

const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))

beforeEach(() => {
  find.mockReset()
})

it('gets every published course', async () => {
  const courses = [{ id: 1, slug: 'motion', subject: 4 }]
  find.mockResolvedValue({ docs: courses })

  expect(await getAllCourses()).toBe(courses)
  expect(find).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({
      collection: 'courses',
      pagination: false,
      depth: 0,
      overrideAccess: false,
    }),
  )
})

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
