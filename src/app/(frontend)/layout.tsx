import type { Metadata } from 'next'

import React from 'react'

import { AdminBar } from '@/components/site/admin-bar'
import { Analytics } from '@/components/site/analytics'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/shared/lib/og'
import { draftMode } from 'next/headers'

import { fontVariables } from './fonts'
import './globals.css'

/** Every public page is built ahead of time and made again at most once an hour. */
export const revalidate = 3600

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()
  const container = process.env.NEXT_PUBLIC_GTM_ID?.trim()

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
          <SiteHeader />
          {/* Keeps the footer down on pages with little content, and while they load. */}
          <div className="min-h-[60vh] grow">{children}</div>
          <SiteFooter />
          <AdminBar preview={isEnabled} />
          {process.env.NODE_ENV === 'production' && !isEnabled && container && (
            <Analytics container={container} />
          )}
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
