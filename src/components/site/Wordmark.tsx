import { cn } from '@/utilities/ui'
import React from 'react'

import { institute } from './data'

/** The institute's name in Devanagari, with the English name beneath it. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span lang="ne" className="font-display text-[1.375rem] font-extrabold text-ink">
        {institute.nameNepali}
      </span>
      <span className="mt-1 text-[0.8125rem] font-medium tracking-wide text-muted-foreground">{institute.name}</span>
    </span>
  )
}
