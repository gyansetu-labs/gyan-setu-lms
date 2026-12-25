import type { Page } from '@/payload-types'

/** A page chosen in the CMS. Its value is only the id when the page is not loaded. */
export type DocumentReference = {
  relationTo: 'pages'
  value: Pick<Page, 'path'> | string | number
}

/**
 * Finds the address of a page that is linked in the CMS.
 *
 * @param reference - The chosen page. It must be loaded, not only its id.
 * @returns The address, or `null` when there is no page or it has no path yet.
 *
 * @example
 * getDocumentHref({ relationTo: 'pages', value: { path: 'class-10/faq' } }) // '/class-10/faq'
 */
export function getDocumentHref(reference?: DocumentReference | null) {
  const page = reference?.value
  return page && typeof page === 'object' && page.path ? `/${page.path}` : null
}
