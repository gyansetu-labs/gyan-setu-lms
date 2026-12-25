import { revalidateTag } from 'next/cache'
import { expect, it, vi } from 'vitest'

import { revalidateRedirects } from './revalidate-redirects'

vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }))

it('refreshes the cached redirects and returns the saved one', () => {
  const doc = { id: 1, from: '/old' }
  const req = { payload: { logger: { info: vi.fn() } } }

  const result = revalidateRedirects({ doc, req } as unknown as Parameters<
    typeof revalidateRedirects
  >[0])

  expect(result).toBe(doc)
  expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('redirects', 'max')
})
