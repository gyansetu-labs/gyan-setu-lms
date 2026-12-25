import { describe, expect, it } from 'vitest'

import type { Subject } from '@/payload-types'

import { getSubjectCrumbs, getSubjectPath, getSubjects } from './subject'

const program = { slug: 'class-10', title: 'Class 10' }
const science = { id: 4, slug: 'science', title: 'Science' } as Subject

describe('getSubjects', () => {
  it('leaves out subjects that are only an id', () => {
    expect(getSubjects({ subjects: [7, science] })).toEqual([science])
  })

  it.each([undefined, null, []])('is empty when the subjects are %j', (subjects) => {
    expect(getSubjects({ subjects })).toEqual([])
  })
})

describe('getSubjectPath', () => {
  it('puts the subject below the program', () => {
    expect(getSubjectPath(program, science)).toBe('/class-10/science')
  })
})

describe('getSubjectCrumbs', () => {
  it('links to the program and then to the subject', () => {
    expect(getSubjectCrumbs(program, science)).toEqual([
      { label: 'Class 10', href: '/class-10' },
      { label: 'Science', href: '/class-10/science' },
    ])
  })
})
