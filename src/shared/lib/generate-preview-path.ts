import type { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'

import { toPath } from './slug'

/**
 * Builds the address behind the Preview button in the admin, which shows a page before it is
 * published. The address checks the secret and the login, then opens the page in draft mode.
 *
 * It contains `PREVIEW_SECRET`, so use it only in the admin config and never on a public page.
 *
 * @param path - The path of the page.
 * @returns The preview address, or `null` when the page has no path yet.
 *
 * @example
 * generatePreviewPath('class-10/faq') // '/next/preview?path=%2Fclass-10%2Ffaq&previewSecret=…'
 */
export function generatePreviewPath(path?: string | null) {
  const pagePath = toPath(path ?? '')
  if (!pagePath) return null

  const params = new URLSearchParams({
    path: `/${pagePath}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${params}`
}
