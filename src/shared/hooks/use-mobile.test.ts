import { act, renderHook } from '@testing-library/react'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useIsMobile } from './use-mobile'

// jsdom has no matchMedia, so this stands in for the browser window.
let isNarrow: boolean
let listeners: Set<() => void>
const matchMedia = vi.fn((_query: string) => ({
  get matches() {
    return isNarrow
  },
  addEventListener: (_type: 'change', listener: () => void) => listeners.add(listener),
  removeEventListener: (_type: 'change', listener: () => void) => listeners.delete(listener),
}))

function resizeTo(size: 'mobile' | 'desktop') {
  act(() => {
    isNarrow = size === 'mobile'
    listeners.forEach((listener) => listener())
  })
}

describe('useIsMobile', () => {
  beforeEach(() => {
    isNarrow = false
    listeners = new Set()
    matchMedia.mockClear()
    vi.stubGlobal('matchMedia', matchMedia)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('is false on a wide screen', () => {
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })

  it('is true on a narrow screen', () => {
    isNarrow = true
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)
  })

  it('checks for screens below 48rem, the same as the Tailwind md breakpoint', () => {
    renderHook(() => useIsMobile())
    expect(new Set(matchMedia.mock.calls.flat())).toEqual(new Set(['(width < 48rem)']))
  })

  it('updates when the screen is resized', () => {
    const { result } = renderHook(() => useIsMobile())

    resizeTo('mobile')
    expect(result.current).toBe(true)

    resizeTo('desktop')
    expect(result.current).toBe(false)
  })

  it('stops listening when the component is removed', () => {
    const { unmount } = renderHook(() => useIsMobile())
    expect(listeners.size).toBe(1)

    unmount()
    expect(listeners.size).toBe(0)
  })

  it('is false on the server, where there is no screen', () => {
    isNarrow = true
    const Example = () => String(useIsMobile())
    expect(renderToString(createElement(Example))).toBe('false')
    expect(matchMedia).not.toHaveBeenCalled()
  })
})
