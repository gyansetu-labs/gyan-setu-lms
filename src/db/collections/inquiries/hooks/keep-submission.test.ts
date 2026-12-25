import { describe, expect, it } from 'vitest'

import { keepSubmission } from './keep-submission'

const saved = { name: 'Sita', message: 'Hello', status: 'new', createdAt: '2026-12-25' }

/** Runs the hook the way Payload does before an inquiry is saved. */
const run = (operation: 'create' | 'update', data: object) =>
  keepSubmission({ operation, data, originalDoc: saved } as never)

describe('keepSubmission', () => {
  it('saves a new inquiry as it was sent', () => {
    const data = { name: 'Ram', message: 'Hi' }
    expect(run('create', data)).toBe(data)
  })

  it('changes only the status', () => {
    const data = { name: 'Edited', message: 'Edited', createdAt: '2001-01-01', status: 'replied' }
    expect(run('update', data)).toEqual({ ...saved, status: 'replied' })
  })

  it('keeps the status when none is sent', () => {
    expect(run('update', { name: 'Edited' })).toEqual(saved)
  })
})
