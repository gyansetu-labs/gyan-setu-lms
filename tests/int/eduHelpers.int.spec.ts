import { describe, expect, it } from 'vitest'

import { extractYouTubeId, groupLessons, isSlug, toSlug } from '@/utilities/eduHelpers'

describe('eduHelpers', () => {
  it('extracts YouTube IDs from IDs and common URLs', () => {
    const id = 'jNQXAC9IVRw'
    for (const input of [
      id,
      ` ${id} `,
      `https://www.youtube.com/watch?v=${id}`,
      `https://www.youtube.com/watch?list=PL1&v=${id}&t=10`,
      `https://youtu.be/${id}?si=abc`,
      `https://www.youtube.com/embed/${id}`,
      `https://youtube.com/shorts/${id}`,
    ])
      expect(extractYouTubeId(input)).toBe(id)
    expect(extractYouTubeId('not a video')).toBe('not a video')
  })

  it('makes valid slugs', () => {
    expect(toSlug('  Force & Motion!! ')).toBe('force-motion')
    expect(isSlug('force-motion')).toBe(true)
    expect(isSlug('Force')).toBe(false)
    expect(isSlug('a--b')).toBe(false)
  })

  it('groups lessons by chapter in first-seen order, unassigned last', () => {
    const a = { id: 1, title: 'Force' }
    const b = { id: 2, title: 'Pressure' }
    const groups = groupLessons([
      { slug: '1', chapter: a },
      { slug: '2', chapter: null },
      { slug: '3', chapter: b },
      { slug: '4', chapter: a },
    ])
    expect(groups.map((g) => [g.title, g.lessons.map((l) => l.slug)])).toEqual([
      ['Force', ['1', '4']],
      ['Pressure', ['3']],
      ['More lessons', ['2']],
    ])
  })
})
