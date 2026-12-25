import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { revalidateSite, revalidateSiteOnDelete } from '@/db/hooks/revalidate-site'
import { anyone } from '@/server/access/anyone'
import { authenticated } from '@/server/access/authenticated'

import { validateIcon } from './lib/validate-icon'

/** School subjects, such as Science. The programs that teach a subject link to it. */
export const Subjects: CollectionConfig = {
  slug: 'subjects',
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Curriculum',
  },
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSiteOnDelete] },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description:
          'e.g. "Science and Technology". Add the class in brackets if two subjects share a name, e.g. "English (Class 11)".',
      },
    },
    // Not globally unique: Class 10 English and Class 11 English are different subjects with the same URL slug.
    slugField({ disableUnique: true }),
    {
      name: 'icon',
      type: 'text',
      defaultValue: 'book',
      admin: {
        description: 'A Tabler icon name from tabler.io/icons, e.g. "flask" or "square-root-2".',
      },
      validate: validateIcon,
    },
    { name: 'description', type: 'textarea' },
    // Join fields: manage a subject's resources and courses from its own edit screen.
    {
      name: 'resources',
      type: 'join',
      collection: 'resources',
      on: 'subject',
      admin: { defaultColumns: ['title', 'type', '_status'] },
    },
    {
      name: 'courses',
      type: 'join',
      collection: 'courses',
      on: 'subject',
      admin: { defaultColumns: ['title', '_status'] },
    },
  ],
}
