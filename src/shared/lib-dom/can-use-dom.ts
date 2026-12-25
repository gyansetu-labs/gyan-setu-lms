/**
 * `true` in the browser and `false` on the server.
 * Check it before using `window` or `document` in code that runs in both places.
 *
 * @example
 * const theme = canUseDOM ? document.documentElement.getAttribute('data-theme') : undefined
 */
export default !!(typeof window !== 'undefined' && window.document && window.document.createElement)
