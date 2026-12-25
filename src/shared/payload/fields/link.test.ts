import type { Field, GroupField } from 'payload'
import { describe, expect, it } from 'vitest'

import { link } from './link'

type NamedField = Field & { name: string }

/** Every field an editor sees, including the ones inside rows. */
const fieldsOf = (field: Field) =>
  (field as GroupField).fields.flatMap((one) =>
    one.type === 'row' ? one.fields : one,
  ) as NamedField[]

const namesOf = (field: Field) => fieldsOf(field).map(({ name }) => name)
const find = (field: Field, name: string) => fieldsOf(field).find((one) => one.name === name)

describe('link', () => {
  it('has every option by default', () => {
    const field = link()
    expect(field).toMatchObject({ name: 'link', type: 'group' })
    expect(namesOf(field)).toEqual(['type', 'newTab', 'reference', 'url', 'label', 'appearance'])
  })

  it('leaves out the label when it is disabled', () => {
    expect(namesOf(link({ disableLabel: true }))).not.toContain('label')
  })

  it('leaves out the style when appearances is false', () => {
    expect(namesOf(link({ appearances: false }))).not.toContain('appearance')
  })

  it.each([
    [undefined, ['default', 'outline']],
    [['outline' as const], ['outline']],
  ])('offers the right styles when appearances is %j', (appearances, values) => {
    expect(find(link({ appearances }), 'appearance')).toMatchObject({
      options: values.map((value) => expect.objectContaining({ value })),
    })
  })

  it.each([
    ['reference', 'reference'],
    ['url', 'custom'],
  ])('shows the "%s" field only for the link type "%s"', (name, type) => {
    const condition = find(link(), name)!.admin!.condition!
    const shows = (siblingData: object) => condition({}, siblingData, {} as never)

    expect(shows({ type })).toBe(true)
    expect(shows({ type: 'something else' })).toBe(false)
  })

  it('applies the overrides and keeps the other settings', () => {
    expect(link({ overrides: { name: 'button', admin: { description: 'Help' } } })).toMatchObject({
      name: 'button',
      type: 'group',
      admin: { description: 'Help', hideGutter: true },
    })
  })
})
