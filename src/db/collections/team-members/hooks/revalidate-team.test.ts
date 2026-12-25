import { revalidatePath } from 'next/cache'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { revalidateTeam } from './revalidate-team'

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))

const member = { id: 1, name: 'Sita' }

/** Runs the hook the way Payload does after a member is saved or deleted. */
const run = (context: object) => revalidateTeam({ doc: member, req: { context } } as never)

describe('revalidateTeam', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('refreshes the home and team pages', () => {
    expect(run({})).toBe(member)
    expect(vi.mocked(revalidatePath).mock.calls).toEqual([['/'], ['/team']])
  })

  it('does nothing when the refresh is turned off', () => {
    expect(run({ disableRevalidate: true })).toBe(member)
    expect(revalidatePath).not.toHaveBeenCalled()
  })
})
