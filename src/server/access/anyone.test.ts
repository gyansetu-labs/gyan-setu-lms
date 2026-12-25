import { describe, expect, it } from 'vitest'

import { anyone } from './anyone'

type Args = Parameters<typeof anyone>[0]

const visitor = { req: { user: null } } as unknown as Args
const loggedIn = { req: { user: { id: 1 } } } as unknown as Args

describe('anyone', () => {
  it('lets visitors in', () => {
    expect(anyone(visitor)).toEqual(true)
  })

  it('lets logged-in people in', () => {
    expect(anyone(loggedIn)).toEqual(true)
  })
})
