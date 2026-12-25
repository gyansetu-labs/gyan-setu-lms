import type { Metadata } from 'next'
import { draftMode } from 'next/headers'

import { RenderBlocks } from '@/components/blocks/render-blocks'
import { RenderHero } from '@/components/heros/render-hero'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/payload-redirects'
import { getPageByPath } from '@/server/modules/pages/action'
import { generateMeta } from '@/shared/lib/og'

/**
 * Makes the path of a page from the parts of the address. Next.js gives them encoded.
 *
 * @param segments - The parts of the address, such as `['class-10', 'exam-tips']`.
 * @returns The path as it is saved, such as `class-10/exam-tips`.
 */
const joinPath = (segments: string[]) => segments.map(decodeURIComponent).join('/')

/**
 * Builds the metadata of the custom page at an address.
 *
 * @param segments - The parts of the address, such as `['class-10', 'exam-tips']`.
 * @returns The metadata from the page's SEO tab, or the site defaults when there is no page.
 */
export const generateCustomPageMetadata = async (segments: string[]): Promise<Metadata> =>
  generateMeta(await getPageByPath(joinPath(segments)))

/**
 * Shows the page that an editor built in the admin for this address. Routes use it when they have
 * no page of their own. Without one it follows a redirect, or shows the 404 page.
 */
export async function CustomPage({ segments }: { segments: string[] }) {
  const path = joinPath(segments)
  const page = await getPageByPath(path)
  if (!page) return <PayloadRedirects url={`/${path}`} />

  const { isEnabled: draft } = await draftMode()

  return (
    <article className="pt-16 pb-24">
      {/* Redirects also work for addresses that have a page. */}
      <PayloadRedirects disableNotFound url={`/${path}`} />

      {draft && <LivePreviewListener />}

      <RenderHero {...page.hero} />
      <RenderBlocks blocks={page.layout} />
    </article>
  )
}
