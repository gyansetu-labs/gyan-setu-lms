import { describe, expect, it } from 'vitest'

import { authenticatedOrPublished } from './authenticated-or-published'

type Args = Parameters<typeof authenticatedOrPublished>[0]

const visitor = { req: { user: null } } as unknown as Args
const loggedIn = { req: { user: { id: 1, collection: 'users' } } } as unknown as Args
const aiKey = { req: { user: { id: 1, collection: 'payload-mcp-api-keys' } } } as unknown as Args

describe('authenticatedOrPublished', () => {
  it('shows visitors only published documents', () => {
    expect(authenticatedOrPublished(visitor)).toEqual({ _status: { equals: 'published' } })
  })

  it('shows logged-in people everything', () => {
    expect(authenticatedOrPublished(loggedIn)).toEqual(true)
  })

  it('shows an AI key only published documents', () => {
    expect(authenticatedOrPublished(aiKey)).toEqual({ _status: { equals: 'published' } })
  })
})
