import { revalidatePath, revalidateTag } from 'next/cache'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { revalidateDelete, revalidatePage } from './revalidate-page'

vi.mock('next/cache', () => ({ revalidatePath: vi.fn(), revalidateTag: vi.fn() }))

const page = { path: 'class-10/exam-tips', _status: 'published' }
const draft = { ...page, _status: 'draft' }

type Request = { context?: object; query?: object }

const requestWith = ({ context = {}, query = {} }: Request) => ({
  context,
  query,
  payload: { logger: { info: vi.fn() } },
})

/** Runs the hook the way Payload does after a page is saved. */
const save = (request: Request = {}, doc = page, operation = 'update') =>
  revalidatePage({ doc, operation, req: requestWith(request) } as unknown as Parameters<
    typeof revalidatePage
  >[0])

/** Runs the hook the way Payload does after a page is deleted. */
const remove = (request: Request = {}) =>
  revalidateDelete({ doc: page, req: requestWith(request) } as unknown as Parameters<
    typeof revalidateDelete
  >[0])

beforeEach(() => {
  vi.clearAllMocks()
})

describe.each([
  ['revalidatePage', save],
  ['revalidateDelete', remove],
])('%s', (_name, run: (request?: Request) => unknown) => {
  it('refreshes the custom pages, the sitemap and the redirects', () => {
    expect(run()).toBe(page)
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith('/(frontend)/[slug]', 'page')
    expect(vi.mocked(revalidateTag).mock.calls).toEqual([
      ['pages-sitemap', 'max'],
      ['redirects', 'max'],
    ])
  })

  it('does nothing when the refresh is turned off', () => {
    expect(run({ context: { disableRevalidate: true } })).toBe(page)
    expect(revalidatePath).not.toHaveBeenCalled()
    expect(revalidateTag).not.toHaveBeenCalled()
  })
})

describe('revalidatePage', () => {
  it('refreshes a page that is created and published at once', () => {
    save({}, page, 'create')
    expect(revalidatePath).toHaveBeenCalledOnce()
  })

  it('refreshes a page that is unpublished', () => {
    save({}, draft)
    expect(revalidatePath).toHaveBeenCalledOnce()
  })

  it('skips new drafts', () => {
    expect(save({}, draft, 'create')).toBe(draft)
    expect(revalidatePath).not.toHaveBeenCalled()
  })

  it('skips autosaved drafts', () => {
    expect(save({ query: { autosave: 'true' } })).toBe(page)
    expect(revalidatePath).not.toHaveBeenCalled()
  })
})
