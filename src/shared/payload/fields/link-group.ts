// TODO: Look into this file.

import type { ArrayField, Field } from 'payload'

import type { LinkAppearances } from './link'

import deepMerge from '@/shared/lib/deep-merge'
import { link } from './link'

type LinkGroupType = (options?: {
  appearances?: LinkAppearances[] | false
  overrides?: Partial<ArrayField>
}) => Field

/**
 * Makes the admin field for a list of links. Each one is a `link` field.
 *
 * @param options - `appearances` works the same as in `link`. `overrides` changes any other setting
 * of the list, such as `maxRows`.
 * @returns The field for a Payload collection, global or block.
 *
 * @example
 * fields: [linkGroup({ overrides: { maxRows: 2 } })]
 */
export const linkGroup: LinkGroupType = ({ appearances, overrides = {} } = {}) => {
  const generatedLinkGroup: Field = {
    name: 'links',
    type: 'array',
    fields: [
      link({
        appearances,
      }),
    ],
    admin: {
      initCollapsed: true,
    },
  }

  return deepMerge(generatedLinkGroup, overrides)
}
