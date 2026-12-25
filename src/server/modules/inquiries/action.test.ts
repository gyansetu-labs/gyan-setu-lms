import { beforeEach, describe, expect, it, vi } from 'vitest'

import { sendInquiry } from './action'

const create = vi.hoisted(() => vi.fn())
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ create }) }))

const inquiry = { role: 'parent', name: 'Sita', contact: '9800000000', message: 'Hello' } as const

beforeEach(() => {
  create.mockReset().mockResolvedValue({ id: 1 })
})

describe('sendInquiry', () => {
  it('saves the message without the hidden field', async () => {
    expect(await sendInquiry({ ...inquiry, website: '' })).toEqual({ success: true })
    expect(create).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ collection: 'inquiries', data: inquiry }),
    )
  })

  it('does not save a message that breaks the rules', async () => {
    expect(await sendInquiry({ ...inquiry, contact: 'abc' })).toEqual({ success: false })
    expect(create).not.toHaveBeenCalled()
  })

  it('tells a bot that it worked, but saves nothing', async () => {
    expect(await sendInquiry({ ...inquiry, website: 'spam.example' })).toEqual({ success: true })
    expect(create).not.toHaveBeenCalled()
  })

  it('says so when saving fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    create.mockRejectedValue(new Error('no database'))

    expect(await sendInquiry(inquiry)).toEqual({ success: false })
    log.mockRestore()
  })
})
