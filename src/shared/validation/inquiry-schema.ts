import { z } from 'zod'

import { inquiryRoles } from '@/shared/lib/inquiry-roles'

const phone = z.string().regex(/^\+?[\d\s-]{7,16}$/)
const email = z.email()

/** The contact form's rules, shared by the form and the server action. */
export const inquirySchema = z.object({
  role: z.enum(
    inquiryRoles.map(({ value }) => value),
    { error: 'Choose who you are.' },
  ),
  name: z.string().trim().min(1, 'Enter your name.').max(120, 'Use 120 characters or fewer.'),
  contact: z
    .string()
    .trim()
    .min(1, { error: 'Enter a phone number or email so we can reply.', abort: true })
    .max(160, 'Use 160 characters or fewer.')
    .refine((value) => phone.safeParse(value).success || email.safeParse(value).success, {
      error: 'Enter a valid phone number or email.',
    }),
  message: z
    .string()
    .trim()
    .min(1, 'Write your message.')
    .max(2000, 'Use 2,000 characters or fewer.'),
  /** Honeypot: people never see this field, bots fill it. */
  website: z.string().optional(),
})

export type InquiryInput = z.input<typeof inquirySchema>
export type Inquiry = z.output<typeof inquirySchema>
