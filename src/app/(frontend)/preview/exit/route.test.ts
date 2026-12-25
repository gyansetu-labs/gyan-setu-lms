import { expect, it, vi } from 'vitest'

import { GET } from './route'

const disable = vi.hoisted(() => vi.fn())
vi.mock('next/headers', () => ({ draftMode: async () => ({ disable }) }))

it('turns preview off', async () => {
  expect((await GET()).status).toBe(204)
  expect(disable).toHaveBeenCalledOnce()
})
