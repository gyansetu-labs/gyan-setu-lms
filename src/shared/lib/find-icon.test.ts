// @vitest-environment node
import { IconAtom2, IconFlask, IconSquareRoot2 } from '@tabler/icons-react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { findIcon } from './find-icon'

describe('findIcon', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.resetModules()
  })

  it.each([
    ['flask', IconFlask],
    ['atom-2', IconAtom2],
    ['square-root-2', IconSquareRoot2],
  ])('finds the icon named %s', (name, icon) => {
    expect(findIcon(name)).toBe(icon)
  })

  it.each(['', 'not-an-icon'])('returns undefined for the name "%s"', (name) => {
    expect(findIcon(name)).toBeUndefined()
  })

  it('throws in the browser', async () => {
    vi.resetModules()
    vi.stubGlobal('window', { document: { createElement: () => {} } })
    const { findIcon: findIconInBrowser } = await import('./find-icon')

    expect(() => findIconInBrowser('flask')).toThrow('never use it on the client side')
  })
})
