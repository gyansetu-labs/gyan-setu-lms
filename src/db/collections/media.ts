import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { revalidateSite, revalidateSiteOnDelete } from '@/db/hooks/revalidate-site'
import { anyone } from '@/server/access/anyone'
import { authenticated } from '@/server/access/authenticated'

/** Images, PDFs and videos, with an image size for each place that shows them. */
export const Media: CollectionConfig = {
  slug: 'media',
  folders: true,
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSiteOnDelete] },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
    // For licensed images, such as from Wikimedia Commons. Shown under the image in study material.
    {
      name: 'credit',
      type: 'text',
      admin: {
        description: 'Author and licence, e.g. "Jane Doe, CC BY-SA 4.0, Wikimedia Commons".',
      },
    },
    {
      name: 'sourceUrl',
      type: 'text',
      index: true,
      admin: { readOnly: true, description: 'Where an imported image came from.' },
    },
  ],
  upload: {
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
  },
}
