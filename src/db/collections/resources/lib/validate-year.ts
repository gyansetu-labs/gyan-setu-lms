import type { NumberFieldSingleValidation } from 'payload'

/** The exam years in BS that can be saved. */
export const yearRange = { min: 2000, max: 2200 }

/**
 * Checks the exam year of a resource. Only past papers need one.
 *
 * @param value - The year in BS, such as 2081.
 * @param options - What Payload passes. Only `data`, the resource, is used.
 * @returns `true` when the year can be saved, or the message to show to the editor.
 */
export const validateYear: NumberFieldSingleValidation = (value, { data }) => {
  if (!value) {
    const { type } = data as { type?: string }
    return type === 'past_paper' ? 'Past papers need a year.' : true
  }
  return value >= yearRange.min && value <= yearRange.max
    ? true
    : `Enter a year in BS between ${yearRange.min} and ${yearRange.max}.`
}
