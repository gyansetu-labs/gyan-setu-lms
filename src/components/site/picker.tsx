import type { TablerIcon } from '@tabler/icons-react'
import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'

type PickerItem = { title: string; icon: TablerIcon; href: string }

/** A grid of large links, or a short message when there are none. */
export function Picker({ label, items }: { label: string; items: PickerItem[] }) {
  if (!items.length) {
    return <p className="text-lg text-muted-foreground">Nothing published here yet.</p>
  }

  return (
    <nav aria-label={label}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(({ title, icon: Icon, href }) => (
          <li key={href}>
            <Button
              asChild
              variant="outline"
              className="h-full min-h-28 w-full flex-col gap-3 px-2 py-4 text-center text-base leading-snug font-normal whitespace-normal hover:border-primary hover:bg-background"
            >
              <Link href={href}>
                <Icon
                  aria-hidden
                  stroke={1.5}
                  className="size-8 text-primary transition-transform duration-200 group-hover/button:-translate-y-0.5"
                />
                {title}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
