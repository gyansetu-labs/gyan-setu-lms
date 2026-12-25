import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { cn } from '@/shared/lib/ui'

type Props = {
  className?: string
  /** White, for dark backgrounds. */
  inverted?: boolean
}

/** The logo mark with "GyanSetu" over a smaller "Labs", for the header and the footer. */
export function Wordmark({ className, inverted }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 whitespace-nowrap text-ink',
        inverted && 'text-primary-foreground',
        className,
      )}
    >
      <Logo
        alt=""
        width={58}
        className={cn('h-auto w-12 shrink-0 lg:w-14', inverted && 'brightness-0 invert')}
      />
      <span className="grid gap-1 leading-none">
        <span className="text-xl leading-none font-bold lg:text-2xl">GyanSetu</span>
        <span
          className={cn('text-sm leading-none text-muted-foreground', inverted && 'text-current')}
        >
          Labs
        </span>
      </span>
    </span>
  )
}
