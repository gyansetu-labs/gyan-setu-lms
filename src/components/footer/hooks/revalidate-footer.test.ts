import { revalidateTag } from 'next/cache'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { revalidateFooter } from './revalidate-footer'

vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }))

const doc = { id: 1, navItems: [] }

/** Runs the hook the way Payload does after the footer is saved. */
const save = (context: object) =>
  revalidateFooter({
    doc,
    req: { context, payload: { logger: { info: vi.fn() } } },
  } as unknown as Parameters<typeof revalidateFooter>[0])

describe('revalidateFooter', () => {
  beforeEach(() => {
    vi.mocked(revalidateTag).mockClear()
  })

  it('refreshes the cached footer and returns the saved one', () => {
    expect(save({})).toBe(doc)
    expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('global_footer', 'max')
  })

  it('skips the refresh when it is turned off', () => {
    expect(save({ disableRevalidate: true })).toBe(doc)
    expect(revalidateTag).not.toHaveBeenCalled()
  })
})
