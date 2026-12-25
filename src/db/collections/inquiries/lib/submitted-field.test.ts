import { describe, expect, it } from 'vitest'

import { submittedField } from './submitted-field'

describe('submittedField', () => {
  it('cannot be edited in the admin or through the API', () => {
    expect(submittedField.admin.readOnly).toBe(true)
    expect(submittedField.access.update()).toBe(false)
  })
})
