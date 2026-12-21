import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

export const Chapters: CollectionConfig = {
  slug: 'chapters',
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  admin: { useAsTitle: 'title', defaultColumns: ['number', 'title', 'subject', 'updatedAt'], group: 'Curriculum' },
  defaultSort: 'number',
  indexes: [{ fields: ['subject', 'slug'], unique: true }],
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField({ disableUnique: true }),
    { name: 'subject', type: 'relationship', relationTo: 'subjects', required: true, index: true },
    { name: 'number', type: 'number', required: true, min: 1, admin: { description: 'Chapter number from the textbook.' } },
    { name: 'resources', type: 'join', collection: 'resources', on: 'chapter', admin: { defaultColumns: ['title', 'type', '_status'] } },
  ],
}
