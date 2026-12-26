import type { S3ClientConfig } from '@aws-sdk/client-s3'

/**
 * Reads a storage setting from the environment.
 *
 * @param key - The name of the variable, such as `S3_BUCKET`.
 * @returns The value.
 * @throws If it is not set, so a wrong setup fails at the start and not on the first upload.
 */
function storageEnv(key: string) {
  const value = process.env[key]
  if (!value) throw new Error(`Missing ${key} for Payload media storage. See .env.example.`)
  return value
}

/** The bucket for the files uploaded in the admin. */
export const storageBucket = storageEnv('S3_BUCKET')

/** How to connect to the storage. */
export const storageConfig = {
  endpoint: storageEnv('S3_ENDPOINT'),
  region: storageEnv('S3_REGION'),
  forcePathStyle: true,
  credentials: {
    accessKeyId: storageEnv('S3_ACCESS_KEY_ID'),
    secretAccessKey: storageEnv('S3_SECRET_ACCESS_KEY'),
  },
} satisfies S3ClientConfig
