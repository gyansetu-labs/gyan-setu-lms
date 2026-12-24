'use server'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { type InquiryInput, inquirySchema } from './inquiry-schema'

export async function sendInquiry(input: InquiryInput): Promise<{ success: boolean }> {
  // Anyone can call a server action directly, so the browser's check is not enough.
  const result = inquirySchema.safeParse(input)
  if (!result.success) return { success: false }

  const { website, ...inquiry } = result.data
  // Pretend success, so bots do not learn that they were caught.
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
