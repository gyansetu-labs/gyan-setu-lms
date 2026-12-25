import type { BaseFilter, SelectField } from 'payload'

/** Chapter notes and questions are hidden in the admin and on the site. Their content is kept. */
const hiddenTypes = ['notes', 'questions']

/**
 * Leaves resources of a hidden type out of the admin list.
 *
 * @returns The filter for the list.
 */
export const withoutHiddenTypes: BaseFilter = () => ({ type: { not_in: hiddenTypes } })

/**
 * Leaves the hidden types out of the choices for a resource. A resource that already has a hidden
 * type keeps it as a choice, so it can still be saved.
 *
 * @param args - What Payload passes: the resource and every type.
 * @returns The types to choose from.
 */
export const offeredTypes: NonNullable<SelectField['filterOptions']> = ({ data, options }) =>
  options.filter((option) => {
    const type = typeof option === 'string' ? option : option.value
    return !hiddenTypes.includes(type) || type === data?.type
  })
