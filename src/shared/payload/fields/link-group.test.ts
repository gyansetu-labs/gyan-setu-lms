import type { ArrayField, GroupField } from 'payload'
import { describe, expect, it } from 'vitest'

import { linkGroup } from './link-group'

describe('linkGroup', () => {
  it('is a list of link fields', () => {
    expect(linkGroup()).toMatchObject({
      name: 'links',
      type: 'array',
      fields: [{ name: 'link', type: 'group' }],
      admin: { initCollapsed: true },
    })
  })

  it('passes the styles on to each link', () => {
    const [link] = (linkGroup({ appearances: false }) as ArrayField).fields as GroupField[]
    expect(link!.fields).not.toContainEqual(expect.objectContaining({ name: 'appearance' }))
  })

  it('applies the overrides and keeps the other settings', () => {
    expect(linkGroup({ overrides: { maxRows: 2 } })).toMatchObject({ name: 'links', maxRows: 2 })
  })
})
