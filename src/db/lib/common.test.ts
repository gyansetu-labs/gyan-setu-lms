import type { TextField } from 'payload'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { cleanPath, generatePath, pathField, seoTab, validatePath } from './common'

const find = vi.fn()

/** Runs the check the way Payload does. */
const validate = (value: string | undefined, event?: 'onChange' | 'submit') =>
  validatePath(value, { event, req: { payload: { find } } } as unknown as Parameters<
    typeof validatePath
  >[1])

/** The site has one class, class-10, with one subject, science. */
beforeEach(() => {
  find.mockReset()
  find.mockImplementation(async ({ where }) => ({
    docs:
      where.slug.equals === 'class-10'
        ? [{ slug: 'class-10', subjects: [{ slug: 'science' }] }]
        : [],
  }))
})

describe('validatePath', () => {
  it.each([
    'about-us',
    'about',
    'team/history',
    'class-11',
    'class-10/exam-tips',
    'class-10/exam-tips/syllabus',
    'class-10/science/formulas',
    'class-10/science/constructor',
    'other/science',
  ])('allows "%s"', async (path) => {
    expect(await validate(path)).toBe(true)
  })

  it.each([
    'contact',
    'team',
    'admin',
    'admin/pages',
    'api/pages',
    'preview',
    'preview/exit',
    'routines',
    'routines/see-2083',
    'study-materials',
    'study-materials/class-10',
    'class-10',
    'class-10/science',
    'class-10/science/syllabus',
    'class-10/science/past-papers/see-2081',
    'class-10/science/courses/motion',
  ])('rejects "%s", which is a built-in page', async (path) => {
    expect(await validate(path)).toMatch('already has a page')
  })

  it.each([undefined, ''])('asks for a path when it is %j', async (path) => {
    expect(await validate(path)).toMatch('Enter the path')
  })

  it('does not search the database while the editor is typing', async () => {
    expect(await validate('class-10', 'onChange')).toBe(true)
    expect(find).not.toHaveBeenCalled()
  })
})

/** Makes a path the way Payload does. */
const generate = (valueToSlugify: unknown, title?: string) =>
  generatePath({ data: { title }, valueToSlugify } as Parameters<typeof generatePath>[0])

/** Cleans a path the way Payload does before it checks the page. */
const clean = (value: unknown) => cleanPath({ value } as Parameters<typeof cleanPath>[0])

describe('generatePath', () => {
  it('makes one part from the title, even when it has a slash', () => {
    expect(generate('Exam tips', 'Exam tips')).toBe('exam-tips')
    expect(generate('Pass/Fail rules', 'Pass/Fail rules')).toBe('pass-fail-rules')
  })

  it('keeps the slashes of a path the editor typed', () => {
    expect(generate('Class 10/Exam tips', 'Exam tips')).toBe('class-10/exam-tips')
  })

  it.each([undefined, null, '', 'नेपाली'])('makes no path from %j', (value) => {
    expect(generate(value)).toBeUndefined()
  })
})

describe('cleanPath', () => {
  it.each([
    ['/Class 10/Exam Tips/', 'class-10/exam-tips'],
    ['about-us', 'about-us'],
    ['', null],
    ['/', null],
    [null, null],
    [undefined, undefined],
  ])('turns %j into %j', (value, expected) => {
    expect(clean(value)).toBe(expected)
  })
})

describe('pathField', () => {
  it('is a required, unique field that is cleaned and checked', () => {
    const field = pathField.fields.find((field): field is TextField => field.type === 'text')

    expect(field).toMatchObject({
      name: 'path',
      label: 'Path',
      required: true,
      unique: true,
      hooks: { beforeValidate: [cleanPath] },
      validate: validatePath,
    })
  })
})

describe('seoTab', () => {
  it('saves the title, image and description in meta', () => {
    const names = seoTab.fields.flatMap((field) =>
      'name' in field && field.type !== 'ui' ? field.name : [],
    )

    expect(seoTab).toMatchObject({ name: 'meta', label: 'SEO' })
    expect(names).toEqual(['title', 'image', 'description'])
  })
})
