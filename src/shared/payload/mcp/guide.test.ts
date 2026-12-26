import { describe, expect, it } from 'vitest'

import { resourceTypes } from '@/shared/lib/resource-types'

import { guide, instructions } from './guide'

describe('guide', () => {
  it.each(resourceTypes)('explains the section $title', ({ type, path }) => {
    expect(guide).toContain(`\`${type}\` | /class-10/science/${path} |`)
  })

  it('has an example of content that is valid JSON', () => {
    const [, example] = guide.match(/```json\n(.*)\n```/) ?? []
    expect(JSON.parse(example!).root.children[0].fields).toEqual({
      blockType: 'markdown',
      markdown: '## Unit 1\n\nText, **bold**, lists and tables.',
    })
  })
})

describe('instructions', () => {
  it('leads to the guide and is short enough for every client', () => {
    expect(instructions).toContain('readGuide')
    expect(instructions.length).toBeLessThan(500)
  })
})
