import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { cn } from '@/shared/lib/ui'

/** The logo mark with "GyanSetu" over a smaller "Labs", for the header. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-3 whitespace-nowrap', className)}>
      <Logo alt="" width={58} className="h-auto w-12 shrink-0 lg:w-14" />
      <span className="grid gap-1 leading-none">
        <span className="text-xl leading-none font-bold text-ink lg:text-2xl">GyanSetu</span>
        <span className="text-sm leading-none text-muted-foreground">Labs</span>
      </span>
    </span>
  )
}
