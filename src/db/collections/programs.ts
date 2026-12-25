import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { revalidateSite, revalidateSiteOnDelete } from '@/db/hooks/revalidate-site'
import { anyone } from '@/server/access/anyone'
import { authenticated } from '@/server/access/authenticated'

/**
 * Classes and exams, such as Class 10. The slug is the first part of the address, like /class-10, so
 * it must not be the path of a page.
 */
export const Programs: CollectionConfig = {
  slug: 'programs',
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Curriculum',
  },
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSiteOnDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    {
      name: 'subjects',
      type: 'relationship',
      relationTo: 'subjects',
      hasMany: true,
      admin: {
        description:
          'Order here is the order students see. A subject can belong to several programs (e.g. Class 11 English).',
      },
    },
  ],
}
