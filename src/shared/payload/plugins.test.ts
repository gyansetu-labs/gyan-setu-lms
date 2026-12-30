import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const storage = {
  S3_BUCKET: 'media',
  S3_ENDPOINT: 'http://localhost:8333',
  S3_REGION: 'us-east-1',
  S3_ACCESS_KEY_ID: 'key',
  S3_SECRET_ACCESS_KEY: 'secret',
}

/** Loads the file again, because it reads the storage settings when it is imported. */
const loadPlugins = () => import('./plugins')

beforeEach(() => {
  vi.resetModules()
  vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://example.com')
  for (const [key, value] of Object.entries(storage)) vi.stubEnv(key, value)
})

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('plugins', () => {
  it('loads when every storage setting is there', async () => {
    expect((await loadPlugins()).plugins).not.toHaveLength(0)
  })

  it.each(Object.keys(storage))('fails at the start when %s is missing', async (key) => {
    vi.stubEnv(key, '')
    await expect(loadPlugins()).rejects.toThrow(`Missing ${key}`)
  })
})

describe('CDN address', () => {
  it.each([
    [{ filename: 'photo.webp' }, 'https://cdn.example.com/photo.webp'],
    [{ filename: 'photo.webp', prefix: '' }, 'https://cdn.example.com/photo.webp'],
    [{ filename: 'photo.webp', prefix: 'a b/c' }, 'https://cdn.example.com/a%20b/c/photo.webp'],
    [
      { filename: 'विज्ञान #1?.pdf' },
      `https://cdn.example.com/${encodeURIComponent('विज्ञान #1?.pdf')}`,
    ],
  ])('is made for %j', async (file, address) => {
    vi.stubEnv('S3_PUBLIC_URL', 'https://cdn.example.com')
    const { getCdnUrl } = await loadPlugins()
    expect(getCdnUrl(file)).toBe(address)
  })
})

describe('SEO tab', () => {
  it.each([
    [{ title: 'About us' }, 'About us | Gyan Setu'],
    [{ title: '' }, 'Gyan Setu'],
    [undefined, 'Gyan Setu'],
  ])('makes the title for %j', async (doc, title) => {
    const { generateTitle } = await loadPlugins()
    expect(generateTitle({ doc } as Parameters<typeof generateTitle>[0])).toBe(title)
  })

  it.each([
    [{ slug: 'see-2083' }, 'https://example.com/routines/see-2083'],
    [{ path: 'class-10/exam-tips' }, 'https://example.com/class-10/exam-tips'],
    [{ path: '' }, 'https://example.com'],
    [undefined, 'https://example.com'],
  ])('makes the address for %j', async (doc, address) => {
    const { generateURL } = await loadPlugins()
    expect(generateURL({ doc } as Parameters<typeof generateURL>[0])).toBe(address)
  })
})
