import type { Metadata } from 'next'

import React from 'react'

import { AdminBar } from '@/components/admin-bar'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/shared/lib/og'
import { draftMode } from 'next/headers'

import { fontVariables } from './fonts'
import './globals.css'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html
      className={fontVariables}
      data-scroll-behavior="smooth"
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link href="/favicon.ico" rel="icon" sizes="any" />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <SiteHeader />
          {/* Keeps the footer down on pages with little content, and while they load. */}
          <div className="min-h-[60vh] grow">{children}</div>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
  },
}
