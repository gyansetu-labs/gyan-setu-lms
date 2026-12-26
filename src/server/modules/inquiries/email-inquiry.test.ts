import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { emailInquiry } from './email-inquiry'

const inquiry = {
  id: 7,
  role: 'parent',
  name: 'Sita',
  contact: 'sita@example.com',
  message: 'Hello\nWhen do classes start?',
} as const

const fetchMock = vi.fn<typeof fetch>()

/** The email that was sent to Cloudflare. */
const sentEmail = () => JSON.parse(String(fetchMock.mock.lastCall?.[1]?.body))

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue(new Response('{}'))
  vi.stubGlobal('fetch', fetchMock)
  vi.stubEnv('CLOUDFLARE_ACCOUNT_ID', 'account')
  vi.stubEnv('CLOUDFLARE_EMAIL_TOKEN', 'token')
  vi.stubEnv('INQUIRY_EMAIL_TO', 'team@example.com')
  vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://site.example')
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('emailInquiry', () => {
  it('sends the message to the team', async () => {
    await emailInquiry(inquiry)

    expect(fetchMock).toHaveBeenCalledExactlyOnceWith(
      'https://api.cloudflare.com/client/v4/accounts/account/email/sending/send',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({ Authorization: 'Bearer token' }),
      }),
    )
    expect(sentEmail()).toEqual({
      to: 'team@example.com',
      from: { address: 'info@gyansetulabs.com', name: 'GyanSetu Labs Website' },
      reply_to: 'sita@example.com',
      subject: 'New inquiry from Sita',
      text: [
        'Name: Sita\nRole: Parent\nContact: sita@example.com',
        'Hello\nWhen do classes start?',
        'Open in admin: https://site.example/admin/collections/inquiries/7',
      ].join('\n\n'),
    })
  })

  it('has no reply address when the visitor left a phone number', async () => {
    await emailInquiry({ ...inquiry, contact: '9800000000' })
    expect(sentEmail()).not.toHaveProperty('reply_to')
  })

  it('keeps the subject on one line', async () => {
    await emailInquiry({ ...inquiry, name: 'Sita\r\nRai' })
    expect(sentEmail().subject).toBe('New inquiry from Sita Rai')
  })

  it.each(['CLOUDFLARE_ACCOUNT_ID', 'CLOUDFLARE_EMAIL_TOKEN', 'INQUIRY_EMAIL_TO'])(
    'sends nothing without %s',
    async (name) => {
      vi.stubEnv(name, '')
      await emailInquiry(inquiry)
      expect(fetchMock).not.toHaveBeenCalled()
    },
  )

  it('throws when Cloudflare refuses the email', async () => {
    fetchMock.mockResolvedValue(new Response('forbidden', { status: 403 }))
    await expect(emailInquiry(inquiry)).rejects.toThrow('Cloudflare answered 403: forbidden')
  })
})
