import * as tabler from '@tabler/icons-react'

import canUseDOM from '@/shared/lib-dom/can-use-dom'

const icons = tabler as unknown as Record<string, tabler.TablerIcon | undefined>

/**
 * Finds a Tabler icon by its name, for icons chosen in the CMS.
 *
 * **Never use this on the client side.** It loads the whole icon library (about 5.8 MB), and in a
 * `'use client'` component every visitor would download it. Call it in a server component and pass
 * down the rendered icon. When you already know the icon, import it from `@tabler/icons-react`.
 *
 * @param name - The icon name from tabler.io/icons, such as `flask` or `square-root-2`.
 * @returns The icon component, or `undefined` when no icon has that name.
 * @throws If it is called in the browser.
 *
 * @example
 * const Icon = findIcon('square-root-2') ?? IconBook // IconSquareRoot2
 */
export const findIcon = (name: string) => {
  if (canUseDOM) {
    throw new Error(
      'findIcon loads every Tabler icon, so never use it on the client side. Call it in a server component and pass down the rendered icon.',
    )
  }

  return icons[
    `Icon${name.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase())}`
  ]
}
