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
 * generatePreviewPath('class-10/faq') // '/preview?path=%2Fclass-10%2Ffaq&previewSecret=…'
 */
export function generatePreviewPath(path?: string | null) {
  const pagePath = toPath(path ?? '')
  return pagePath ? previewURL(pagePath) : null
}

/** Routine slugs may contain Nepali characters that the page path cleaner would remove. */
export function generateRoutinePreviewPath(slug?: string | null) {
  return slug ? previewURL(`routines/${encodeURIComponent(slug)}`) : null
}

function previewURL(pagePath: string) {
  const params = new URLSearchParams({
    path: `/${pagePath}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  })

  return `/preview?${params}`
}
