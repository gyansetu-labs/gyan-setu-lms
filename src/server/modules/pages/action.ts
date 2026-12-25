import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

/**
 * Gets the path and the last change of every published page, for lists such as the sitemap.
 *
 * @returns The pages, without their content.
 *
 * @example
 * const pages = await getAllPages() // [{ id: 1, path: 'class-10/exam-tips', updatedAt: '…' }]
 */
export async function getAllPages() {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'pages',
    select: { path: true, updatedAt: true },
    pagination: false,
    depth: 0,
    overrideAccess: false,
  })
  return docs
}

/**
 * Gets a page that an editor built in the admin. In a preview it gets the latest draft. Calls for
 * the same path during one request share the result.
 *
 * @param path - The path of the page, such as `class-10/exam-tips`.
 * @returns The page, or `null` when visitors cannot see one at this path.
 *
 * @example
 * const page = await getPageByPath('about-us')
 */
export const getPageByPath = cache(async (path: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { path: { equals: path } },
    limit: 1,
    pagination: false,
    draft,
    overrideAccess: draft,
  })
  return docs[0] ?? null
})
