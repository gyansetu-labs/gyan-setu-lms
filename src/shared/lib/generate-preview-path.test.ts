import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { generatePreviewPath, generateRoutinePreviewPath } from './generate-preview-path'

/** Reads the address the way the preview route does. */
const read = (address: string | null) => new URL(address!, 'http://localhost')

describe('generatePreviewPath', () => {
  beforeEach(() => {
    vi.stubEnv('PREVIEW_SECRET', 'a secret & more')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('keeps Nepali letters in a routine preview and waits for a slug', () => {
    expect(generateRoutinePreviewPath('')).toBeNull()
    const { searchParams } = read(generateRoutinePreviewPath('परीक्षा-तालिका'))
    expect(decodeURIComponent(searchParams.get('path')!)).toBe('/routines/परीक्षा-तालिका')
  })

  it('opens the preview route with the page and the secret', () => {
    const { pathname, searchParams } = read(generatePreviewPath('about-us'))

    expect(pathname).toBe('/preview')
    expect(Object.fromEntries(searchParams)).toEqual({
      path: '/about-us',
      previewSecret: 'a secret & more',
    })
  })

  it.each([
    ['class-10/exam-tips', '/class-10/exam-tips'],
    ['a?b=c&d', '/a-b-c-d'],
    ['//example.com', '/example-com'],
  ])('always opens a page of this site for "%s"', (path, expected) => {
    expect(read(generatePreviewPath(path)).searchParams.get('path')).toBe(expected)
  })

  it.each([undefined, null, '', '/'])('returns null when the path is %j', (path) => {
    expect(generatePreviewPath(path)).toBeNull()
  })

  it('sends an empty secret when none is set', () => {
    vi.stubEnv('PREVIEW_SECRET', undefined)
    expect(read(generatePreviewPath('about-us')).searchParams.get('previewSecret')).toBe('')
  })
})
