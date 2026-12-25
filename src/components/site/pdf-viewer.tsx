'use client'

import dynamic from 'next/dynamic'

import { Skeleton } from '@/components/ui/skeleton'

// PDF.js needs browser features, so the viewer only loads in the browser.
export const PdfViewer = dynamic(() => import('./pdf-document').then((m) => m.PdfDocument), {
  ssr: false,
  loading: () => <Skeleton className="aspect-[1/1.2] w-full" />,
})
