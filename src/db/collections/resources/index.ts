import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { revalidateSite, revalidateSiteOnDelete } from '@/db/hooks/revalidate-site'
import { authenticated } from '@/server/access/authenticated'
import { authenticatedOrPublished } from '@/server/access/authenticated-or-published'

import { generateResourceSlug } from './lib/generate-resource-slug'
import { offeredTypes, withoutHiddenTypes } from './lib/hidden-types'
import { resourceEditor } from './lib/resource-editor'
import { validateYear, yearRange } from './lib/validate-year'

/** Every piece of study material. A new kind is a new option of `type`, not a new collection. */
export const Resources: CollectionConfig = {
  slug: 'resources',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'subject', '_status'],
    group: 'Content',
    baseFilter: withoutHiddenTypes,
  },
  versions: { drafts: true }, // draft → reviewed → published
  // The slug is the last part of the address, for example /class-10/science/past-papers/see-2081.
  indexes: [{ fields: ['subject', 'type', 'slug'], unique: true }],
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSiteOnDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField({ disableUnique: true, slugify: generateResourceSlug }),
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Chapter notes', value: 'notes' },
        { label: 'Chapter questions', value: 'questions' },
        { label: 'Syllabus', value: 'syllabus' },
        { label: 'Specification grid', value: 'spec_grid' },
        { label: 'Past paper', value: 'past_paper' },
        { label: 'Textbook', value: 'textbook' },
        { label: 'Model questions', value: 'model_questions' },
      ],
      filterOptions: offeredTypes,
    },
    { name: 'subject', type: 'relationship', relationTo: 'subjects', required: true, index: true },
    {
      name: 'year',
      type: 'number',
      ...yearRange,
      admin: {
        condition: (data) => data?.type === 'past_paper',
        description: 'Exam year in BS, e.g. 2081.',
      },
      validate: validateYear,
    },
    { name: 'content', type: 'richText', editor: resourceEditor },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Optional PDF, shown on the page with a download button. Write the main content above so it is readable on phones and searchable.',
      },
    },
  ],
}
