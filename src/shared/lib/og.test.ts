import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { Media, Page } from '@/payload-types'

import { generateMeta, mergeOpenGraph } from './og'

describe('mergeOpenGraph', () => {
  it('returns the site defaults when the page sets nothing', () => {
    expect(mergeOpenGraph()).toEqual({
      type: 'website',
      siteName: 'Gyan Setu',
      title: 'GyanSetu Labs',
      description: expect.stringContaining('We help students in Nepal'),
    })
  })

  it('uses the details of the page and fills in the rest', () => {
    expect(mergeOpenGraph({ title: 'About us', url: '/about-us' })).toEqual({
      ...mergeOpenGraph(),
      title: 'About us',
      url: '/about-us',
    })
  })

  it('does not change the defaults', () => {
    const defaults = mergeOpenGraph()
    mergeOpenGraph({ title: 'About us' })
    expect(mergeOpenGraph()).toEqual(defaults)
  })
})

const page = (meta: Page['meta'], path = 'about-us') => ({ path, meta })
const image = (fields: Partial<Media>) => fields as Media

describe('generateMeta', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://example.com')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('uses the title, description and image from the SEO tab', () => {
    const meta = page({
      title: 'About us',
      description: 'Who we are.',
      image: image({ url: '/api/media/file/team.png' }),
    })

    expect(generateMeta(meta)).toEqual({
      title: 'About us | Gyan Setu',
      description: 'Who we are.',
      openGraph: {
        type: 'website',
        siteName: 'Gyan Setu',
        title: 'About us | Gyan Setu',
        description: 'Who we are.',
        images: [{ url: 'https://example.com/api/media/file/team.png' }],
        url: '/about-us',
      },
    })
  })

  it.each([
    ['About us', 'About us | Gyan Setu'],
    ['About us | Gyan Setu', 'About us | Gyan Setu'],
    ['About Gyan Setu', 'About Gyan Setu'],
    ['Gyan Setu', 'Gyan Setu'],
    ['Gyan Setu team', 'Gyan Setu team | Gyan Setu'],
    ['', 'Gyan Setu'],
    [null, 'Gyan Setu'],
  ])('turns the title %j into "%s"', (title, expected) => {
    const meta = generateMeta(page({ title }))

    expect(meta.title).toBe(expected)
    expect(meta.openGraph?.title).toBe(expected)
  })

  it('gives each page its own address', () => {
    expect(generateMeta(page({}, 'faq')).openGraph?.url).toBe('/faq')
    expect(generateMeta(page({}, 'class-10/faq')).openGraph?.url).toBe('/class-10/faq')
  })

  it('prefers the image size made for link previews', () => {
    const sizes = { og: { url: '/api/media/file/team-1200x630.png' } }
    const meta = generateMeta(page({ image: image({ url: '/api/media/file/team.png', sizes }) }))

    expect(meta.openGraph?.images).toEqual([
      { url: 'https://example.com/api/media/file/team-1200x630.png' },
    ])
  })

  it('keeps an image address that already has a domain', () => {
    const meta = generateMeta(page({ image: image({ url: 'https://cdn.example.com/team.png' }) }))
    expect(meta.openGraph?.images).toEqual([{ url: 'https://cdn.example.com/team.png' }])
  })

  it.each([null, undefined, 43, image({ url: null })])('has no image when it is %j', (value) => {
    expect(generateMeta(page({ image: value })).openGraph).not.toHaveProperty('images')
  })

  it('uses the site defaults for a page with an empty SEO tab', () => {
    expect(generateMeta(page({ title: '', description: '', image: null }, ''))).toEqual({
      title: 'Gyan Setu',
      description: undefined,
      openGraph: { ...mergeOpenGraph(), title: 'Gyan Setu' },
    })
  })

  it('says so when the page does not exist', () => {
    expect(generateMeta(null)).toEqual({ title: 'Page not found | Gyan Setu' })
  })
})
