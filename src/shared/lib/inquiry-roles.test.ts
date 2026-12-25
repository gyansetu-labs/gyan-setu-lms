import { describe, expect, it } from 'vitest'

import { inquiryRoles } from './inquiry-roles'

describe('inquiryRoles', () => {
  it('has every choice of the contact form, in order', () => {
    expect(inquiryRoles.map(({ label }) => label)).toEqual([
      'Student',
      'Parent',
      'School',
      'Teacher',
      'Other',
    ])
  })
})
