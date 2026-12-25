import type { ArrayField, TextField } from 'payload'
import { describe, expect, it } from 'vitest'

import { Courses } from './courses'

const lessons = Courses.fields.find(
  (field): field is ArrayField => field.type === 'array' && field.name === 'lessons',
)!
const lessonField = (name: string) =>
  lessons.fields.find((field) => 'name' in field && field.name === name) as TextField

describe('Courses lessons', () => {
  it('needs a different slug for each lesson', () => {
    const validate = (value: unknown) => lessons.validate!(value as never, {} as never)

    expect(validate(null)).toBe(true)
    expect(validate([{ slug: 'force' }, { slug: 'motion' }])).toBe(true)
    expect(validate([{ slug: 'force' }, { slug: 'force' }])).toBe('Two lessons have the same slug.')
  })

  it('makes the slug from the title only when it is empty', () => {
    const run = (value: string, title: string) =>
      lessonField('slug').hooks!.beforeValidate![0]!({ value, siblingData: { title } } as never)

    expect(run('', 'Force and Motion')).toBe('force-and-motion')
    expect(run('my-slug', 'Force and Motion')).toBe('my-slug')
  })

  it('saves the video id from a YouTube link', () => {
    const { hooks, validate } = lessonField('youtubeId')

    expect(hooks!.beforeValidate![0]!({ value: 'https://youtu.be/dQw4w9WgXcQ' } as never)).toBe(
      'dQw4w9WgXcQ',
    )
    expect(validate!('dQw4w9WgXcQ' as never, {} as never)).toBe(true)
    expect(validate!('not a video' as never, {} as never)).toMatch('Not a valid YouTube link')
  })
})
