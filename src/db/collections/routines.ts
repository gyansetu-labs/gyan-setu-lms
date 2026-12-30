import { slugField, type CollectionConfig } from 'payload'

import { revalidateSite, revalidateSiteOnDelete } from '@/db/hooks/revalidate-site'
import { seoTab } from '@/db/lib/common'
import { authenticated } from '@/server/access/authenticated'
import { authenticatedOrPublished } from '@/server/access/authenticated-or-published'
import { generateRoutinePreviewPath } from '@/shared/lib/generate-preview-path'

import { generateResourceSlug } from './resources/lib/generate-resource-slug'
import { resourceEditor } from './resources/lib/resource-editor'

/** Standalone exam notices. The editor supports tables, images and PDF timetables. */
export const Routines: CollectionConfig<'routines'> = {
  slug: 'routines',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'publishedAt', '_status'],
    preview: (data) => generateRoutinePreviewPath(data.slug as string),
    livePreview: { url: ({ data }) => generateRoutinePreviewPath(data?.slug) },
  },
  defaultSort: '-publishedAt',
  versions: { drafts: { autosave: { interval: 1000 } }, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSiteOnDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField({ slugify: generateResourceSlug }),
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) =>
            siblingData._status === 'published' && !value ? new Date().toISOString() : value,
        ],
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'summary',
              type: 'textarea',
              admin: { description: 'A short introduction for the routines list.', rows: 2 },
            },
            { name: 'content', type: 'richText', editor: resourceEditor, required: true },
          ],
        },
        seoTab,
      ],
    },
  ],
}
