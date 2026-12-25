import { describe, expect, it } from 'vitest'

import { getAvailableTypes, getResourceType, resourceTypes } from './resource-types'
import { isSlug } from './slug'

describe('resourceTypes', () => {
  it('has a different valid address for each type', () => {
    const paths = resourceTypes.map(({ path }) => path)

    expect(paths.every(isSlug)).toBe(true)
    expect(new Set(paths).size).toBe(paths.length)
  })

  it('leaves out chapter notes and questions, which are hidden for now', () => {
    const types = resourceTypes.map(({ type }) => type)
    expect(types).not.toContain('notes')
    expect(types).not.toContain('questions')
  })
})

describe('getResourceType', () => {
  it.each([
    ['syllabus', 'syllabus'],
    ['past-papers', 'past_paper'],
    ['specification-grid', 'spec_grid'],
    ['textbook', 'textbook'],
  ])('opens /%s for the CMS type "%s"', (path, type) => {
    expect(getResourceType(path)?.type).toBe(type)
  })

  it.each(['', 'notes', 'constructor', 'toString'])('finds nothing for "%s"', (path) => {
    expect(getResourceType(path)).toBeUndefined()
  })
})

describe('getAvailableTypes', () => {
  const science = { id: 4 }
  const maths = { id: 5 }
  const resources = [
    { type: 'textbook', subject: 4 },
    { type: 'syllabus', subject: 4 },
    { type: 'textbook', subject: 4 },
    { type: 'past_paper', subject: 5 },
    { type: 'notes', subject: 6 },
  ] satisfies Parameters<typeof getAvailableTypes>[0]
  const getPaths = (subjects: { id: number }[]) =>
    getAvailableTypes(resources, subjects).map(({ path }) => path)

  it('gets each type of the subject once, in the order of the menus', () => {
    expect(getPaths([science])).toEqual(['syllabus', 'textbook'])
  })

  it('gets a type when only one of the subjects has it', () => {
    expect(getPaths([science, maths])).toEqual(['syllabus', 'past-papers', 'textbook'])
  })

  it('gets nothing without subjects, without resources or with only hidden types', () => {
    expect(getPaths([])).toEqual([])
    expect(getPaths([{ id: 6 }])).toEqual([])
    expect(getAvailableTypes([], [science])).toEqual([])
  })
})
