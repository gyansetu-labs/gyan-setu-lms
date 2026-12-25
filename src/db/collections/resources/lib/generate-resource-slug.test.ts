import { describe, expect, it } from 'vitest'

import { generateResourceSlug } from './generate-resource-slug'

describe('generateResourceSlug', () => {
  it.each([
    [' SEE 2081 ', 'see-2081'],
    ['नेपाली नमुना', 'नेपाली-नमुना'],
    [undefined, ''],
    [null, ''],
  ])('turns %j into "%s"', (valueToSlugify, slug) => {
    expect(generateResourceSlug({ valueToSlugify } as never)).toBe(slug)
  })
})
