import NextLink from 'next/link'
import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/ui'

export function Link({ className, ...props }: ComponentProps<typeof NextLink>) {
  return (
    <NextLink
      className={cn('underline underline-offset-2 hover:decoration-2', className)}
      {...props}
    />
  )
}
