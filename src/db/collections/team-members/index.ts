import type { CollectionConfig } from 'payload'

import { anyone } from '@/server/access/anyone'
import { authenticated } from '@/server/access/authenticated'

import { revalidateTeam } from './hooks/revalidate-team'

/** The people on the team page. */
export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Team member', plural: 'Team members' },
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'group', 'role', 'photo'],
    description: 'Shown on the team page. Drag the rows to change the order.',
  },
  orderable: true,
  defaultSort: '_order',
  hooks: { afterChange: [revalidateTeam], afterDelete: [revalidateTeam] },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'group',
      type: 'select',
      required: true,
      defaultValue: 'expert',
      options: [
        { label: 'Leadership', value: 'leadership' },
        { label: 'Subject expert', value: 'expert' },
        { label: 'Content team', value: 'content' },
      ],
    },
    { name: 'role', type: 'text' },
    { name: 'degree', type: 'text' },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: {
        description:
          'Shown as a square. Set the focal point on the image to keep the face in view.',
      },
    },
  ],
}
