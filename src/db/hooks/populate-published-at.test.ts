import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { populatePublishedAt } from './populate-published-at'

type Args = Parameters<typeof populatePublishedAt>[0]

const now = new Date('2026-12-25T08:00:00.000Z')
const data = { title: 'About us' }

/** Runs the hook the way Payload does when a document is saved. */
const save = (requestData?: object, operation: Args['operation'] = 'create') =>
  populatePublishedAt({ data, operation, req: { data: requestData } } as unknown as Args)

describe('populatePublishedAt', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it.each(['create', 'update'] as const)('fills in the date on %s', (operation) => {
    expect(save({}, operation)).toEqual({ title: 'About us', publishedAt: now })
  })

  it.each([null, ''])('fills in the date when it is %j', (publishedAt) => {
    expect(save({ publishedAt })).toEqual({ title: 'About us', publishedAt: now })
  })

  it('keeps the date the editor picked', () => {
    expect(save({ publishedAt: '2026-01-01T00:00:00.000Z' })).toBe(data)
  })

  it('does nothing when the save has no request data', () => {
    expect(save()).toBe(data)
  })

  it('does not change the original data', () => {
    save({})
    expect(data).toEqual({ title: 'About us' })
  })
})
