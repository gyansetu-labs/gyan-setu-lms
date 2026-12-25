import { describe, expect, it } from 'vitest'

import { resourceTypes } from './resource-types'
import { isSlug } from './slug'

describe('resourceTypes', () => {
  it.each([
    ['syllabus', 'syllabus'],
    ['past-papers', 'past_paper'],
    ['specification-grid', 'spec_grid'],
    ['model-questions', 'model_questions'],
    ['textbook', 'textbook'],
  ])('opens /%s for the CMS type "%s"', (address, type) => {
    expect(resourceTypes[address]?.type).toBe(type)
  })

  it('uses addresses that are valid slugs and gives each one a label', () => {
    for (const [address, resourceType] of Object.entries(resourceTypes)) {
      expect(isSlug(address)).toBe(true)
      expect(resourceType?.label).toBeTruthy()
    }
  })

  it('leaves out chapter notes and questions, which are hidden for now', () => {
    const types = Object.values(resourceTypes).map((resourceType) => resourceType?.type)
    expect(types).not.toContain('notes')
    expect(types).not.toContain('questions')
  })

  it('has nothing for an unknown address', () => {
    expect(resourceTypes.notes).toBeUndefined()
  })
})
