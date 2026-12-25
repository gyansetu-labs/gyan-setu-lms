// @vitest-environment node

import { describe, expect, it } from 'vitest'

import { validateIcon } from './validate-icon'

const validate = (value: string | null) => validateIcon(value, {} as never)

describe('validateIcon', () => {
  it.each(['flask', 'square-root-2', '', null])('accepts %j', (value) => {
    expect(validate(value)).toBe(true)
  })

  it('rejects a name that no icon has', () => {
    expect(validate('no-such-icon')).toMatch('No icon has this name')
  })
})
