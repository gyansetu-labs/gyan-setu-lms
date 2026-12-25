import { revalidateTag } from 'next/cache'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { revalidateHeader } from './revalidate-header'

vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }))

const doc = { id: 1, navItems: [] }

/** Runs the hook the way Payload does after the header is saved. */
const save = (context: object) =>
  revalidateHeader({
    doc,
    req: { context, payload: { logger: { info: vi.fn() } } },
  } as unknown as Parameters<typeof revalidateHeader>[0])

describe('revalidateHeader', () => {
  beforeEach(() => {
    vi.mocked(revalidateTag).mockClear()
  })

  it('refreshes the cached header and returns the saved one', () => {
    expect(save({})).toBe(doc)
    expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('global_header', 'max')
  })

  it('skips the refresh when it is turned off', () => {
    expect(save({ disableRevalidate: true })).toBe(doc)
    expect(revalidateTag).not.toHaveBeenCalled()
  })
})
