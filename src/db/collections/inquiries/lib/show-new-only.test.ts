import { describe, expect, it } from 'vitest'

import { showNewOnly } from './show-new-only'

/** Filters the list the way Payload does. */
const filter = (query: object) => showNewOnly({ req: { query } } as never)

describe('showNewOnly', () => {
  it('shows only new inquiries at first', () => {
    expect(filter({})).toEqual({ status: { equals: 'new' } })
  })

  it.each([{ show: 'all' }, { where: { role: { equals: 'parent' } } }])(
    'shows every inquiry for %j',
    (query) => {
      expect(filter(query)).toBeNull()
    },
  )
})
