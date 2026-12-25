import type { Metadata } from 'next'

import type { Media, Page } from '@/payload-types'

const siteName = 'Gyan Setu'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Learn for Life, Prepare for Exams. We help students in Nepal understand their lessons and score well in exams. First, we explain each concept through its use in real life. Then we teach it the way exams ask for it, using past papers, specification grids, and answer-writing practice. For school students, through to SEE and NEB. Taught by doctors, engineers, and subject experts.',
  siteName,
  title: 'GyanSetu Labs',
}

/**
 * Fills in the link preview shown when a page is shared, for example on WhatsApp or Facebook.
 * Anything the page does not set comes from the site defaults above.
 *
 * @param og - The page's own preview details. Leave it out to use only the defaults.
 * @returns The complete Open Graph details for the page's metadata.
 *
 * @example
 * mergeOpenGraph({ title: 'About | Gyan Setu' })
 */
export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
  }
}

/**
 * Gets the full address of the image for a link preview.
 *
 * @param image - The image from the page's SEO tab.
 * @returns The address of the size made for link previews, or of the original when that size is
 * missing. `undefined` when there is no image.
 */
function getImageUrl(image?: Media | number | null) {
  const path = image && typeof image === 'object' ? image.sizes?.og?.url || image.url : null
  return path ? new URL(path, process.env.NEXT_PUBLIC_SERVER_URL).href : undefined
}

/**
 * Adds the site name to a page title.
 *
 * @param title - The title from the page's SEO tab. The admin may have added the site name already.
 * @returns The title with the site name once, or only the site name when there is no title.
 */
function getTitle(title?: string | null) {
  if (!title) return siteName
  return title.endsWith(siteName) ? title : `${title} | ${siteName}`
}

/**
 * Builds the metadata of a page written in the CMS from its SEO tab: the browser tab title, the
 * description for search engines and the preview shown when the link is shared.
 *
 * @param doc - The page, or `null` when it does not exist.
 * @returns The metadata for Next.js. The link preview uses the site defaults for missing details.
 * Without a page it is only the title of the 404 page.
 *
 * @example
 * export async function generateMetadata(): Promise<Metadata> {
 *   return generateMeta(await getPageByPath('about-us'))
 * }
 */
export function generateMeta(doc: Pick<Page, 'path' | 'meta'> | null): Metadata {
  if (!doc) return { title: getTitle('Page not found') }

  const title = getTitle(doc.meta?.title)
  const description = doc.meta?.description || undefined
  const image = getImageUrl(doc.meta?.image)

  return {
    title,
    description,
    openGraph: mergeOpenGraph({
      title,
      ...(description && { description }),
      ...(image && { images: [{ url: image }] }),
      ...(doc.path && { url: `/${doc.path}` }),
    }),
  }
}
