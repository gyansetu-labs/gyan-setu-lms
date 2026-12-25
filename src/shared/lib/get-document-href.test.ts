import { describe, expect, it } from 'vitest'

import { getDocumentHref } from './get-document-href'

describe('getDocumentHref', () => {
  it('uses the full path of a page', () => {
    expect(getDocumentHref({ relationTo: 'pages', value: { path: 'about-us' } })).toBe('/about-us')
    expect(getDocumentHref({ relationTo: 'pages', value: { path: 'class-10/faq' } })).toBe(
      '/class-10/faq',
    )
  })

  it.each([
    ['nothing is chosen', null],
    ['nothing is set', undefined],
    ['the page is only an id', { relationTo: 'pages' as const, value: 4 }],
    ['the page has no path yet', { relationTo: 'pages' as const, value: { path: '' } }],
  ])('returns null when %s', (_name, reference) => {
    expect(getDocumentHref(reference)).toBeNull()
  })
})
