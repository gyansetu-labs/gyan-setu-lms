import { describe, expect, it } from 'vitest'

import { cn } from './ui'

describe('cn', () => {
  it('joins class names and leaves out empty ones', () => {
    expect(cn('flex', false, null, undefined, '', { 'gap-2': true, hidden: false })).toBe(
      'flex gap-2',
    )
  })

  it('lets a later Tailwind class replace an earlier one of the same kind', () => {
    expect(cn('px-2 text-ink', 'px-4')).toBe('text-ink px-4')
  })
})
