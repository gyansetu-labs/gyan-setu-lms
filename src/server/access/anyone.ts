import type { Access } from 'payload'

/**
 * Access rule that lets everyone in, visitors included.
 *
 * @returns Always `true`.
 *
 * @example
 * access: { read: anyone }
 */
export const anyone: Access = () => true
