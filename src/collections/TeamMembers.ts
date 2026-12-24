import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
} from 'payload'

import { revalidatePath } from 'next/cache'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

// Both pages list the team, so an edit shows on them right away.
const revalidateTeam: CollectionAfterChangeHook & CollectionAfterDeleteHook = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    revalidatePath('/')
    revalidatePath('/team')
  }
  return doc
}

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Team member', plural: 'Team members' },
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'group', 'role', 'photo'],
    description: 'Shown on the team page and the home page. Drag the rows to change the order.',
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
      // Leadership comes first on the home page, because the database sorts by this order.
      options: [
        { label: 'Leadership', value: 'leadership' },
        { label: 'Subject expert', value: 'expert' },
      ],
    },
    { name: 'role', type: 'text', required: true },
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
