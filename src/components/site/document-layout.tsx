import React from 'react'

import { DocumentHero, type Crumb } from '@/components/site/document-hero'
import { PdfViewer } from '@/components/site/pdf-viewer'
import RichText from '@/components/RichText'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import type { Resource } from '@/payload-types'
import { getHeadings, type Heading } from '@/utilities/getHeadings'
import { cn } from '@/utilities/ui'

type Props = {
  /** Links to the pages above this one. */
  crumbs: Crumb[]
  /** The last step of the breadcrumb. */
  label: string
  resource: Resource
}

/** The page for everything written in the admin: syllabus, specification grid, papers and textbooks. */
export function DocumentLayout({ crumbs, label, resource }: Props) {
  const { title, content } = resource
  const file = typeof resource.file === 'object' ? resource.file : null
  const isPdf = file?.mimeType === 'application/pdf'
  const headings: Heading[] = [
    ...(content ? getHeadings(content) : []),
    ...(isPdf ? [{ id: 'pdf', text: 'PDF', tag: 'h2' }] : []),
  ]
  const hasContents = headings.length > 1

  const contents = (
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
    <main>
      <DocumentHero crumbs={crumbs} label={label} title={resource.title} />

      <div
        className={cn(
          'container py-10 sm:py-14',
          hasContents && 'lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16',
        )}
      >
        {hasContents && (
          <aside className="mb-10 lg:order-last lg:mb-0">
            <Accordion type="single" collapsible className="rounded-lg lg:hidden">
              <AccordionItem value="contents">
                <AccordionTrigger className="text-base">On this page</AccordionTrigger>
                <AccordionContent>
                  <nav aria-label="On this page">{contents}</nav>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <nav
              aria-label="On this page"
              className="sticky top-28 hidden max-h-[calc(100svh-9rem)] overflow-y-auto border-l border-border pl-6 lg:block"
            >
              <p className="mb-3 text-lg text-ink">On this page</p>
              {contents}
            </nav>
          </aside>
        )}

        <article className="min-w-0 space-y-12">
          {content && <RichText data={content} enableGutter={false} className="mx-0" />}
          {file?.url &&
            (isPdf ? (
              <div id="pdf" className="scroll-mt-24 lg:scroll-mt-28">
                <PdfViewer url={file.url} title={file.alt || title} />
              </div>
            ) : (
              <Button asChild variant="outline">
                <a href={file.url} download>
                  Download file
                </a>
              </Button>
            ))}
        </article>
      </div>
    </main>
  )
}
