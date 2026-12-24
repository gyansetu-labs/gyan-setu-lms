import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'

const submittedField = {
  access: { update: () => false },
  admin: {
    readOnly: true,
    className:
      '[--theme-elevation-400:var(--theme-text)] [&_:disabled]:opacity-100 [&_:disabled]:[-webkit-text-fill-color:currentColor]',
  },
}

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'Inquiry', plural: 'Inquiries' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'contact', 'status', 'createdAt'],
    baseFilter: ({ req }) =>
      req.query.show === 'all' || req.query.where ? null : { status: { equals: 'new' } },
    components: {
      Description: '@/components/admin/inquiries/description',
    },
  },
  access: {
    create: () => false,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: {
    beforeChange: [
      ({ data, operation, originalDoc }) => {
        // Preserve the original submission, including Payload's hidden creation timestamp.
        if (operation === 'update')
          return { ...originalDoc, status: data.status ?? originalDoc.status }
        return data
      },
    ],
  },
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
      options: [
        { label: 'Student', value: 'student' },
        { label: 'Parent', value: 'parent' },
        { label: 'Teacher', value: 'teacher' },
        // Not offered on the form any more; kept for older inquiries.
        { label: 'Other', value: 'other' },
        { label: 'School', value: 'school' },
      ],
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
