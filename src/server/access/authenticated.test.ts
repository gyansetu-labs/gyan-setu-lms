import { describe, expect, it } from 'vitest'

import { authenticated } from './authenticated'

type Args = Parameters<typeof authenticated>[0]

const visitor = { req: { user: null } } as unknown as Args
const loggedIn = { req: { user: { id: 1 } } } as unknown as Args

describe('authenticated', () => {
  it('keeps visitors out', () => {
    expect(authenticated(visitor)).toEqual(false)
  })

  it('lets logged-in people in', () => {
    expect(authenticated(loggedIn)).toEqual(true)
  })
})
