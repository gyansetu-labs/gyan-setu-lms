import type { Config, Endpoint, Field } from 'payload'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { allowAll, finishFirst, mcp, simplifyKeys } from './mcp'

vi.mock('./upload-file', () => ({
  startUploadTool: { name: 'startUpload', description: '', parameters: {}, handler: vi.fn() },
  finishUploadTool: { name: 'finishUpload', description: '', parameters: {}, handler: vi.fn() },
}))

beforeEach(() => {
  vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://site.example')
})

describe('allowAll', () => {
  it('turns on checkboxes at every level and leaves other fields alone', () => {
    const fields: Field[] = [
      { name: 'label', type: 'text' },
      {
        type: 'collapsible',
        label: 'Pages',
        fields: [
          {
            name: 'pages',
            type: 'group',
            fields: [{ name: 'find', type: 'checkbox', defaultValue: false }],
          },
        ],
      },
    ]

    expect(allowAll(fields)).toEqual([
      { name: 'label', type: 'text' },
      {
        type: 'collapsible',
        label: 'Pages',
        fields: [
          {
            name: 'pages',
            type: 'group',
            fields: [{ name: 'find', type: 'checkbox', defaultValue: true }],
          },
        ],
      },
    ])
  })
})

describe('simplifyKeys', () => {
  it('shows the address and keeps the access rules', () => {
    const access = { read: () => false }
    const keys = simplifyKeys({ slug: 'keys', access, fields: [] })

    expect(keys.labels).toEqual({ singular: 'AI key', plural: 'AI keys' })
    expect(keys.admin?.description).toContain('https://site.example/api/mcp')
    expect(keys.access).toBe(access)
  })
})

describe('finishFirst', () => {
  it('waits for the whole answer', async () => {
    let finished = false
    const body = new ReadableStream({
      async start(controller) {
        await new Promise((resolve) => setTimeout(resolve, 10))
        finished = true
        controller.enqueue(new TextEncoder().encode('done'))
        controller.close()
      },
    })
    const endpoint: Endpoint = {
      path: '/mcp',
      method: 'post',
      handler: () => new Response(body, { status: 202, headers: { 'x-test': 'yes' } }),
    }

    const response = await finishFirst(endpoint).handler({} as never)

    expect(finished).toBe(true)
    expect(response.status).toBe(202)
    expect(response.headers.get('x-test')).toBe('yes')
    expect(await response.text()).toBe('done')
  })
})

describe('mcp', () => {
  it('adds the endpoint and the keys, without the admin accounts', async () => {
    const other: Endpoint = { path: '/other', method: 'get', handler: vi.fn() }
    const config = await mcp({ collections: [], endpoints: [other] } as unknown as Config)

    expect(config.endpoints).toContain(other)
    expect(config.endpoints?.map(({ path, method }) => `${method} ${path}`)).toEqual([
      'get /other',
      'post /mcp',
      'get /mcp',
    ])
    const keys = JSON.stringify(config.collections?.[0]?.fields)
    expect(keys).toContain('"teamMembers"')
    expect(keys).toContain('"routines"')
    expect(keys).not.toContain('"name":"users"')
  })
})
