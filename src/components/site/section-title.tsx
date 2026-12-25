import React from 'react'

import { cn } from '@/shared/lib/ui'

type Props = { id: string; className?: string; children: React.ReactNode }

export function SectionTitle({ id, className, children }: Props) {
  return (
    <h2
      id={id}
      className={cn(
        'font-display text-3xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-4xl lg:text-5xl',
        className,
      )}
    >
      {children}
    </h2>
  )
}
