'use client'

import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/utilities/ui'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { nav } from './data'
import { Wordmark } from './Wordmark'

export function SiteHeader() {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Collapsible key={pathname} asChild>
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="container flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Gyan Setu home"
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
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
                  isActive(item.href) &&
                    'text-ink underline decoration-margin decoration-2 underline-offset-[0.6rem]',
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild size="lg" className="ml-3">
              <Link href="/class-10/science">Start studying</Link>
            </Button>
          </nav>

          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="group -mr-2 text-ink md:hidden"
              aria-label="Toggle menu"
            >
              <Menu className="size-6 group-aria-expanded:hidden" />
              <X className="hidden size-6 group-aria-expanded:block" />
            </Button>
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent asChild>
          <nav aria-label="Main" className="container border-t border-border pb-4 md:hidden">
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
            <Button asChild size="lg" className="mt-4 w-full">
              <Link href="/class-10/science">Start studying</Link>
            </Button>
          </nav>
        </CollapsibleContent>
      </header>
    </Collapsible>
  )
}
