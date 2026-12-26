import { getResourceType } from '@/shared/lib/resource-types'

type Params = Record<string, string | number | undefined>
type Track = (name: string, params?: Params) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

// Only the public layout installs a tracker. Components can also render in previews and tests.
let currentTrack: Track | undefined
let historyTrackingReady = false

export function track(name: string, params?: Params) {
  currentTrack?.(name, params)
}

export function pageContext(path: string, studyPage: boolean): Params {
  if (path === '/') return { content_group: 'Home', page_type: 'home' }
  if (path === '/contact' || path === '/team') {
    return { content_group: 'Company', page_type: path.slice(1) }
  }
  if (!studyPage) return { content_group: 'Other', page_type: 'other' }

  const [program, subject, kind, item, lesson] = path.slice(1).split('/').map(decodeURIComponent)
  if (kind === 'courses') {
    return {
      content_group: 'Courses',
      page_type: lesson ? 'lesson' : 'course',
      class_grade: program,
      subject_id: subject,
      course_id: item,
      lesson_id: lesson,
    }
  }
  const catalog = program === 'study-materials'
  return {
    content_group: 'Study materials',
    page_type: item
      ? 'resource'
      : kind
        ? 'resource_type'
        : subject && !catalog
          ? 'subject'
          : 'class',
    class_grade: catalog ? subject : program,
    subject_id: catalog ? undefined : subject,
    material_kind: kind,
    material_id: item,
  }
}

export function progressMilestones(report: (percent: number) => void) {
  let next = 25
  return (position: number, total: number) => {
    if (total <= 0 || !Number.isFinite(total)) return
    while (next <= 100 && position / total >= next / 100) {
      report(next)
      next += 25
    }
  }
}

function placement(link: HTMLAnchorElement) {
  if (link.closest('header [data-slot="collapsible-content"]')) return 'mobile_menu'
  if (link.closest('[data-slot="breadcrumb"]')) return 'breadcrumb'
  if (link.closest('header')) return 'header'
  if (link.closest('footer')) return 'footer'
  if (link.closest('[data-pdf-toolbar]')) return 'pdf_toolbar'
  if (link.closest('aside, nav[aria-label="Course lessons"]')) return 'sidebar'
  return 'content'
}

function onClick(event: MouseEvent) {
  if (!(event.target instanceof Element) || event.button > 1) return
  if (event.target.matches('video[src="/videos/hero.mp4"]')) return track('hero_video_click')
  const link = event.target.closest('a[href]')
  if (!(link instanceof HTMLAnchorElement)) return
  let url: URL
  try {
    url = new URL(link.href)
  } catch {
    return
  }
  const params = { link_placement: placement(link) }
  if (url.protocol === 'tel:' || url.protocol === 'mailto:') {
    return track('contact_click', { ...params, method: url.protocol.slice(0, -1) })
  }
  if (!['http:', 'https:'].includes(url.protocol)) return
  const path = url.pathname
  if (link.closest('[data-pdf-toolbar]') || /\.pdf$/i.test(path)) {
    return track(link.hasAttribute('download') ? 'pdf_download' : 'pdf_open', params)
  }
  if (link.hasAttribute('download')) return track('resource_download', params)
  if (url.origin !== location.origin) {
    const youtube = /(^|\.)(youtube\.com|youtu\.be)$/.test(url.hostname)
    const name = youtube
      ? path === '/playlist'
        ? 'playlist_click'
        : 'video_click'
      : 'outbound_click'
    return track(name, { ...params, link_domain: url.hostname })
  }
  if (/^\/(admin|api|preview)(\/|$)/.test(path)) return

  const kind = getResourceType(url.hash.slice(1))?.path
  const [, program, , section, , lesson] = path.split('/')
  let name = 'navigation_click'
  if (path === location.pathname && url.hash && !kind) name = 'section_click'
  else if (path === '/') name = 'home_click'
  else if (path === '/contact') name = 'contact_click'
  else if (path === '/team') name = 'team_click'
  else if (section === 'courses') name = lesson ? 'lesson_click' : 'course_click'
  else if (
    program === 'study-materials' ||
    program?.startsWith('class-') ||
    getResourceType(section ?? '')
  ) {
    name = 'materials_click'
  }
  track(name, { ...params, destination_path: path, ...(kind && { material_kind: kind }) })
}

function studyTimer() {
  const milestones = [30, 120, 300]
  let elapsed = 0
  let since = 0
  let timer: number
  function schedule() {
    const next = milestones[0]
    if (!next || document.hidden) return
    since = performance.now()
    timer = window.setTimeout(
      () => {
        elapsed += performance.now() - since
        milestones.shift()
        track('study_time', { visible_seconds: next })
        schedule()
      },
      next * 1000 - elapsed,
    )
  }
  function visibilityChanged() {
    if (document.hidden) {
      window.clearTimeout(timer)
      elapsed += performance.now() - since
    } else schedule()
  }
  document.addEventListener('visibilitychange', visibilityChanged)
  schedule()
  return () => {
    window.clearTimeout(timer)
    document.removeEventListener('visibilitychange', visibilityChanged)
  }
}

function initialize(container: string, page: Params) {
  window.dataLayer ??= []
  // GTM consumes the gtag command queue as Arguments objects.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('set', {
    ...page,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
  })
  window.gtag('js', new Date())
  const script = document.createElement('script')
  historyTrackingReady = false
  script.onload = () => {
    historyTrackingReady = true
  }
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${container}`
  document.head.append(script)
}

export function trackPage(container: string, path: string, previous?: string) {
  if (!/^GTM-[A-Z0-9]+$/.test(container) || location.origin !== process.env.NEXT_PUBLIC_SERVER_URL)
    return
  if (/^\/(admin|api|preview)(\/|$)/.test(path)) return
  // The published container also detects searches from the address bar before reading page_location.
  const query = new URLSearchParams(location.search)
  if (['q', 's', 'search', 'query', 'keyword'].some((key) => query.has(key))) return
  const context = pageContext(path, !!document.querySelector('main[data-study-page]'))
  const page = {
    page_location: location.origin + path,
    page_referrer: previous
      ? location.origin + previous
      : document.referrer
        ? new URL(document.referrer).origin
        : '',
  }
  if (!window.gtag) initialize(container, page)
  else window.gtag('set', page)
  const gtag = window.gtag!
  currentTrack = (name, params) => gtag('event', name, { ...page, ...context, ...params })
  // The published container observes history changes once loaded. Only queue views it cannot see.
  if (!historyTrackingReady) track('page_view')
  if (context.content_group === 'Study materials') track('materials_view')
  if (context.page_type === 'course') track('course_view')
  if (context.page_type === 'lesson') track('lesson_view')

  const stopTimer =
    context.page_type === 'resource' || context.page_type === 'lesson' ? studyTimer() : undefined
  const depth = progressMilestones((depth_percent) => track('scroll_depth', { depth_percent }))
  function onScroll() {
    depth(Math.ceil(window.scrollY), document.documentElement.scrollHeight - window.innerHeight)
  }

  // Capture before Next's Link handles navigation or the phone menu unmounts.
  document.addEventListener('click', onClick, true)
  document.addEventListener('auxclick', onClick, true)
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => {
    currentTrack = undefined
    stopTimer?.()
    document.removeEventListener('click', onClick, true)
    document.removeEventListener('auxclick', onClick, true)
    window.removeEventListener('scroll', onScroll)
  }
}
