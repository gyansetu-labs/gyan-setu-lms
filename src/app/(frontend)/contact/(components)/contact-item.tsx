'use client'

import { IconCopy } from '@tabler/icons-react'
import React from 'react'
import { toast } from 'sonner'

import { track } from '@/shared/lib-dom/analytics'
import { Item, ItemActions, ItemContent, ItemMedia } from '@/components/ui/item'

const itemClass = 'gap-3 bg-muted p-4 text-left sm:gap-4 sm:p-6'

/** A contact detail. With `copiedMessage`, clicking the card copies the value and shows that message. */
export function ContactItem({
  icon,
  label,
  value,
  copiedMessage,
}: {
  icon: React.ReactNode
  label: string
  value: string
  copiedMessage?: string
}) {
  const content = (
    <>
      <ItemMedia className="text-primary [&_svg]:size-6 sm:[&_svg]:size-8">{icon}</ItemMedia>
      <ItemContent className="min-w-0 gap-0">
        <span className="text-base text-muted-foreground">{label}</span>
        <span className="text-base leading-snug font-bold wrap-anywhere sm:text-lg">{value}</span>
      </ItemContent>
    </>
  )

  if (!copiedMessage) {
    return (
      <Item variant="outline" className={itemClass}>
        {content}
      </Item>
    )
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      track('contact_copy', { method: label.toLowerCase() })
      toast.success(copiedMessage, { id: 'contact-copy' })
    } catch {
      // Browsers block the clipboard on pages served without HTTPS.
      toast.error('Could not copy. Please select the text instead.', { id: 'contact-copy' })
    }
  }

  return (
    <Item
      asChild
      variant="outline"
      className={`${itemClass} cursor-pointer select-text hover:border-primary`}
    >
      <button type="button" onClick={copy}>
        {content}
        <ItemActions>
          <IconCopy aria-hidden className="size-4 text-muted-foreground" />
          <span className="sr-only">Copy</span>
        </ItemActions>
      </button>
    </Item>
  )
}
