import { notFound, redirect } from 'next/navigation'

import { getDocumentHref } from '@/shared/lib/get-document-href'
import { getRedirects } from '@/server/modules/redirects/action'

type Props = {
  /** Shows nothing instead of the 404 page when there is no redirect for the address. */
  disableNotFound?: boolean
  /** The address the visitor opened, such as `/old-page`. */
  url: string
}

/** Sends the visitor to the new address when an editor added a redirect for this one. */
export async function PayloadRedirects({ disableNotFound, url }: Props) {
  const redirects = await getRedirects()
  const to = redirects.find(({ from }) => from === url)?.to
  const href = to?.url || getDocumentHref(to?.reference)

  if (href) redirect(href)
  if (disableNotFound) return null
  notFound()
}
