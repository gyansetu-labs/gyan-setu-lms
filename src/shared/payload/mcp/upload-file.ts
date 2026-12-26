import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import type { MCPPluginConfig } from '@payloadcms/plugin-mcp'
import { z } from 'zod/v3' // The version of the plugin. It loses the descriptions of a newer one.

import { storageBucket, storageConfig } from '@/shared/payload/storage'

type Tool = NonNullable<NonNullable<MCPPluginConfig['mcp']>['tools']>[number]

const maxMegabytes = 100

const s3 = new S3Client({
  ...storageConfig,
  // Otherwise the upload address only accepts an empty file.
  requestChecksumCalculation: 'WHEN_REQUIRED',
})

/** Where a file waits between the two tools. */
const getKey = (uploadId: string) => `mcp-uploads/${uploadId}`

/** TypeScript cannot compare the types of the two Zod packages, though they are the same version. */
const toParameters = (shape: z.ZodRawShape) => shape as unknown as Tool['parameters']

/** Makes the answer of a tool. */
const toResult = (value: object) => ({
  content: [{ type: 'text' as const, text: JSON.stringify(value) }],
})

// The type becomes part of a shell command, so quotes and spaces are not allowed.
const startParameters = {
  mimeType: z
    .string()
    .regex(/^[\w.+-]+\/[\w.+-]+$/)
    .describe('The type of the file, such as application/pdf or image/webp.'),
}

/**
 * MCP tool that starts a file upload. The AI gets an address to send the file to. The file goes
 * straight to the storage, because Vercel does not accept requests over 4.5 MB.
 */
export const startUploadTool: Tool = {
  name: 'startUpload',
  description:
    'Step 1 of adding a PDF or image from the computer to the media library. Returns an uploadId and a command that sends the file. Then call finishUpload.',
  parameters: toParameters(startParameters),
  handler: async (args) => {
    const { mimeType } = z.object(startParameters).parse(args)
    const uploadId = crypto.randomUUID()
    const url = await getSignedUrl(
      s3,
      new PutObjectCommand({
        Bucket: storageBucket,
        Key: getKey(uploadId),
        ContentType: mimeType,
      }),
      { expiresIn: 60 * 60 },
    )
    return toResult({
      uploadId,
      command: `curl -fsS -X PUT -H 'Content-Type: ${mimeType}' --upload-file 'PATH_TO_FILE' '${url}'`,
      next: 'Replace PATH_TO_FILE, run the command within an hour, then call finishUpload.',
    })
  },
}

const finishParameters = {
  uploadId: z.string().uuid().describe('The uploadId from startUpload.'),
  filename: z
    .string()
    .regex(/^[^/\\]+\.\w+$/)
    .describe('A clear name with the extension, such as class-10-science-2082-bagmati.pdf.'),
  mimeType: startParameters.mimeType,
  alt: z.string().describe('What the image shows, or the title of the PDF.'),
  credit: z
    .string()
    .optional()
    .describe('Author and licence of an image that is not ours, such as "Jane Doe, CC BY-SA 4.0".'),
}

/**
 * MCP tool that adds an uploaded file to the media library, the same way as an upload in the admin.
 * Images get all their sizes. The waiting copy is deleted afterwards.
 */
export const finishUploadTool: Tool = {
  name: 'finishUpload',
  description:
    'Step 2 of adding a file: puts the file sent with startUpload into the media library. Returns the id to use in file, photo and image fields, and the public address.',
  parameters: toParameters(finishParameters),
  handler: async (args, req) => {
    const { uploadId, filename, mimeType, alt, credit } = z.object(finishParameters).parse(args)
    const waiting = { Bucket: storageBucket, Key: getKey(uploadId) }

    const { Body, ContentLength } = await s3.send(new GetObjectCommand(waiting))
    if (!Body || !ContentLength || ContentLength > maxMegabytes * 1024 * 1024) {
      throw new Error(`The file is empty or larger than ${maxMegabytes} MB.`)
    }
    const data = Buffer.from(await Body.transformToByteArray())

    const media = await req.payload.create({
      collection: 'media',
      data: { alt, credit },
      file: { data, name: filename, mimetype: mimeType, size: data.length },
      overrideAccess: false,
      req,
      user: req.user,
    })
    await s3.send(new DeleteObjectCommand(waiting))

    return toResult({ id: media.id, filename: media.filename, url: media.url })
  },
}
