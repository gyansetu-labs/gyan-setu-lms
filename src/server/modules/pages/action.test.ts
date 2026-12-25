import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getAllPages, getPageByPath } from './action'

const draftMode = vi.hoisted(() => vi.fn())
const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))
vi.mock('next/headers', () => ({ draftMode }))

const page = { id: 1, path: 'class-10/exam-tips' }

beforeEach(() => {
  find.mockReset().mockResolvedValue({ docs: [page] })
  draftMode.mockResolvedValue({ isEnabled: false })
})

describe('getAllPages', () => {
  it('gets every page that visitors can see', async () => {
    expect(await getAllPages()).toEqual([page])
    expect(find).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ collection: 'pages', pagination: false, overrideAccess: false }),
    )
  })
})

describe('getPageByPath', () => {
  it('gets the published page at the path', async () => {
    expect(await getPageByPath(page.path)).toBe(page)
    expect(find).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        where: { path: { equals: page.path } },
        draft: false,
        overrideAccess: false,
      }),
    )
  })

  it('gets the latest draft in a preview', async () => {
    draftMode.mockResolvedValue({ isEnabled: true })
    await getPageByPath(page.path)
    expect(find).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ draft: true, overrideAccess: true }),
    )
  })

  it('returns null when there is no page', async () => {
    find.mockResolvedValue({ docs: [] })
    expect(await getPageByPath('nope')).toBeNull()
  })
})
