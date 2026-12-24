import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { findIcon } from '../utilities/findIcon'

export const Subjects: CollectionConfig = {
  slug: 'subjects',
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'updatedAt'], group: 'Curriculum' },
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'e.g. "Science and Technology". Add the class in brackets if two subjects share a name, e.g. "English (Class 11)".' } },
    // Not globally unique: Class 10 English and Class 11 English are different subjects with the same URL slug.
    slugField({ disableUnique: true }),
    {
      name: 'icon',
      type: 'text',
      defaultValue: 'book',
      admin: { description: 'A Tabler icon name from tabler.io/icons, e.g. "flask" or "square-root-2".' },
      validate: (value: string | null | undefined) =>
        !value || Boolean(findIcon(value)) || 'No icon has this name. Copy the name from tabler.io/icons.',
    },
    { name: 'description', type: 'textarea' },
    // Join fields: manage a subject's chapters, resources and courses from its own edit screen.
    { name: 'chapters', type: 'join', collection: 'chapters', on: 'subject', defaultSort: 'number', admin: { defaultColumns: ['number', 'title'] } },
    { name: 'resources', type: 'join', collection: 'resources', on: 'subject', admin: { defaultColumns: ['title', 'type', 'chapter', '_status'] } },
    { name: 'courses', type: 'join', collection: 'courses', on: 'subject', admin: { defaultColumns: ['title', '_status'] } },
  ],
}
