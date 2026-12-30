import { mcpPlugin } from '@payloadcms/plugin-mcp'
import type { CollectionConfig, Endpoint, Field, Plugin } from 'payload'

import { guide, instructions } from './guide'
import { finishUploadTool, startUploadTool } from './upload-file'

/**
 * Turns every permission of a new AI key on, so an editor only turns off what it may not do.
 *
 * @param fields - The fields of the key.
 * @returns The same fields, with every checkbox on by default.
 *
 * @example
 * allowAll([{ name: 'find', type: 'checkbox' }]) // [{ name: 'find', type: 'checkbox', defaultValue: true }]
 */
export const allowAll = (fields: Field[]): Field[] =>
  fields.map((field) => {
    if (field.type === 'checkbox') return { ...field, defaultValue: true }
    if ('fields' in field) return { ...field, fields: allowAll(field.fields) } as Field
    return field
  })

/**
 * Makes the screen where an editor creates the keys easier to understand.
 *
 * @param collection - The collection of the plugin.
 * @returns The collection, with plain names, steps to follow and every permission on.
 */
export const simplifyKeys = (collection: CollectionConfig): CollectionConfig => ({
  ...collection,
  labels: { singular: 'AI key', plural: 'AI keys' },
  admin: {
    ...collection.admin,
    group: 'AI',
    defaultColumns: ['label', 'user', 'updatedAt'],
    description: `Lets an AI such as Claude or Codex manage the site at ${process.env.NEXT_PUBLIC_SERVER_URL}/api/mcp. Generate a key, copy it, then save. It is shown only once. Keep it secret like a password. Turn off what the AI may not do, or delete the key to stop it.`,
  },
  fields: allowAll(collection.fields),
})

/**
 * Makes an endpoint finish its work before it answers. The plugin sends its answer while a tool still
 * runs, and Next.js ignores a refresh of the site that comes after the answer has started.
 *
 * @param endpoint - An endpoint of the plugin.
 * @returns The endpoint, with an answer that is complete.
 */
export const finishFirst = (endpoint: Endpoint): Endpoint => ({
  ...endpoint,
  handler: async (req) => {
    const response = await endpoint.handler(req)
    return new Response(await response.text(), response)
  },
})

const plugin = mcpPlugin({
  collections: {
    programs: { enabled: true, description: 'Classes and exams, such as Class 10.' },
    subjects: { enabled: true, description: 'School subjects, such as Science.' },
    resources: {
      enabled: true,
      description: 'Study material: syllabus, specification grid, past papers and textbooks.',
    },
    routines: {
      enabled: { find: true, create: true, update: true },
      description: 'Exam routines with subject schedules, publication dates and source links.',
    },
    courses: { enabled: true, description: 'Video courses with YouTube lessons.' },
    media: {
      enabled: { find: true, update: true, delete: true },
      description: 'PDFs and images. Add new ones with startUpload.',
    },
    'team-members': { enabled: true, description: 'The people on the team page.' },
    pages: { enabled: true, description: 'Extra pages, such as a privacy policy.' },
    redirects: { enabled: true, description: 'Old addresses that lead to new ones.' },
    inquiries: {
      enabled: { find: true, update: true, delete: true },
      description: 'Messages from the contact form. Only the status can change.',
    },
  },
  overrideApiKeyCollection: simplifyKeys,
  mcp: {
    serverOptions: { serverInfo: { name: 'GyanSetu Labs', version: '1.0.0' }, instructions },
    handlerOptions: { maxDuration: 300 },
    tools: [
      {
        name: 'readGuide',
        description:
          'How to manage the site: its sections, how to write content, upload files and publish. Read it before you use the other tools.',
        parameters: {},
        handler: () => ({ content: [{ type: 'text', text: guide }] }),
      },
      startUploadTool,
      finishUploadTool,
    ],
  },
})

/**
 * Lets an AI manage the content at `/api/mcp`, with a key from the admin. It follows the access
 * rules and hooks of the collections. Admin accounts are left out on purpose.
 *
 * @param config - The Payload config.
 * @returns The config with the endpoint and the collection of keys.
 */
export const mcp: Plugin = async (config) => {
  const result = await plugin(config)
  return {
    ...result,
    endpoints: result.endpoints?.map((endpoint) =>
      endpoint.path === '/mcp' ? finishFirst(endpoint) : endpoint,
    ),
  }
}
