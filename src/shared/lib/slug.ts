/**
 * Turns a title into the last part of a web address.
 * The result only has lowercase English letters (`a-z`), numbers (`0-9`) and single dashes.
 * Everything else, including spaces, symbols, emoji and Nepali letters, becomes a dash,
 * and dashes at the start and end are removed.
 *
 * @param s - The text to convert, usually a title.
 * @returns The slug, or an empty string when the text has no English letters or numbers.
 *
 * @example
 * toSlug('Force & Motion') // 'force-motion'
 * toSlug('SEE 2081 नमुना') // 'see-2081'
 */
export const toSlug = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * Checks that a value is a valid slug: lowercase English letters and numbers, with single dashes
 * only between them. Use `toSlug` to make a slug from a title.
 *
 * @param s - The value to check.
 * @returns `true` when the value is a valid slug.
 *
 * @example
 * isSlug('force-motion') // true
 * isSlug('Force Motion') // false
 */
export const isSlug = (s: unknown) => typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)

/**
 * Turns text into the path of a page. Each part between slashes becomes a slug, and empty parts are
 * left out, so there is no slash at the start or end.
 *
 * @param s - The path an editor typed.
 * @returns The path, or an empty string when nothing in it can be used.
 *
 * @example
 * toPath('/Class 10/Exam Tips/') // 'class-10/exam-tips'
 * toPath('About us') // 'about-us'
 */
export const toPath = (s: string) => s.split('/').map(toSlug).filter(Boolean).join('/')
