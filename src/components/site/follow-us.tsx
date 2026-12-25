import React from 'react'

import { Item, ItemMedia } from '@/components/ui/item'
import { cn } from '@/shared/lib/ui'

import { socials } from './data'
import { Reveal } from './reveal'
import { SectionTitle } from './section-title'

export function FollowUs() {
  return (
    <section
      id="follow"
      aria-labelledby="follow-title"
      className="scroll-mt-16 bg-accent lg:scroll-mt-20"
    >
      <Reveal className="container py-12 sm:py-24">
        <SectionTitle id="follow-title">Follow us on</SectionTitle>
        <ul className="mt-6 grid gap-4 sm:mt-10 md:grid-cols-5">
          {socials.map(({ icon: Icon, network, handle, href }) => {
            const content = (
              <>
                <ItemMedia>
                  <Icon
                    aria-hidden
                    stroke={1.5}
                    className={cn(
                      'size-8',
                      href && 'transition-transform duration-200 group-hover/item:-translate-y-0.5',
                    )}
                  />
                </ItemMedia>
                <span className="text-base font-bold wrap-anywhere md:text-center md:text-sm lg:text-base">
                  {handle}
                  <span className="sr-only"> on {network}</span>
                </span>
              </>
            )
            return (
              <li key={network}>
                <Item
                  asChild
                  className={cn(
                    'h-full gap-4 bg-card px-5 py-4 text-ink md:flex-col md:justify-center md:px-1 md:py-8',
                    href && 'hover:text-primary',
                  )}
                >
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    <div>{content}</div>
                  )}
                </Item>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}
