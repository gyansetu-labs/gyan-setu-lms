import { institute } from '@/components/site/data'
import { inquiryRoles } from '@/shared/lib/inquiry-roles'
import type { Inquiry } from '@/shared/validation/inquiry-schema'

/**
 * Emails a contact form message to the team with Cloudflare Email Sending. The team's address must
 * be a verified destination address in Cloudflare. If the visitor left an email address, replying
 * to the message writes to them.
 *
 * It does nothing when the email variables are not set, as in development.
 *
 * @param inquiry - The checked message from the contact form, with the id it was saved under.
 * @returns A promise that resolves when Cloudflare has accepted the email.
 * @throws When Cloudflare refuses the email or does not answer within 10 seconds.
 *
 * @example
 * await emailInquiry({ id: 7, role: 'parent', name: 'Sita', contact: 'sita@example.com', message })
 */
export async function emailInquiry(
  inquiry: Omit<Inquiry, 'website'> & { id: number },
): Promise<void> {
  const { CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_EMAIL_TOKEN, INQUIRY_EMAIL_TO } = process.env
  if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_EMAIL_TOKEN || !INQUIRY_EMAIL_TO) return

  const { id, contact, message } = inquiry
  const name = inquiry.name.replace(/\s+/g, ' ') // An email subject must stay on one line.
  const role = inquiryRoles.find(({ value }) => value === inquiry.role)?.label

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/email/sending/send`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${CLOUDFLARE_EMAIL_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: INQUIRY_EMAIL_TO,
        from: { address: institute.email, name: `${institute.brand} Website` },
        // A contact is a phone number or an email address.
        ...(contact.includes('@') && { reply_to: contact }),
        subject: `New inquiry from ${name}`,
        text: [
          `Name: ${name}\nRole: ${role}\nContact: ${contact}`,
          message,
          `Open in admin: ${process.env.NEXT_PUBLIC_SERVER_URL}/admin/collections/inquiries/${id}`,
        ].join('\n\n'),
      }),
      signal: AbortSignal.timeout(10_000),
    },
  )
  if (!response.ok) {
    throw new Error(`Cloudflare answered ${response.status}: ${await response.text()}`)
  }
}
