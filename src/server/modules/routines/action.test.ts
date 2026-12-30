import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getLatestRoutine, getRoutine, getRoutines } from './action'

const { draftMode, find } = vi.hoisted(() => ({ draftMode: vi.fn(), find: vi.fn() }))
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))
vi.mock('next/headers', () => ({ draftMode }))

const routine = { id: 1, slug: 'see-2083', title: 'SEE 2083' }

beforeEach(() => {
  find.mockReset().mockResolvedValue({ docs: [routine] })
  draftMode.mockResolvedValue({ isEnabled: false })
})

describe('routines', () => {
  it('gets only the latest published routine for the homepage', async () => {
    expect(await getLatestRoutine()).toBe(routine)
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'routines',
        overrideAccess: false,
        sort: ['-publishedAt', '-id'],
        limit: 1,
        select: { title: true, slug: true },
      }),
    )
  })

  it('omits the homepage notice when there are no published routines', async () => {
    find.mockResolvedValue({ docs: [] })
    expect(await getLatestRoutine()).toBeNull()
  })

  it('lists published summaries newest first, even during preview', async () => {
    draftMode.mockResolvedValue({ isEnabled: true })
    expect(await getRoutines()).toEqual([routine])
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'routines',
        overrideAccess: false,
        sort: ['-publishedAt', '-id'],
        pagination: false,
      }),
    )
  })

  it.each([true, false])('only reads drafts in preview mode (preview %s)', async (isEnabled) => {
    draftMode.mockResolvedValue({ isEnabled })
    expect(await getRoutine(routine.slug)).toBe(routine)
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'routines',
        where: { slug: { equals: routine.slug } },
        draft: isEnabled,
        overrideAccess: isEnabled,
      }),
    )
  })

  it('returns null for a missing or unpublished routine', async () => {
    find.mockResolvedValue({ docs: [] })
    expect(await getRoutine('unpublished')).toBeNull()
  })
})
