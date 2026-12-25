import { Button } from '@/components/ui/button'
import { cn } from '@/shared/lib/ui'
import Link from 'next/link'
import React from 'react'

import { getDocumentHref, type DocumentReference } from '@/shared/lib/get-document-href'

type ButtonProps = React.ComponentProps<typeof Button>

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  reference?: DocumentReference | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
}

/** A link or button that an editor added in the CMS. It shows nothing when it leads nowhere. */
export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    url,
  } = props

  const href = type === 'reference' ? getDocumentHref(reference) : url

  if (!href) return null

  const size = appearance === 'link' ? null : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link className={cn(className)} href={href} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    </Button>
  )
}
