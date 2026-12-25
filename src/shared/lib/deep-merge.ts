// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

/**
 * Tells whether a value is an object with keys, not an array or a simple value.
 *
 * @param item - The value to check.
 * @returns `true` for objects, `false` for arrays, functions, text, numbers and `undefined`.
 * `null` also returns `true`, because `typeof null` is `'object'`.
 */
export function isObject(item: unknown): item is object {
  return typeof item === 'object' && !Array.isArray(item)
}

/**
 * Combines two objects, including the objects nested inside them.
 * When both have the same key, the value from `source` wins. Arrays are replaced, not joined.
 *
 * @param target - The starting object. It is not changed.
 * @param source - The values to add or replace. It must not contain `null`.
 * @returns A new object with both combined.
 *
 * @example
 * deepMerge({ name: 'link', admin: { hidden: true } }, { admin: { width: '50%' } })
 * // { name: 'link', admin: { hidden: true, width: '50%' } }
 */
export default function deepMerge<T, R>(target: T, source: R): T {
  const output = { ...target }
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach((key) => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] })
        } else {
          output[key] = deepMerge(target[key], source[key])
        }
      } else {
        Object.assign(output, { [key]: source[key] })
      }
    })
  }

  return output
}
