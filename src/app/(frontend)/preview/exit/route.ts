import { draftMode } from 'next/headers'

/**
 * Turns preview off, so the visitor sees only published content again.
 *
 * @returns An empty response.
 *
 * @example
 * await fetch('/preview/exit')
 */
export async function GET() {
  const draft = await draftMode()
  draft.disable()
  return new Response(null, { status: 204 })
}
