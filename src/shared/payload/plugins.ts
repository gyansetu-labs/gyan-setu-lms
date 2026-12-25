import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { s3Storage } from '@payloadcms/storage-s3'
import { Plugin } from 'payload'
import { revalidateRedirects } from '@/db/hooks/revalidate-redirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import type { Page } from '@/payload-types'

/**
 * Makes the title when an editor clicks Auto-generate in the SEO tab.
 *
 * @param args - What the plugin passes. Only `doc`, the document being edited, is used.
 * @returns The title with the site name, or only the site name when there is no title yet.
 */
export const generateTitle: GenerateTitle<Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | Gyan Setu` : 'Gyan Setu'
}

/**
 * Makes the address shown in the search result preview of the SEO tab.
 *
 * @param args - What the plugin passes. Only `doc`, the document being edited, is used.
 * @returns The full address of the page, or of the home page when it has no address yet.
 */
export const generateURL: GenerateURL<Page> = ({ doc }) =>
  `${process.env.NEXT_PUBLIC_SERVER_URL}${doc?.path ? `/${doc.path}` : ''}`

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

/**
 * Makes the public address of an uploaded file on the CDN in `S3_PUBLIC_URL`.
 *
 * @param file - What the storage plugin passes: the file name, and its folder if it has one.
 * @returns The full address, safe to use in a link.
 *
 * @example
 * getCdnUrl({ filename: 'cell diagram.webp' })
 * // 'https://cdn.example.com/cell%20diagram.webp'
 */
export function getCdnUrl({ filename, prefix }: { filename: string; prefix?: string }) {
  const path = [...(prefix?.split('/') ?? []), filename].filter(Boolean)
  return `${process.env.S3_PUBLIC_URL}/${path.map(encodeURIComponent).join('/')}`
}

/** The extra features of the Payload admin: file storage, redirects, SEO and forms. */
export const plugins: Plugin[] = [
  // Without a CDN, such as in local development, files are served at /api/media/file/...
  s3Storage({
    collections: { media: process.env.S3_PUBLIC_URL ? { generateFileURL: getCdnUrl } : true },
    bucket: storageEnv('S3_BUCKET'),
    config: {
      endpoint: storageEnv('S3_ENDPOINT'),
      region: storageEnv('S3_REGION'),
      forcePathStyle: true,
      credentials: {
        accessKeyId: storageEnv('S3_ACCESS_KEY_ID'),
        secretAccessKey: storageEnv('S3_SECRET_ACCESS_KEY'),
      },
    },
  }),
  redirectsPlugin({
    collections: ['pages'],
    overrides: {
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
        afterDelete: [revalidateRedirects],
      },
    },
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
  }),
]
