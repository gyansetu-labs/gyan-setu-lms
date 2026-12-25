import { describe, expect, it } from 'vitest'

import { offeredTypes, withoutHiddenTypes } from './hidden-types'

describe('withoutHiddenTypes', () => {
  it('leaves chapter notes and questions out of the list', () => {
    expect(withoutHiddenTypes({} as never)).toEqual({ type: { not_in: ['notes', 'questions'] } })
  })
})

describe('offeredTypes', () => {
  const options = [
    { label: 'Chapter notes', value: 'notes' },
    { label: 'Chapter questions', value: 'questions' },
    { label: 'Syllabus', value: 'syllabus' },
  ]
  const offered = (type?: string) =>
    offeredTypes({ data: { type }, options } as never).map(
      (option) => (option as { value: string }).value,
    )

  it('does not offer the hidden types', () => {
    expect(offered()).toEqual(['syllabus'])
    expect(offered('syllabus')).toEqual(['syllabus'])
  })

  it('keeps the hidden type that a resource already has', () => {
    expect(offered('notes')).toEqual(['notes', 'syllabus'])
  })
})
