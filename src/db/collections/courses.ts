// TODO: Look into this file.

import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { revalidateSite, revalidateSiteOnDelete } from '@/db/hooks/revalidate-site'
import { authenticated } from '@/server/access/authenticated'
import { authenticatedOrPublished } from '@/server/access/authenticated-or-published'
import { extractYouTubeId, isYouTubeId } from '@/shared/lib/youtube'
import { isSlug, toSlug } from '@/shared/lib/slug'

/** Video courses of a subject. Each lesson is a YouTube video with its own page. */
export const Courses: CollectionConfig = {
  slug: 'courses',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'subject', '_status', 'updatedAt'],
    group: 'Content',
  },
  versions: { drafts: true },
  indexes: [{ fields: ['subject', 'slug'], unique: true }],
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSiteOnDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField({ disableUnique: true }),
    { name: 'subject', type: 'relationship', relationTo: 'subjects', required: true, index: true },
    { name: 'description', type: 'textarea' },
    {
      name: 'lessons',
      type: 'array',
      admin: { description: 'Drag to reorder.' },
      validate: (value: unknown) => {
        const slugs = ((value as { slug?: string }[] | null) ?? []).map((l) => l.slug)
        return new Set(slugs).size === slugs.length ? true : 'Two lessons have the same slug.'
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'slug',
          type: 'text',
          required: true,
          admin: { description: 'Left empty, it is generated from the title.' },
          hooks: {
            beforeValidate: [({ value, siblingData }) => value || toSlug(siblingData?.title ?? '')],
          },
          validate: (v: unknown) =>
            isSlug(v) ? true : 'Use lowercase letters, numbers and dashes.',
        },
        {
          name: 'youtubeId',
          label: 'YouTube video',
          type: 'text',
          required: true,
          admin: { description: 'Paste the YouTube link or ID.' },
          hooks: { beforeValidate: [({ value }) => extractYouTubeId(value)] },
          validate: (v: unknown) => (isYouTubeId(v) ? true : 'Not a valid YouTube link or ID.'),
        },
      ],
    },
  ],
}
