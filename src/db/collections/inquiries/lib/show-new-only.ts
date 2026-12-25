import type { BaseFilter } from 'payload'

/**
 * Filters the admin list, so it opens on new inquiries. "Show all" in the list description adds
 * `?show=all`, which turns the filter off. A filter that the user picks turns it off too.
 *
 * @param args - What Payload passes. Only the request, with the address of the list, is used.
 * @returns The filter, or `null` to show every inquiry.
 */
export const showNewOnly: BaseFilter = ({ req }) =>
  req.query.show === 'all' || req.query.where ? null : { status: { equals: 'new' } }
