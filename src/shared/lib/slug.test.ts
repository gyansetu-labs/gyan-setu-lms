import { describe, expect, it } from 'vitest'

import { isSlug, toPath, toSlug } from './slug'

describe('toSlug', () => {
  it.each([
    ['Force', 'force'],
    ['Force and Motion', 'force-and-motion'],
    ['SEE 2081', 'see-2081'],
    ['force-motion', 'force-motion'],
  ])('turns "%s" into "%s"', (title, slug) => {
    expect(toSlug(title)).toBe(slug)
  })

  it.each([
    ['  Force  ', 'force'],
    ['Force   Motion', 'force-motion'],
    ['Force & Motion!!', 'force-motion'],
    ['Force -- Motion', 'force-motion'],
    ['--Force--', 'force'],
    ['Force\n\tMotion', 'force-motion'],
  ])('uses single dashes, only between words, for %j', (title, slug) => {
    expect(toSlug(title)).toBe(slug)
  })

  it.each(['/', '?', '#', '&', '%', '=', '+', ':', '.', '_', '~', '\\', '"', '<', '@'])(
    'replaces %s with a dash',
    (symbol) => {
      expect(toSlug(`a${symbol}b`)).toBe('a-b')
    },
  )

  it.each([
    ['SEE 2081 नमुना', 'see-2081'],
    ['नेपाली Grammar', 'grammar'],
    ['Force 🚀 Motion', 'force-motion'],
  ])('leaves out Nepali letters and emoji from "%s"', (title, slug) => {
    expect(toSlug(title)).toBe(slug)
  })

  it.each(['', '   ', '!!!', 'नेपाली', '२०८१'])(
    'returns an empty string for "%s", which has no English letters or numbers',
    (title) => {
      expect(toSlug(title)).toBe('')
    },
  )

  it('does not change a slug it already made', () => {
    const slug = toSlug('  Force & Motion: Part 2 ')
    expect(slug).toBe('force-motion-part-2')
    expect(toSlug(slug)).toBe(slug)
  })
})

describe('isSlug', () => {
  it.each(['force', 'force-motion', 'see-2081', '2081', 'a', 'a-b-c-1'])('accepts "%s"', (slug) => {
    expect(isSlug(slug)).toBe(true)
  })

  it.each([
    ['empty text', ''],
    ['capital letters', 'Force'],
    ['a space', 'force motion'],
    ['outer spaces', ' force '],
    ['a new line at the end', 'force\n'],
    ['two dashes in a row', 'force--motion'],
    ['a dash at the start', '-force'],
    ['a dash at the end', 'force-'],
    ['only a dash', '-'],
    ['an underscore', 'force_motion'],
    ['a slash', 'force/motion'],
    ['a symbol', 'force&motion'],
    ['Nepali letters', 'नेपाली'],
  ])('rejects %s', (_name, value) => {
    expect(isSlug(value)).toBe(false)
  })

  it.each([undefined, null, 2081, ['force']])('rejects %j because it is not text', (value) => {
    expect(isSlug(value)).toBe(false)
  })

  it.each(['  Force & Motion!! ', 'SEE 2081 नमुना'])(
    'accepts what toSlug makes from "%s"',
    (title) => {
      expect(isSlug(toSlug(title))).toBe(true)
    },
  )
})

describe('toPath', () => {
  it.each([
    ['about-us', 'about-us'],
    ['About us', 'about-us'],
    ['class-10/exam-tips', 'class-10/exam-tips'],
    ['/Class 10/Exam Tips/', 'class-10/exam-tips'],
    ['a//b', 'a/b'],
    ['a / b', 'a/b'],
    ['a/नेपाली/b', 'a/b'],
    ['../admin', 'admin'],
    ['//example.com', 'example-com'],
  ])('turns "%s" into "%s"', (text, path) => {
    expect(toPath(text)).toBe(path)
    expect(toPath(path)).toBe(path)
  })

  it.each(['', '/', ' / ', 'नेपाली'])('returns an empty string for "%s"', (text) => {
    expect(toPath(text)).toBe('')
  })
})
