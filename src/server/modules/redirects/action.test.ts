import { expect, it, vi } from 'vitest'

import { getRedirects } from './action'

const cacheOptions = vi.hoisted(() => vi.fn())
const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))
vi.mock('next/cache', () => ({
  unstable_cache: (load: () => unknown, _key: string[], options: object) => {
    cacheOptions(options)
    return load
  },
}))

it('gets every redirect with its page', async () => {
  const redirects = [{ id: 1, from: '/old' }]
  find.mockResolvedValue({ docs: redirects })

  expect(await getRedirects()).toBe(redirects)
  expect(find).toHaveBeenCalledExactlyOnceWith({
    collection: 'redirects',
    depth: 1,
    pagination: false,
  })
})

it('is cached under the tag that the hooks refresh', () => {
  expect(cacheOptions).toHaveBeenCalledExactlyOnceWith({ tags: ['redirects'] })
})
