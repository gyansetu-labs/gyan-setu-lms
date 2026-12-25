import { getServerSideSitemap } from 'next-sitemap'
import { unstable_cache } from 'next/cache'

import { studyHref } from '@/components/site/data'
import { getAllPages } from '@/server/modules/pages/action'

/** The addresses in the sitemap. The list is cached until a page changes. */
const getSitemap = unstable_cache(
  async () => {
    const pages = await getAllPages()
    return [
      { path: studyHref, updatedAt: new Date().toISOString() },
      ...pages.map(({ path, updatedAt }) => ({ path: `/${path}`, updatedAt })),
    ].map(({ path, updatedAt }) => ({
      loc: `${process.env.NEXT_PUBLIC_SERVER_URL}${path}`,
      lastmod: updatedAt,
    }))
  },
  ['pages-sitemap', process.env.NEXT_PUBLIC_SERVER_URL ?? ''],
  { tags: ['pages-sitemap'] },
)

/** Shows the study materials page and every published custom page to search engines. */
export async function GET() {
  return getServerSideSitemap(await getSitemap())
}
