/**
 * Builds the address of an image or video uploaded in the CMS.
 * Adding the time the file was last updated gives a replaced file a new address, so visitors see
 * the new version instead of an old saved copy.
 *
 * Files on the CDN keep its domain, which `remotePatterns` in `next.config.ts` allows. In local
 * development addresses such as `/api/media/file/photo.webp` stay without a domain, because Next.js
 * does not fetch images from private IPs.
 *
 * @param url - The file's address from the CMS.
 * @param cacheTag - Text that changes when the file does, usually its `updatedAt`.
 * @returns The address, with the cache tag at the end if there is one. Empty when there is no file.
 *
 * @example
 * getMediaUrl(photo.url, photo.updatedAt)
 * // '/api/media/file/photo.webp?2026-12-24T19%3A16%3A19.784Z'
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  if (cacheTag && cacheTag !== '') {
    cacheTag = encodeURIComponent(cacheTag)
  }

  return cacheTag ? `${url}?${cacheTag}` : url
}

/**
 * Builds the address that saves a file to the visitor's device instead of opening it.
 * The browser ignores the `download` attribute of a link to another domain, so the CDN has a rule
 * that sends PDFs as a download when the address ends with `?download=1`.
 *
 * @param url - The file's address from the CMS.
 * @returns The address for the download link.
 *
 * @example
 * getDownloadUrl('https://cdn.example.com/notes.pdf')
 * // 'https://cdn.example.com/notes.pdf?download=1'
 */
export const getDownloadUrl = (url: string): string => `${url}?download=1`
