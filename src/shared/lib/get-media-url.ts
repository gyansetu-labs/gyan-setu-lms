/**
 * Builds the address of an image or video uploaded in the CMS.
 * Adding the time the file was last updated gives a replaced file a new address, so visitors see
 * the new version instead of an old saved copy.
 *
 * Addresses such as `/api/media/file/photo.webp` stay without a domain, so Next.js treats them as
 * the site's own images. With a domain it would fetch them through `remotePatterns`, which blocks
 * private IPs since Next.js 16.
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
