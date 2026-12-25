import { describe, expect, it } from 'vitest'
import { z } from 'zod'

import { inquirySchema } from './inquiry-schema'

const valid = { role: 'parent', name: 'Sita Sharma', contact: '9800000000', message: 'Hello' }

function errorsFor(input: unknown) {
  const { error } = inquirySchema.safeParse(input)
  return error ? z.flattenError(error).fieldErrors : {}
}

describe('contact form rules', () => {
  it('names every missing field', () => {
    expect(errorsFor({ name: '', contact: '', message: ' ' })).toEqual({
      role: ['Choose who you are.'],
      name: ['Enter your name.'],
      contact: ['Enter a phone number or email so we can reply.'],
      message: ['Write your message.'],
    })
  })

  it.each(['9800000000', '+977 980-0000000', 'sita@example.com', '  sita@example.com  '])(
    'accepts %s',
    (contact) => {
      expect(errorsFor({ ...valid, contact })).toEqual({})
    },
  )

  it.each(['abc', '123', 'sita@', 'sita@example'])('rejects %s', (contact) => {
    expect(errorsFor({ ...valid, contact })).toEqual({
      contact: ['Enter a valid phone number or email.'],
    })
  })

  it.each(['student', 'parent', 'school', 'teacher', 'other'])('accepts the role %s', (role) => {
    expect(errorsFor({ ...valid, role })).toEqual({})
  })

  it('trims text and rejects overlong and unknown values', () => {
    expect(inquirySchema.parse({ ...valid, name: '  सीता शर्मा ' }).name).toBe('सीता शर्मा')
    expect(
      Object.keys(errorsFor({ ...valid, role: 'stranger', message: 'x'.repeat(2001) })).sort(),
    ).toEqual(['message', 'role'])
  })
})
