import * as tabler from '@tabler/icons-react'

const icons = tabler as unknown as Record<string, tabler.TablerIcon | undefined>

/**
 * The Tabler icon with this name, e.g. "square-root-2" gives IconSquareRoot2.
 * Loads every icon, so use it in server code only.
 */
export const findIcon = (name: string) =>
  icons[`Icon${name.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase())}`]
