import { describe, expect, it } from 'vitest'

import deepMerge, { isObject } from './deep-merge'

describe('isObject', () => {
  it('is true for objects', () => {
    expect(isObject({})).toBe(true)
    expect(isObject({ name: 'link' })).toBe(true)
  })

  it.each([
    ['an array', []],
    ['text', 'link'],
    ['a number', 1],
    ['a function', () => {}],
    ['undefined', undefined],
  ])('is false for %s', (_name, value) => {
    expect(isObject(value)).toBe(false)
  })
})

describe('deepMerge', () => {
  it('keeps the values from both objects', () => {
    expect(deepMerge({ name: 'link' }, { type: 'group' })).toEqual({ name: 'link', type: 'group' })
  })

  it('uses the source value when both have the same key', () => {
    expect(deepMerge({ name: 'link' }, { name: 'button' })).toEqual({ name: 'button' })
  })

  it('combines nested objects at every level', () => {
    const target = { admin: { hidden: true, style: { color: 'blue', width: '100%' } } }
    const source = { admin: { style: { width: '50%' } } }

    expect(deepMerge(target, source)).toEqual({
      admin: { hidden: true, style: { color: 'blue', width: '50%' } },
    })
  })

  it('adds a nested object the target does not have', () => {
    expect(deepMerge({ name: 'link' }, { admin: { hidden: true } })).toEqual({
      name: 'link',
      admin: { hidden: true },
    })
  })

  it('replaces arrays instead of joining them', () => {
    expect(deepMerge({ options: ['a', 'b'] }, { options: ['c'] })).toEqual({ options: ['c'] })
  })

  it.each([false, 0, '', undefined])('lets %j replace a value', (value) => {
    expect(deepMerge({ required: true }, { required: value })).toStrictEqual({ required: value })
  })

  it('keeps functions', () => {
    const validate = () => true
    expect(deepMerge({ name: 'link' }, { validate })).toEqual({ name: 'link', validate })
  })

  it.each([undefined, {}])('returns an equal object when the source is %j', (source) => {
    expect(deepMerge({ name: 'link' }, source)).toEqual({ name: 'link' })
  })

  it('does not change either object', () => {
    const target = { admin: { hidden: true } }
    const source = { admin: { width: '50%' } }

    deepMerge(target, source)

    expect(target).toEqual({ admin: { hidden: true } })
    expect(source).toEqual({ admin: { width: '50%' } })
  })
})
