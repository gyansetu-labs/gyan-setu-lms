'use client'

import { IconBook } from '@tabler/icons-react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { useHideOnScroll } from '@/shared/hooks/use-hide-on-scroll'
import { track } from '@/shared/lib-dom/analytics'
import { cn } from '@/shared/lib/ui'

import { institute, nav, studyHref } from './data'
import { Wordmark } from './wordmark'

const newTab = { target: '_blank', rel: 'noopener noreferrer' }

export function SiteHeader() {
  const pathname = usePathname()

  // Remounting on navigation closes the phone menu.
  return <HeaderBar key={pathname} pathname={pathname} />
}

function HeaderBar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const hidden = useHideOnScroll()

  // The most specific match wins, so only one link is ever marked.
  const active = nav
    .flatMap(({ href }) => href ?? [])
    .filter((href) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0]
  const studying = pathname.startsWith('/study-materials/')

  return (
    <Collapsible
      open={open}
      onOpenChange={(next) => {
        if (next) track('menu_open')
        setOpen(next)
      }}
      asChild
    >
      <header
        className={cn(
          'sticky top-0 z-30 border-b border-border bg-background transition-transform duration-300 ease-enter motion-reduce:transition-none',
          // Moving to a link inside it with the keyboard brings it back.
          hidden && !open && 'not-has-focus-visible:-translate-y-full',
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link
            href="/"
            aria-label={`${institute.brand} home`}
            className="flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Wordmark />
          </Link>

          <div className="hidden items-center gap-4 lg:flex">
            <NavigationMenu aria-label="Main" viewport={false}>
              <NavigationMenuList>
                {nav.map((item) => (
                  <NavigationMenuItem key={item.label}>
                    {item.href ? (
                      <NavigationMenuLink
                        asChild
                        active={item.href === active}
                        className="px-3 whitespace-nowrap decoration-2 underline-offset-8 hover:bg-transparent hover:text-primary hover:underline focus:bg-transparent aria-[current=page]:text-primary"
                      >
                        <Link href={item.href} {...(item.external && newTab)}>
                          {item.label}
                        </Link>
                      </NavigationMenuLink>
                    ) : (
                      <Button disabled variant="ghost" className="border-0 px-3 font-normal">
                        {item.label}
                      </Button>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
            <Button asChild size="lg" className="h-12 px-6 pb-0.5 text-base font-bold">
              <Link href={studyHref} aria-current={studying ? 'page' : undefined}>
                <IconBook className="size-5 translate-y-px" />
                Let’s study
              </Link>
            </Button>
          </div>

          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="group -mr-2 size-11 text-ink hover:bg-transparent hover:text-primary aria-expanded:bg-transparent lg:hidden"
              aria-label="Toggle menu"
            >
              <Menu className="size-6 group-aria-expanded:hidden" />
              <X className="hidden size-6 group-aria-expanded:block" />
            </Button>
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent className="overflow-hidden motion-safe:data-open:animate-collapsible-down motion-safe:data-closed:animate-collapsible-up lg:hidden">
          <nav
            aria-label="Main"
            className="container max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border pb-4"
          >
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.label} className="border-b border-rule">
                  {item.href ? (
                    <Link
                      href={item.href}
                      {...(item.external && newTab)}
                      // A link to the current page does not change the path, so close the menu here too.
                      onClick={() => setOpen(false)}
                      aria-current={item.href === active ? 'page' : undefined}
                      className="block py-3 text-lg font-medium text-foreground decoration-2 underline-offset-8 hover:text-primary hover:underline aria-[current=page]:font-bold aria-[current=page]:text-ink"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <Button
                      disabled
                      variant="ghost"
                      className="h-auto w-full justify-start border-0 px-0 py-3 text-lg font-medium"
                    >
                      {item.label}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-4 h-12 w-full pb-0.5 text-base font-bold">
              <Link
                href={studyHref}
                aria-current={studying ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <IconBook className="size-5 translate-y-px" />
                Let’s study
              </Link>
            </Button>
          </nav>
        </CollapsibleContent>
      </header>
    </Collapsible>
  )
}
