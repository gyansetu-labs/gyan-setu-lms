import React from 'react'

import RichText from '@/components/rich-text'
import { PdfViewer } from '@/components/site/pdf-viewer'
import { Button } from '@/components/ui/button'
import type { Resource } from '@/payload-types'
import { getHeadings } from '@/shared/lib-dom/md'
import { cn } from '@/shared/lib/ui'

import { TableOfContents } from './table-of-contents'

/** The text of a resource, then its file: a PDF opens on the page, other files are downloads. */
export function ResourceContent({ resource }: { resource: Resource }) {
  const { title, content } = resource
  const file = typeof resource.file === 'object' ? resource.file : null
  const isPdf = file?.mimeType === 'application/pdf'
  const headings = content ? getHeadings(content) : []
  if (isPdf) headings.push({ id: 'pdf', text: 'PDF', tag: 'h2' })
  const hasContents = headings.length > 1

  return (
    <div className={cn(hasContents && 'lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16')}>
      {hasContents && <TableOfContents headings={headings} />}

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
  )
}
