import React from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import type { Heading } from '@/shared/lib-dom/md'
import { cn } from '@/shared/lib/ui'

/** Links to the headings of the page. It is closed above the text on phones, and beside it on desktops. */
export function TableOfContents({ headings }: { headings: Heading[] }) {
  const links = (
    <ul className="space-y-1">
      {headings.map(({ id, text, tag }, index) => (
        <li key={index}>
          <a
            href={`#${id}`}
            className={cn(
              'block py-1 text-base leading-snug text-muted-foreground no-underline! underline-offset-4 hover:text-primary hover:underline!',
              tag === 'h3' && 'pl-4',
            )}
          >
            {text}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <aside className="mb-10 lg:order-last lg:mb-0">
      <Accordion type="single" collapsible className="rounded-lg lg:hidden">
        <AccordionItem value="contents">
          <AccordionTrigger className="text-base">On this page</AccordionTrigger>
          <AccordionContent>
            <nav aria-label="On this page">{links}</nav>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <nav
        aria-label="On this page"
        className="sticky top-28 hidden max-h-[calc(100svh-9rem)] overflow-y-auto border-l border-border pl-6 lg:block"
      >
        <p className="mb-3 text-lg text-ink">On this page</p>
        {links}
      </nav>
    </aside>
  )
}
