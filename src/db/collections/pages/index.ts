import type { CollectionConfig } from 'payload'

import { authenticated } from '@/server/access/authenticated'
import { authenticatedOrPublished } from '@/server/access/authenticated-or-published'
import { CallToAction } from '@/components/blocks/call-to-action/config'
import { Content } from '@/components/blocks/content/config'
import { MediaBlock } from '@/components/blocks/media-block/config'
import { hero } from '@/components/heros/config'
import { populatePublishedAt } from '@/db/hooks/populate-published-at'
import { generatePreviewPath } from '@/shared/lib/generate-preview-path'
import { revalidateSite, revalidateSiteOnDelete } from '@/db/hooks/revalidate-site'
import { pathField, seoTab } from '@/db/lib/common'

/** Pages that editors build in the admin from a hero and content blocks, shown at their path. */
export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    path: true,
  },
  admin: {
    defaultColumns: ['title', 'path', 'updatedAt'],
    livePreview: {
      url: ({ data }) => generatePreviewPath(data?.path),
    },
    preview: (data) => generatePreviewPath(data?.path as string),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        seoTab,
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    pathField,
  ],
  hooks: {
    afterChange: [revalidateSite],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateSiteOnDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 1000,
      },
    },
    maxPerDoc: 50,
  },
}
