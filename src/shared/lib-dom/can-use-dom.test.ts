import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

/** Loads the module again, because its value is worked out once when it is first imported. */
async function loadCanUseDOM() {
  return (await import('./can-use-dom')).default
}

describe('canUseDOM', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('is true in the browser', async () => {
    expect(await loadCanUseDOM()).toBe(true)
  })

  it('is false on the server, where there is no window', async () => {
    vi.stubGlobal('window', undefined)
    expect(await loadCanUseDOM()).toBe(false)
  })

  it.each([
    ['no document', {}],
    ['a document that cannot create elements', { document: {} }],
  ])('is false when the window has %s', async (_name, fakeWindow) => {
    vi.stubGlobal('window', fakeWindow)
    expect(await loadCanUseDOM()).toBe(false)
  })
})
