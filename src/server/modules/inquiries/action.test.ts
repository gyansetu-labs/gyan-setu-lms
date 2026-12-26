import { beforeEach, describe, expect, it, vi } from 'vitest'

import { sendInquiry } from './action'

const create = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ create }) }))

const emailInquiry = vi.hoisted(() => vi.fn())
vi.mock('./email-inquiry', () => ({ emailInquiry }))
vi.mock('next/server', () => ({ after: (task: () => unknown) => task() }))

const inquiry = { role: 'parent', name: 'Sita', contact: '9800000000', message: 'Hello' } as const

beforeEach(() => {
  create.mockReset().mockResolvedValue({ id: 1 })
  emailInquiry.mockReset().mockResolvedValue(undefined)
})

describe('sendInquiry', () => {
  it('saves the message without the hidden field', async () => {
    expect(await sendInquiry({ ...inquiry, website: '' })).toEqual({ success: true })
    expect(create).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ collection: 'inquiries', data: inquiry }),
    )
  })

  it('emails the saved message', async () => {
    await sendInquiry({ ...inquiry, website: '' })
    expect(emailInquiry).toHaveBeenCalledExactlyOnceWith({ ...inquiry, id: 1 })
  })

  it('still works when the email fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    emailInquiry.mockRejectedValue(new Error('no email'))

    expect(await sendInquiry(inquiry)).toEqual({ success: true })
    await vi.waitFor(() => expect(log).toHaveBeenCalledOnce())
    log.mockRestore()
  })

  it('does not save a message that breaks the rules', async () => {
    expect(await sendInquiry({ ...inquiry, contact: 'abc' })).toEqual({ success: false })
    expect(create).not.toHaveBeenCalled()
  })

  it('tells a bot that it worked, but saves nothing', async () => {
    expect(await sendInquiry({ ...inquiry, website: 'spam.example' })).toEqual({ success: true })
    expect(create).not.toHaveBeenCalled()
    expect(emailInquiry).not.toHaveBeenCalled()
  })

  it('says so when saving fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    create.mockRejectedValue(new Error('no database'))

    expect(await sendInquiry(inquiry)).toEqual({ success: false })
    expect(emailInquiry).not.toHaveBeenCalled()
    log.mockRestore()
  })
})
