import { describe, expect, it } from 'vitest'

import { getDownloadUrl, getMediaUrl } from './get-media-url'

const url = '/api/media/file/photo.webp'

describe('getMediaUrl', () => {
  it('adds the cache tag to the end of the address', () => {
    expect(getMediaUrl(url, 'v2')).toBe(`${url}?v2`)
  })

  it('makes the cache tag safe to use in an address', () => {
    expect(getMediaUrl(url, '2026-12-24T19:16:19.784Z')).toBe(`${url}?2026-12-24T19%3A16%3A19.784Z`)
    expect(getMediaUrl(url, 'a&b #1')).toBe(`${url}?a%26b%20%231`)
  })

  it('gives a new address only when the file is updated', () => {
    const before = getMediaUrl(url, '2026-12-24T19:16:19.784Z')

    expect(getMediaUrl(url, '2026-12-24T19:16:19.784Z')).toBe(before)
    expect(getMediaUrl(url, '2026-12-25T08:00:00.000Z')).not.toBe(before)
  })

  it.each([undefined, null, ''])('returns the address as it is when the cache tag is %j', (tag) => {
    expect(getMediaUrl(url, tag)).toBe(url)
  })

  it.each([undefined, null, ''])('returns empty text when the address is %j', (missing) => {
    expect(getMediaUrl(missing)).toBe('')
    expect(getMediaUrl(missing, 'v2')).toBe('')
  })

  it('keeps the domain of a full address', () => {
    expect(getMediaUrl('https://example.com/photo.webp', 'v2')).toBe(
      'https://example.com/photo.webp?v2',
    )
  })
})

describe('getDownloadUrl', () => {
  it.each(['/api/media/file/notes.pdf', 'https://cdn.example.com/notes.pdf'])(
    'asks for %s as a download',
    (file) => {
      expect(getDownloadUrl(file)).toBe(`${file}?download=1`)
    },
  )
})
