'use server'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

export type ContactState = {
  status: 'idle' | 'sent' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'contact' | 'role' | 'message', string>>
  values?: Record<string, string>
}

const ROLES = ['student', 'parent', 'teacher', 'other'] as const

export async function sendInquiry(_prev: ContactState, form: FormData): Promise<ContactState> {
  const get = (k: string) => String(form.get(k) ?? '').trim()
  const values = { name: get('name'), contact: get('contact'), role: get('role'), message: get('message') }

  // Honeypot: people never see this field, bots fill it. Pretend success.
  if (get('website')) return { status: 'sent' }

  const errors: ContactState['errors'] = {}
  if (!values.name) errors.name = 'Enter your name.'
  else if (values.name.length > 120) errors.name = 'Use 120 characters or fewer.'
  if (!values.contact) errors.contact = 'Enter a phone number or email so we can reply.'
  else if (!/^\+?[\d\s-]{7,16}$/.test(values.contact) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contact))
    errors.contact = 'Enter a valid phone number or email.'
  if (!ROLES.includes(values.role as (typeof ROLES)[number])) errors.role = 'Choose who you are.'
  if (!values.message) errors.message = 'Write your message.'
  else if (values.message.length > 2000) errors.message = 'Use 2,000 characters or fewer.'

  if (Object.keys(errors).length) return { status: 'error', errors, values }

  try {
    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'inquiries',
      data: { ...values, role: values.role as (typeof ROLES)[number] },
      overrideAccess: true,
    })
    return { status: 'sent' }
  } catch (err) {
    console.error('Contact form failed', err)
    return { status: 'error', message: 'Your message was not sent. Try again, or email or call us instead.', values }
  }
}
