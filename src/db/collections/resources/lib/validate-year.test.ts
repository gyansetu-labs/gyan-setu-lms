import { describe, expect, it } from 'vitest'

import { validateYear } from './validate-year'

/** Checks the year the way Payload does. */
const validate = (year: number | null | undefined, type: string) =>
  validateYear(year, { data: { type } } as never)

describe('validateYear', () => {
  it.each([undefined, null])('asks for the year of a past paper when it is %j', (year) => {
    expect(validate(year, 'past_paper')).toBe('Past papers need a year.')
    expect(validate(year, 'syllabus')).toBe(true)
  })

  it.each([2000, 2081, 2200])('accepts %d', (year) => {
    expect(validate(year, 'past_paper')).toBe(true)
  })

  it.each([81, 1999, 2201])('rejects %d, which is not an exam year in BS', (year) => {
    expect(validate(year, 'past_paper')).toMatch('between 2000 and 2200')
  })
})
