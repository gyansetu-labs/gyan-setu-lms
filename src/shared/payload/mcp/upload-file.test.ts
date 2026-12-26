import type { PayloadRequest } from 'payload'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { finishUploadTool, startUploadTool } from './upload-file'

const send = vi.hoisted(() => vi.fn())
vi.mock('@/shared/payload/storage', () => ({ storageBucket: 'media', storageConfig: {} }))
vi.mock('@aws-sdk/client-s3', () => {
  class Command {
    constructor(readonly input: { Bucket: string; Key: string }) {}
  }
  return {
    S3Client: class {
      send = send
    },
    PutObjectCommand: class extends Command {},
    GetObjectCommand: class GetObjectCommand extends Command {},
    DeleteObjectCommand: class DeleteObjectCommand extends Command {},
  }
})
vi.mock('@aws-sdk/s3-request-presigner', () => ({
  getSignedUrl: async (_: unknown, { input }: { input: { Key: string } }) =>
    `https://storage.example/${input.Key}?signed`,
}))

const uploadId = '2f1f7a52-6c1c-4f0c-9d3a-0f6f6c0b7a11'
const file = { uploadId, filename: 'grid.pdf', mimeType: 'application/pdf', alt: 'Grid' }
const create = vi.fn()
const req = { payload: { create }, user: { id: 1 } } as unknown as PayloadRequest

/** Runs a tool the way the plugin does and reads its answer. */
const run = async (tool: typeof startUploadTool, args: Record<string, unknown>) =>
  JSON.parse((await tool.handler(args, req, undefined)).content[0]!.text)

/** What the storage has for the upload. */
const store = (bytes: Uint8Array, ContentLength = bytes.length) =>
  send.mockImplementation(async ({ constructor }) =>
    constructor.name === 'GetObjectCommand'
      ? { Body: { transformToByteArray: async () => bytes }, ContentLength }
      : {},
  )

beforeEach(() => {
  send.mockReset()
  create.mockReset().mockResolvedValue({ id: 5, filename: 'grid.pdf', url: '/grid.pdf' })
})

describe('startUploadTool', () => {
  it('gives a command that sends the file', async () => {
    const result = await run(startUploadTool, { mimeType: 'application/pdf' })
    expect(result.command).toBe(
      `curl -fsS -X PUT -H 'Content-Type: application/pdf' --upload-file 'PATH_TO_FILE' 'https://storage.example/mcp-uploads/${result.uploadId}?signed'`,
    )
  })

  it.each(["a/b'; rm x", 'a/b c', 'pdf', 'a/$(x)'])('refuses the type %s', async (mimeType) => {
    await expect(run(startUploadTool, { mimeType })).rejects.toThrow()
  })
})

describe('finishUploadTool', () => {
  it('adds the file as the owner of the key and deletes the waiting copy', async () => {
    store(new Uint8Array([1, 2, 3]))

    expect(await run(finishUploadTool, file)).toEqual({
      id: 5,
      filename: 'grid.pdf',
      url: '/grid.pdf',
    })
    expect(create).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        collection: 'media',
        data: { alt: 'Grid', credit: undefined },
        file: {
          data: Buffer.from([1, 2, 3]),
          name: 'grid.pdf',
          mimetype: 'application/pdf',
          size: 3,
        },
        overrideAccess: false,
        user: req.user,
      }),
    )
    expect(send.mock.lastCall?.[0].constructor.name).toBe('DeleteObjectCommand')
    expect(send.mock.lastCall?.[0].input).toEqual({
      Bucket: 'media',
      Key: `mcp-uploads/${uploadId}`,
    })
  })

  it.each([
    ['empty', 0],
    ['too large', 101 * 1024 * 1024],
  ])('refuses a file that is %s', async (_, size) => {
    store(new Uint8Array(), size)
    await expect(run(finishUploadTool, file)).rejects.toThrow('empty or larger than 100 MB')
    expect(create).not.toHaveBeenCalled()
  })

  it.each([{ filename: '../grid.pdf' }, { filename: 'grid' }, { uploadId: '../other' }])(
    'refuses %j',
    async (change) => {
      await expect(run(finishUploadTool, { ...file, ...change })).rejects.toThrow()
      expect(send).not.toHaveBeenCalled()
    },
  )
})
