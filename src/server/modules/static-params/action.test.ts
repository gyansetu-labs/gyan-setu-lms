import { expect, it, vi } from 'vitest'

import { resourceTypes } from '@/shared/lib/resource-types'

import { getStaticParams } from './action'

const science = { id: 4, slug: 'science', title: 'Science' }
const maths = { id: 5, slug: 'maths', title: 'Maths' }

vi.mock('@/server/modules/programs/action', () => ({
  getAllPrograms: async () => [{ slug: 'class-10', subjects: [science, maths] }],
}))
vi.mock('@/server/modules/resources/action', () => ({
  getAllResources: async () => [
    { slug: 'see-2081', type: 'past_paper', subject: 4 },
    { slug: 'grid', type: 'spec_grid', subject: 5 },
  ],
}))
vi.mock('@/server/modules/courses/action', () => ({
  getAllCourses: async () => [
    { slug: 'motion', subject: 4, lessons: [{ slug: 'force' }] },
    { slug: 'empty', subject: 5, lessons: null },
  ],
}))
vi.mock('@/server/modules/pages/action', () => ({
  getAllPages: async () =>
    [
      'faq',
      'class-10/tips',
      'a/b/c',
      'a/b/c/d',
      'a/b/courses/x',
      'a/b/courses/x/y',
      'a/b/c/d/e',
    ].map((path) => ({ path })),
}))

it('gets the programs and the custom pages with one part', async () => {
  expect(await getStaticParams('[slug]')).toEqual([{ slug: 'class-10' }, { slug: 'faq' }])
})

it('gets the subjects and the custom pages with two parts', async () => {
  expect(await getStaticParams('[slug]/[subject]')).toEqual([
    { slug: 'class-10', subject: 'science' },
    { slug: 'class-10', subject: 'maths' },
    { slug: 'class-10', subject: 'tips' },
  ])
})

it('gets every resource type of every subject, also when it is empty', async () => {
  const params = await getStaticParams('[slug]/[subject]/[type]')
  expect(params).toHaveLength(2 * resourceTypes.length + 1)
  expect(params).toContainEqual({ slug: 'class-10', subject: 'maths', type: 'past-papers' })
  expect(params).toContainEqual({ slug: 'a', subject: 'b', type: 'c' })
})

it('gets the resources under their own subject and type', async () => {
  expect(await getStaticParams('[slug]/[subject]/[type]/[resource]')).toEqual([
    { slug: 'class-10', subject: 'science', type: 'past-papers', resource: 'see-2081' },
    { slug: 'class-10', subject: 'maths', type: 'specification-grid', resource: 'grid' },
    { slug: 'a', subject: 'b', type: 'c', resource: 'd' },
  ])
})

it('gets the courses and lessons without the fixed part of the address', async () => {
  expect(await getStaticParams('[slug]/[subject]/courses/[course]')).toEqual([
    { slug: 'class-10', subject: 'science', course: 'motion' },
    { slug: 'class-10', subject: 'maths', course: 'empty' },
    { slug: 'a', subject: 'b', course: 'x' },
  ])
  expect(await getStaticParams('[slug]/[subject]/courses/[course]/[lesson]')).toEqual([
    { slug: 'class-10', subject: 'science', course: 'motion', lesson: 'force' },
    { slug: 'a', subject: 'b', course: 'x', lesson: 'y' },
  ])
})

it('gets the longer custom pages as a list of parts', async () => {
  expect(await getStaticParams('[...path]')).toEqual([{ path: ['a', 'b', 'c', 'd', 'e'] }])
})
