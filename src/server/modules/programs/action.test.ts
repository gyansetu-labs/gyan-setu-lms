import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getProgramBySlug, getProgramSlugs, getProgramSubject } from './action'

const find = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ find }) }))

const science = { id: 4, slug: 'science' }
const program = { id: 1, slug: 'class-10', subjects: [7, science] }

beforeEach(() => {
  find.mockReset().mockResolvedValue({ docs: [program] })
})

describe('getProgramSlugs', () => {
  it('gets the slug of every program', async () => {
    expect(await getProgramSlugs()).toEqual(['class-10'])
  })
})

describe('getProgramBySlug', () => {
  it('gets the program', async () => {
    expect(await getProgramBySlug('class-10')).toBe(program)
    expect(find).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        collection: 'programs',
        where: { slug: { equals: 'class-10' } },
        overrideAccess: false,
      }),
    )
  })

  it('returns null when there is no program', async () => {
    find.mockResolvedValue({ docs: [] })
    expect(await getProgramBySlug('class-99')).toBeNull()
  })
})

describe('getProgramSubject', () => {
  it('gets the program and the subject', async () => {
    expect(await getProgramSubject('class-10', 'science')).toEqual({ program, subject: science })
  })

  it('returns null when the subject is not in the program', async () => {
    expect(await getProgramSubject('class-10', 'physics')).toBeNull()
  })

  it('returns null when there is no program', async () => {
    find.mockResolvedValue({ docs: [] })
    expect(await getProgramSubject('class-99', 'science')).toBeNull()
  })
})
