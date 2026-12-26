import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { pageContext, progressMilestones, track, trackPage } from './analytics'

describe('study activity', () => {
  it('uses published study slugs and distinguishes custom pages with similar paths', () => {
    expect(pageContext('/study-materials/class-10', true)).toMatchObject({
      page_type: 'class',
      class_grade: 'class-10',
    })
    expect(pageContext('/class-10/english/past-papers/2082', true)).toMatchObject({
      page_type: 'resource',
      subject_id: 'english',
      material_kind: 'past-papers',
      material_id: '2082',
    })
    expect(pageContext('/class-10/science/courses/physics/light', true)).toMatchObject({
      page_type: 'lesson',
      course_id: 'physics',
      lesson_id: 'light',
    })
    expect(pageContext('/class-10/extra', false).page_type).toBe('other')
    expect(
      pageContext('/class-10/nepali/textbook/' + encodeURIComponent('नेपाली'), true).material_id,
    ).toBe('नेपाली')
  })

  it('counts each quarter once even when jumping forward or scrolling back', () => {
    const values: number[] = []
    const progress = progressMilestones((p) => values.push(p))
    progress(1, 0)
    progress(6, 8)
    progress(3, 8)
    progress(8, 8)
    expect(values).toEqual([25, 50, 75, 100])
  })
})

describe('public Google tag', () => {
  let stop: (() => void) | undefined
  const commands = () => (window.dataLayer as IArguments[]).map((entry) => Array.from(entry))

  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', location.origin)
  })

  afterEach(() => {
    stop?.()
    document.body.replaceChildren()
    document.querySelector('script[src*="googletagmanager"]')?.remove()
    delete window.dataLayer
    delete window.gtag
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('stays off on other origins, private routes and invalid configurations', () => {
    for (const path of ['/admin', '/admin/login', '/api/users', '/preview']) {
      expect(trackPage('GTM-TEST', path)).toBeUndefined()
    }
    expect(trackPage('invalid', '/')).toBeUndefined()
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://other.example')
    expect(trackPage('GTM-TEST', '/')).toBeUndefined()
    track('menu_open')
    expect(window.dataLayer).toBeUndefined()
  })

  it('avoids automatic search events for legacy URLs with typed terms', () => {
    history.replaceState(null, '', '/?q=private')
    try {
      expect(trackPage('GTM-TEST', '/')).toBeUndefined()
      expect(window.dataLayer).toBeUndefined()
    } finally {
      history.replaceState(null, '', '/')
    }
  })

  it('queues views before the tag loads and disables advertising', () => {
    stop = trackPage('GTM-TEST', '/')
    stop?.()
    stop = trackPage('GTM-TEST', '/team', '/')
    expect(document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(1)
    expect(commands()[0]).toEqual([
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      },
    ])
    expect(commands()[1]?.[1]).toMatchObject({ send_page_view: false, allow_google_signals: false })
    expect(commands().filter(([, name]) => name === 'page_view')).toHaveLength(2)
    expect(commands().at(-2)).toEqual([
      'set',
      { page_location: location.origin + '/team', page_referrer: location.origin + '/' },
    ])
  })

  it('leaves subsequent page views to GTM history tracking and attributes study activity to the new path', () => {
    stop = trackPage('GTM-TEST', '/')
    document.querySelector('script[src*="googletagmanager"]')!.dispatchEvent(new Event('load'))
    stop?.()
    document.body.innerHTML = '<main data-study-page></main>'
    stop = trackPage('GTM-TEST', '/class-10', '/')
    expect(commands().filter(([, name]) => name === 'page_view')).toHaveLength(1)
    expect(commands().at(-1)).toEqual([
      'event',
      'materials_view',
      expect.objectContaining({
        page_type: 'class',
        page_location: location.origin + '/class-10',
        page_referrer: location.origin + '/',
      }),
    ])
  })

  it('records Next links in capture phase without copying query strings, form text or admin links', () => {
    document.body.innerHTML =
      '<header><a href="/study-materials/class-10?token=private#textbook"><span>private</span></a></header><a href="/admin"></a><a href="https://cdn.example/file.pdf?token=private" download></a>'
    stop = trackPage('GTM-TEST', '/')
    for (const link of document.links) {
      link.onclick = (e) => e.preventDefault()
      link.click()
    }
    expect(commands().slice(4)).toEqual([
      [
        'event',
        'materials_click',
        expect.objectContaining({
          destination_path: '/study-materials/class-10',
          material_kind: 'textbook',
          link_placement: 'header',
        }),
      ],
      ['event', 'pdf_download', expect.anything()],
    ])
    expect(JSON.stringify(commands())).not.toContain('private')
  })

  it('stops tracking when leaving the page and pauses study time in hidden tabs', () => {
    vi.useFakeTimers()
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
    document.body.innerHTML = '<main data-study-page></main>'
    stop = trackPage('GTM-TEST', '/class-10/english/textbook/book')
    vi.advanceTimersByTime(20000)
    hidden.mockReturnValue(true)
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(60000)
    expect(commands().at(-1)?.[1]).toBe('materials_view')
    hidden.mockReturnValue(false)
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(10000)
    expect(commands().at(-1)).toEqual([
      'event',
      'study_time',
      expect.objectContaining({ visible_seconds: 30 }),
    ])
    const count = commands().length
    stop?.()
    vi.advanceTimersByTime(300000)
    track('menu_open')
    expect(commands()).toHaveLength(count)
  })
})
