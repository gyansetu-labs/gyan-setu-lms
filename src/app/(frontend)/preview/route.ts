import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { getPayload } from 'payload'
import { getSafeRedirect } from 'payload/shared'

/**
 * Turns preview on and opens a page with its unpublished changes. The Preview button and the live
 * preview in the admin use this address, which `generatePreviewPath` builds.
 *
 * @param request - The request, with the page in `path` and the secret in `previewSecret`.
 * @returns A redirect to the page. An error when the secret is wrong, the visitor is not signed in,
 * or the path is not a page of this site.
 *
 * @example
 * // GET /preview?path=%2Fclass-10%2Ffaq&previewSecret=…
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const notAllowed = () => new Response('You are not allowed to preview this page', { status: 403 })

  if (searchParams.get('previewSecret') !== process.env.PREVIEW_SECRET) return notAllowed()

  const path = getSafeRedirect({ redirectTo: searchParams.get('path') ?? '', fallbackTo: '' })
  if (!path) return new Response('Only pages of this site can be previewed', { status: 400 })

  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers: request.headers })
  const draft = await draftMode()

  if (!user) {
    draft.disable()
    return notAllowed()
  }

  draft.enable()
  redirect(path)
}
