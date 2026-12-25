'use client'

import { ThemeProvider } from 'next-themes'
import React from 'react'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'

// The theme script only needs to run in the server HTML. React warns when a script that can run is
// created in the browser, which happens on "not found" pages, so there it is marked as plain data.
const scriptProps = { type: typeof window === 'undefined' ? 'text/javascript' : 'application/json' }

/** Everything the public pages share: the theme, tooltips and toast messages. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // Light only for now. Remove forcedTheme to let visitors choose with ThemeSelector.
    <ThemeProvider
      attribute="data-theme"
      forcedTheme="light"
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      <TooltipProvider>{children}</TooltipProvider>
      <Toaster />
    </ThemeProvider>
  )
}
