import type { GlobalConfig } from 'payload'

import { link } from '@/shared/payload/fields/link'
import { revalidateHeader } from './hooks/revalidate-header'

export const Header: GlobalConfig = {
  slug: 'header',
  // The site header/footer are coded (src/components/site); this global is no longer rendered.
  admin: { hidden: true },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/components/header/row-label#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
