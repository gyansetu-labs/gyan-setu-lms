// Pure helpers shared by the education collections and routes (no Payload imports, so they're unit-testable).

export const toSlug = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const isSlug = (s: unknown) => typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)

/** Accepts a bare 11-char ID or any common YouTube URL; returns the ID, or the input unchanged if none found. */
export const extractYouTubeId = (input: unknown) => {
  if (typeof input !== 'string') return input
  const s = input.trim()
  if (/^[\w-]{11}$/.test(s)) return s
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/)
  return m ? m[1] : s
}

export const isYouTubeId = (s: unknown) => typeof s === 'string' && /^[\w-]{11}$/.test(s)

/** Groups lessons by chapter in order of first appearance; lessons without a chapter go to a trailing "More lessons" group. */
type ChapterRef = { id: number | string; title: string } | number | string | null | undefined

export function groupLessons<L extends { chapter?: ChapterRef }>(lessons: L[]) {
  const groups = new Map<string, { title: string; lessons: L[] }>()
  for (const lesson of lessons) {
    const ch = typeof lesson.chapter === 'object' ? lesson.chapter : null
    const key = ch ? String(ch.id) : '_none'
    if (!groups.has(key)) groups.set(key, { title: ch ? ch.title : 'More lessons', lessons: [] })
    groups.get(key)!.lessons.push(lesson)
  }
  const none = groups.get('_none')
  groups.delete('_none')
  return [...groups.values(), ...(none ? [none] : [])]
}
