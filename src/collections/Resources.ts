import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import { slug } from 'github-slugger'
import { BlocksFeature, EXPERIMENTAL_TableFeature, FixedToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { Markdown } from '../blocks/Markdown/config'

// Hidden in the admin and on the website for now. The content is kept in the database.
const CHAPTER_TYPES = ['notes', 'questions']

// Study material needs headings, lists, quotes and tables (the site-wide default editor has none of these).
export const resourceEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [...defaultFeatures, FixedToolbarFeature(), EXPERIMENTAL_TableFeature(), BlocksFeature({ blocks: [Markdown] })],
})

// Every piece of reading material is one Resource. Adding a new kind later = a new option here, not a new table.
export const Resources: CollectionConfig = {
  slug: 'resources',
  access: { create: authenticated, delete: authenticated, read: authenticatedOrPublished, update: authenticated },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'subject', '_status'],
    group: 'Content',
    baseFilter: () => ({ type: { not_in: CHAPTER_TYPES } }),
  },
  versions: { drafts: true }, // draft → reviewed → published
  // The slug is the last part of the address, for example /class-10/science/past-papers/see-2081.
  indexes: [{ fields: ['subject', 'type', 'slug'], unique: true }],
  fields: [
    { name: 'title', type: 'text', required: true },
    // Payload's own slugify drops Nepali letters, this one keeps them.
    slugField({ disableUnique: true, slugify: ({ valueToSlugify }) => slug(String(valueToSlugify ?? '').trim()) }),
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
      filterOptions: ({ data, options }) =>
        options.filter((o) => typeof o === 'string' || !CHAPTER_TYPES.includes(o.value) || o.value === data?.type),
    },
    { name: 'subject', type: 'relationship', relationTo: 'subjects', required: true, index: true },
    {
      name: 'chapter',
      type: 'relationship',
      relationTo: 'chapters',
      index: true,
      admin: { condition: (data) => CHAPTER_TYPES.includes(data?.type) },
      filterOptions: ({ data }) => (data?.subject ? { subject: { equals: data.subject } } : true),
      validate: (value: unknown, { data }: { data: { type?: string } }) =>
        CHAPTER_TYPES.includes(data?.type ?? '') && !value ? 'Pick the chapter this belongs to.' : true,
    },
    {
      name: 'year',
      type: 'number',
      min: 2000,
      max: 2200,
      admin: { condition: (data) => data?.type === 'past_paper', description: 'Exam year in BS, e.g. 2081.' },
      validate: (value: unknown, { data }: { data: { type?: string } }) =>
        data?.type === 'past_paper' && !value ? 'Past papers need a year.' : true,
    },
    { name: 'content', type: 'richText', editor: resourceEditor },
    { name: 'file', type: 'upload', relationTo: 'media', admin: { description: 'Optional PDF, shown on the page with a download button. Write the main content above so it is readable on phones and searchable.' } },
  ],
}
