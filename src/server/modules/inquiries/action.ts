'use server'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { type InquiryInput, inquirySchema } from '@/shared/validation/inquiry-schema'

/**
 * Saves a message from the contact form.
 *
 * @param input - What the visitor filled in. It is checked again here, because anyone can call a
 * server action without the form.
 * @returns Whether the message was saved. Bots that fill the hidden field also get `true`, so they
 * do not learn that they were caught.
 *
 * @example
 * const { success } = await sendInquiry({ role: 'student', name, contact, message })
 */
export async function sendInquiry(input: InquiryInput): Promise<{ success: boolean }> {
  const result = inquirySchema.safeParse(input)
  if (!result.success) return { success: false }

  const { website, ...inquiry } = result.data
  if (website) return { success: true }

  try {
    const payload = await getPayload({ config: configPromise })
    await payload.create({ collection: 'inquiries', data: inquiry, overrideAccess: true })
    return { success: true }
  } catch (err) {
    console.error('Contact form failed', err)
    return { success: false }
  }
}
