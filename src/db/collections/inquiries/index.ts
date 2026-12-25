import type { CollectionConfig } from 'payload'

import { authenticated } from '@/server/access/authenticated'
import { inquiryRoles } from '@/shared/lib/inquiry-roles'

import { keepSubmission } from './hooks/keep-submission'
import { showNewOnly } from './lib/show-new-only'
import { submittedField } from './lib/submitted-field'

/** Messages that visitors send with the contact form. Editors can only change their status. */
export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'Inquiry', plural: 'Inquiries' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'contact', 'status', 'createdAt'],
    baseFilter: showNewOnly,
    components: {
      Description: '@/components/admin/inquiries/description',
    },
  },
  access: {
    create: () => false, // The contact form saves them on the server.
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: { beforeChange: [keepSubmission] },
  defaultSort: '-createdAt',
  fields: [
    { ...submittedField, name: 'name', type: 'text', required: true, maxLength: 120 },
    {
      ...submittedField,
      name: 'contact',
      type: 'text',
      required: true,
      maxLength: 160,
      admin: { ...submittedField.admin, description: 'Phone number or email' },
    },
    {
      ...submittedField,
      name: 'role',
      type: 'select',
      required: true,
      options: [...inquiryRoles],
    },
    { ...submittedField, name: 'message', type: 'textarea', required: true, maxLength: 2000 },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Replied', value: 'replied' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
  timestamps: true,
}
