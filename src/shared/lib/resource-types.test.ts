import { describe, expect, it } from 'vitest'

import { getResourceType, resourceTypes } from './resource-types'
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
    ['model-questions', 'model_questions'],
    ['textbook', 'textbook'],
  ])('opens /%s for the CMS type "%s"', (path, type) => {
    expect(getResourceType(path)?.type).toBe(type)
  })

  it.each(['', 'notes', 'constructor', 'toString'])('finds nothing for "%s"', (path) => {
    expect(getResourceType(path)).toBeUndefined()
  })
})
