'use client'

import { IconDownload, IconExternalLink, IconZoomIn, IconZoomOut } from '@tabler/icons-react'
import React, { useEffect, useState } from 'react'
import { useInView, useOnInView } from 'react-intersection-observer'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { progressMilestones, track } from '@/shared/lib-dom/analytics'
import { getDownloadUrl } from '@/shared/lib/get-media-url'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

/** The zoom buttons go through these sizes. At 1 a page is as wide as the viewer. */
const zoomLevels = [0.5, 0.75, 1, 1.5, 2, 2.5, 3]

type PdfPageProps = { number: number; width: number; ratio: number; root: HTMLElement | null }

/** Draws the page only while it is near the visible part, so long textbooks stay light on phones. */
function PdfPage({ number, width, ratio, root }: PdfPageProps) {
  const { ref, inView } = useInView({ root, rootMargin: '100% 0px' })

  return (
    <div
      ref={ref}
      data-page={number}
      className="mx-auto border-b border-border last:border-b-0"
      style={{ width, minHeight: width * ratio }}
    >
      {inView && <Page pageNumber={number} width={width} loading="" />}
    </div>
  )
}

type Props = { url: string; title: string }

export function PdfDocument({ url, title }: Props) {
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(0)
  const [level, setLevel] = useState(zoomLevels.indexOf(1))
  const zoom = zoomLevels[level]!
  const preview = useOnInView(
    (visible) => {
      if (visible) track('pdf_preview_visible', { reader_type: 'pdfjs' })
    },
    { threshold: 0.25, triggerOnce: true },
  )
  const [progress] = useState(() =>
    progressMilestones((page_percent) => track('pdf_progress', { page_percent })),
  )
  const changeZoom = (next: number) => {
    track('pdf_zoom', { zoom_percent: zoomLevels[next]! * 100 })
    setLevel(next)
  }
  const [page, setPage] = useState(1)
  const [pdf, setPdf] = useState({ pageCount: 0, ratio: Math.SQRT2 })

  useEffect(() => {
    if (!viewport) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry!.contentRect.width)))
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [viewport])

  // The page at the middle of the visible part is the current one.
  const updatePage = () => {
    const middle = viewport!.getBoundingClientRect().top + viewport!.clientHeight / 2
    const pages = [...viewport!.querySelectorAll('[data-page]')]
    const current = pages.filter((el) => el.getBoundingClientRect().top <= middle).length || 1
    setPage(current)
    progress(current, pdf.pageCount)
  }

  return (
    <section
      ref={preview}
      aria-label={title}
      className="overflow-hidden rounded-lg border border-border"
    >
      <div
        data-pdf-toolbar
        className="flex items-center justify-between gap-4 border-b border-border bg-muted p-2 pl-4"
      >
        <p className="text-base tabular-nums">
          {pdf.pageCount > 0 && `${page} / ${pdf.pageCount}`}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Zoom out"
            disabled={level === 0}
            onClick={() => changeZoom(level - 1)}
          >
            <IconZoomOut aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Zoom in"
            disabled={level === zoomLevels.length - 1}
            onClick={() => changeZoom(level + 1)}
          >
            <IconZoomIn aria-hidden />
          </Button>
          <Button asChild variant="ghost" size="icon">
            <a href={getDownloadUrl(url)} download aria-label={`Download ${title}`}>
              <IconDownload aria-hidden />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${title} in a new tab`}
            >
              <IconExternalLink aria-hidden />
            </a>
          </Button>
        </div>
      </div>
      <div
        ref={setViewport}
        tabIndex={0}
        role="group"
        aria-label={`${title}, all pages`}
        onScroll={updatePage}
        className="max-h-[80svh] overflow-auto [scrollbar-gutter:stable]"
      >
        <Document
          file={url}
          // Otherwise each new page reloads the viewer, and a missing file takes down the whole page.
          suspense={false}
          loading={<Skeleton className="aspect-[1/1.414] w-full" />}
          error={
            <p className="p-8 text-center text-muted-foreground">
              This PDF could not be shown here. Download it or open it in a new tab.
            </p>
          }
          onLoadError={() => track('pdf_preview_error')}
          onLoadSuccess={async (file) => {
            const { width: w, height: h } = (await file.getPage(1)).getViewport({ scale: 1 })
            track('pdf_ready', { page_count: file.numPages })
            setPdf({ pageCount: file.numPages, ratio: h / w })
          }}
          onItemClick={({ pageNumber }) =>
            viewport?.querySelector(`[data-page="${pageNumber}"]`)?.scrollIntoView()
          }
        >
          {width > 0 &&
            Array.from({ length: pdf.pageCount }, (_, index) => (
              <PdfPage
                key={index}
                number={index + 1}
                width={width * zoom}
                ratio={pdf.ratio}
                root={viewport}
              />
            ))}
        </Document>
      </div>
    </section>
  )
}
