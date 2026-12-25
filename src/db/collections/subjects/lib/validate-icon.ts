import type { TextFieldSingleValidation } from 'payload'

import { findIcon } from '@/shared/lib/find-icon'

/**
 * Checks that the icon of a subject exists. It may be empty.
 *
 * @param value - The name of a Tabler icon, such as `flask`.
 * @returns `true` when the name can be saved, or the message to show to the editor.
 */
export const validateIcon: TextFieldSingleValidation = (value) =>
  !value || findIcon(value) ? true : 'No icon has this name. Copy the name from tabler.io/icons.'
