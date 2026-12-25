import { act, renderHook } from '@testing-library/react'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { useHideOnScroll } from './use-hide-on-scroll'

/** The furthest the test page can scroll. */
const end = 3000

/** Scrolls the page to each point in turn. */
function scrollTo(...points: number[]) {
  act(() => {
    for (const y of points) {
      vi.stubGlobal('scrollY', y)
      window.dispatchEvent(new Event('scroll'))
    }
  })
}

beforeEach(() => {
  vi.stubGlobal('scrollY', 0)
  vi.stubGlobal('innerHeight', 800)
  vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(end + 800)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it('shows the header at first, also on the server', () => {
  const Header = () => createElement('p', null, String(useHideOnScroll()))
  expect(renderToString(createElement(Header))).toBe('<p>false</p>')
  expect(renderHook(() => useHideOnScroll()).result.current).toBe(false)
})

it('hides after scrolling down and shows after scrolling up a little', () => {
  const { result } = renderHook(() => useHideOnScroll())

  scrollTo(400)
  expect(result.current).toBe(true)
  scrollTo(900, 890)
  expect(result.current).toBe(false)
  scrollTo(950)
  expect(result.current).toBe(true)
})

it('ignores very small movements, but adds up slow scrolling', () => {
  const { result } = renderHook(() => useHideOnScroll())

  scrollTo(400, 395, 399, 394)
  expect(result.current).toBe(true)
  scrollTo(391)
  expect(result.current).toBe(false)
  scrollTo(394, 392, 397)
  expect(result.current).toBe(false)
  scrollTo(400)
  expect(result.current).toBe(true)
})

it('always shows near the top of the page', () => {
  const { result } = renderHook(() => useHideOnScroll())

  scrollTo(40, 80)
  expect(result.current).toBe(false)
  scrollTo(84)
  expect(result.current).toBe(true)
  scrollTo(80)
  expect(result.current).toBe(false)
})

it('stays the same when the page bounces at its ends', () => {
  const { result } = renderHook(() => useHideOnScroll())

  scrollTo(end, end + 90, end)
  expect(result.current).toBe(true)
  scrollTo(0, -90, 0)
  expect(result.current).toBe(false)
})

it('starts from the current place when the page opens already scrolled', () => {
  vi.stubGlobal('scrollY', 1500)
  const { result } = renderHook(() => useHideOnScroll())

  scrollTo(1500)
  expect(result.current).toBe(false)
  scrollTo(1520)
  expect(result.current).toBe(true)
})

it('stops listening when the header is removed', () => {
  const remove = vi.spyOn(window, 'removeEventListener')
  renderHook(() => useHideOnScroll()).unmount()
  expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function))
})
