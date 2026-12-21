'use client'

import { cn } from '@/utilities/ui'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { nav } from './data'
import { Wordmark } from './Wordmark'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Gyan Setu home" className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-[0.9375rem] font-medium text-muted-foreground transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-ink',
                isActive(item.href) && 'text-ink underline decoration-margin decoration-2 underline-offset-[0.6rem]',
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/class-10/science"
            className="press ml-3 rounded-md bg-ink px-4 py-2 text-[0.9375rem] font-semibold text-primary-foreground hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Start studying
          </Link>
        </nav>

        <button
          type="button"
          className="press -mr-2 rounded-md p-2 text-ink md:hidden focus-visible:outline-2 focus-visible:outline-ink"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="container border-t border-border pb-4 md:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className="block py-3 text-lg font-medium text-foreground aria-[current=page]:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/class-10/science"
            className="press mt-4 block rounded-md bg-ink px-4 py-3 text-center font-semibold text-primary-foreground"
          >
            Start studying
          </Link>
        </nav>
      )}
    </header>
  )
}
