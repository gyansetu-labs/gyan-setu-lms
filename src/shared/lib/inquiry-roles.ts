/**
 * Who can send an inquiry. The contact form, its validation and the admin all use this list, so a
 * new choice is added here, with an icon in the contact form and a database migration.
 */
export const inquiryRoles = [
  { value: 'student', label: 'Student' },
  { value: 'parent', label: 'Parent' },
  { value: 'school', label: 'School' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'other', label: 'Other' },
] as const

/** The saved value of a role, such as `student`. */
export type InquiryRole = (typeof inquiryRoles)[number]['value']
