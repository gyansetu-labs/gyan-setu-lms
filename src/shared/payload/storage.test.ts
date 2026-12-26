import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const storage = {
  S3_BUCKET: 'media',
  S3_ENDPOINT: 'http://localhost:8333',
  S3_REGION: 'us-east-1',
  S3_ACCESS_KEY_ID: 'key',
  S3_SECRET_ACCESS_KEY: 'secret',
}

beforeEach(() => {
  vi.resetModules()
  for (const [key, value] of Object.entries(storage)) vi.stubEnv(key, value)
})

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('storage', () => {
  it('reads the settings', async () => {
    expect(await import('./storage')).toMatchObject({
      storageBucket: 'media',
      storageConfig: {
        endpoint: 'http://localhost:8333',
        region: 'us-east-1',
        credentials: { accessKeyId: 'key', secretAccessKey: 'secret' },
      },
    })
  })

  it.each(Object.keys(storage))('fails at the start when %s is missing', async (key) => {
    vi.stubEnv(key, '')
    await expect(import('./storage')).rejects.toThrow(`Missing ${key}`)
  })
})
