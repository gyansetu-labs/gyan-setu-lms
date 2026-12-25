/**
 * Gets the video ID from a YouTube link, so editors can paste either a link or an ID.
 * Supports `watch`, `youtu.be`, `embed`, `shorts` and `live` links.
 *
 * @param input - A YouTube link or an 11-character video ID.
 * @returns The video ID. If there is none, returns the text with outer spaces removed,
 * and any value that is not text unchanged.
 *
 * @example
 * extractYouTubeId('https://youtu.be/jNQXAC9IVRw?si=abc') // 'jNQXAC9IVRw'
 */
export const extractYouTubeId = (input: unknown) => {
  if (typeof input !== 'string') return input
  const s = input.trim()
  if (/^[\w-]{11}$/.test(s)) return s
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/)
  return m ? m[1] : s
}

/**
 * Checks that a value looks like a YouTube video ID: exactly 11 letters, numbers, dashes or
 * underscores. It does not check that the video exists. For links, use `extractYouTubeId` first.
 *
 * @param s - The value to check.
 * @returns `true` when the value has the shape of a video ID.
 *
 * @example
 * isYouTubeId('jNQXAC9IVRw') // true
 * isYouTubeId('https://youtu.be/jNQXAC9IVRw') // false
 */
export const isYouTubeId = (s: unknown) => typeof s === 'string' && /^[\w-]{11}$/.test(s)
