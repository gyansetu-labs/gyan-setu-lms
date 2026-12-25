import { describe, expect, it } from 'vitest'

import { extractYouTubeId, isYouTubeId } from './youtube'

const id = 'jNQXAC9IVRw'

describe('extractYouTubeId', () => {
  it.each([
    `https://www.youtube.com/watch?v=${id}`,
    `https://m.youtube.com/watch?v=${id}`,
    `https://www.youtube.com/watch?list=PL1&v=${id}&t=10`,
    `https://youtu.be/${id}`,
    `https://youtu.be/${id}?si=abc`,
    `https://www.youtube.com/embed/${id}`,
    `https://www.youtube-nocookie.com/embed/${id}`,
    `https://youtube.com/shorts/${id}`,
    `https://www.youtube.com/live/${id}?feature=share`,
    `youtu.be/${id}`,
    `  https://youtu.be/${id}  `,
  ])('gets the ID from %s', (link) => {
    expect(extractYouTubeId(link)).toBe(id)
  })

  it.each([id, ` ${id} `, 'a-b_c-d_e-f'])('accepts the ID "%s" on its own', (input) => {
    expect(extractYouTubeId(input)).toBe(input.trim())
  })

  it.each([
    'not a video',
    'https://www.youtube.com/@GyansetuLabs',
    'https://www.youtube.com/watch?v=short',
    '',
  ])('returns "%s" as it is when there is no ID', (input) => {
    expect(extractYouTubeId(input)).toBe(input)
  })

  it('removes outer spaces when there is no ID', () => {
    expect(extractYouTubeId('  not a video  ')).toBe('not a video')
  })

  it.each([undefined, null, 123])('returns %s unchanged because it is not text', (input) => {
    expect(extractYouTubeId(input)).toBe(input)
  })
})

describe('isYouTubeId', () => {
  it.each(['jNQXAC9IVRw', 'a-b_c-d_e-f', '-__________', '12345678901'])('accepts "%s"', (id) => {
    expect(isYouTubeId(id)).toBe(true)
  })

  it.each([
    ['empty text', ''],
    ['10 characters', 'jNQXAC9IVR'],
    ['12 characters', 'jNQXAC9IVRww'],
    ['a space', 'jNQXAC9 VRw'],
    ['outer spaces', ' jNQXAC9IVRw '],
    ['a new line at the end', 'jNQXAC9IVRw\n'],
    ['a symbol', 'jNQXAC9IVR!'],
    ['a Nepali letter', 'jNQXAC9IVRक'],
    ['a full link', 'https://youtu.be/jNQXAC9IVRw'],
  ])('rejects %s', (_name, value) => {
    expect(isYouTubeId(value)).toBe(false)
  })

  it.each([undefined, null, 12345678901, ['jNQXAC9IVRw']])(
    'rejects %j because it is not text',
    (value) => {
      expect(isYouTubeId(value)).toBe(false)
    },
  )
})
