import { revalidatePath, revalidateTag } from 'next/cache'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { revalidateSite, revalidateSiteOnDelete } from './revalidate-site'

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
  revalidateSite({
    collection: { slug: 'pages' },
    doc,
    operation,
    req: requestWith(request),
  } as unknown as Parameters<typeof revalidateSite>[0])

/** Runs the hook the way Payload does after a page is deleted. */
const remove = (request: Request = {}) =>
  revalidateSiteOnDelete({ doc: page, req: requestWith(request) } as unknown as Parameters<
    typeof revalidateSiteOnDelete
  >[0])

beforeEach(() => {
  vi.clearAllMocks()
})

describe.each([
  ['revalidateSite', save],
  ['revalidateSiteOnDelete', remove],
])('%s', (_name, run: (request?: Request) => unknown) => {
  it('refreshes the public pages and the redirects', () => {
    expect(run()).toBe(page)
    expect(revalidatePath).toHaveBeenCalledExactlyOnceWith('/(frontend)', 'layout')
    expect(vi.mocked(revalidateTag).mock.calls).toEqual([['redirects', 'max']])
  })

  it('does nothing when the refresh is turned off', () => {
    expect(run({ context: { disableRevalidate: true } })).toBe(page)
    expect(revalidatePath).not.toHaveBeenCalled()
    expect(revalidateTag).not.toHaveBeenCalled()
  })
})

describe('revalidateSite', () => {
  it('refreshes a page that is created and published at once', () => {
    save({}, page, 'create')
    expect(revalidatePath).toHaveBeenCalledOnce()
  })

  it('refreshes a page that is unpublished', () => {
    save({}, draft)
    expect(revalidatePath).toHaveBeenCalledOnce()
  })

  it('refreshes after a change to a document without drafts', () => {
    const program = { slug: 'class-10' }
    expect(save({}, program as unknown as typeof page, 'create')).toBe(program)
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
