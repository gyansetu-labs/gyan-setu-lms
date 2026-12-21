import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

// A program is the first URL segment: "class-10", later "class-11-science", "class-11-management", "ioe-entrance".
// Program slugs share the root URL namespace with Pages, so don't reuse a page slug.
export const Programs: CollectionConfig = {
  slug: 'programs',
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'updatedAt'], group: 'Curriculum' },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    {
      name: 'subjects',
      type: 'relationship',
      relationTo: 'subjects',
      hasMany: true,
      admin: { description: 'Order here is the order students see. A subject can belong to several programs (e.g. Class 11 English).' },
    },
  ],
}
