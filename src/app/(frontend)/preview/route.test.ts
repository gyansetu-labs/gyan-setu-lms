// @vitest-environment node
import { NextRequest } from 'next/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { generatePreviewPath } from '@/shared/lib/generate-preview-path'

import { GET } from './route'

const { auth, draft } = vi.hoisted(() => ({
  auth: vi.fn(),
  draft: { enable: vi.fn(), disable: vi.fn() },
}))
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ auth }) }))
vi.mock('next/headers', () => ({ draftMode: async () => draft }))

/** Opens an address the way the browser of an editor does. */
const open = (address: string) =>
  GET(new NextRequest(new URL(address, 'http://localhost'), { headers: { cookie: 'a=b' } }))

/** Builds the address for a path that `generatePreviewPath` would never make. */
const addressOf = (path: string) =>
  `/preview?${new URLSearchParams({ path, previewSecret: 'key' })}`

beforeEach(() => {
  vi.stubEnv('PREVIEW_SECRET', 'key')
  vi.clearAllMocks()
  auth.mockResolvedValue({ user: { id: 1 } })
})

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('GET /preview', () => {
  it('turns preview on and opens the page for someone who is signed in', async () => {
    await expect(open(generatePreviewPath('class-10/faq')!)).rejects.toMatchObject({
      digest: expect.stringContaining(';/class-10/faq;'),
    })
    expect(auth.mock.calls[0]![0].headers.get('cookie')).toBe('a=b')
    expect(draft.enable).toHaveBeenCalledOnce()
  })

  it('turns preview off for someone who is not signed in', async () => {
    auth.mockResolvedValue({ user: null })

    expect((await open(addressOf('/about-us'))).status).toBe(403)
    expect(draft.disable).toHaveBeenCalledOnce()
    expect(draft.enable).not.toHaveBeenCalled()
  })

  it.each(['/preview?path=%2Fabout-us', '/preview?path=%2Fabout-us&previewSecret=wrong'])(
    'refuses "%s", which has no valid secret',
    async (address) => {
      expect((await open(address)).status).toBe(403)
      expect(auth).not.toHaveBeenCalled()
    },
  )

  it('refuses every request when no secret is set', async () => {
    vi.stubEnv('PREVIEW_SECRET', undefined)
    expect((await open('/preview?path=%2Fabout-us')).status).toBe(403)
  })

  it.each(['', 'about-us', '//example.com', 'https://example.com'])(
    'refuses the path "%s", which is not a page of this site',
    async (path) => {
      expect((await open(addressOf(path))).status).toBe(400)
      expect(draft.enable).not.toHaveBeenCalled()
    },
  )
})
