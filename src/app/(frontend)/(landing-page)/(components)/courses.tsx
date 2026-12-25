import { IconBook } from '@tabler/icons-react'
import Link from 'next/link'
import React from 'react'

import { SectionTitle } from '@/components/site/section-title'
import { Badge } from '@/components/ui/badge'
import { Item, ItemContent, ItemMedia } from '@/components/ui/item'
import type { Program } from '@/payload-types'
import { findIcon } from '@/shared/lib/find-icon'
import { cn } from '@/shared/lib/ui'

export function Courses({ program }: { program: Program }) {
  const subjects = (program.subjects ?? []).filter((s) => typeof s === 'object')

  return (
    <section
      id="courses"
      aria-labelledby="courses-title"
      className="scroll-mt-16 bg-muted lg:scroll-mt-20"
    >
      <div className="container py-12 sm:py-24">
        <SectionTitle id="courses-title">Courses available</SectionTitle>
        <ul className="mt-6 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {subjects.map(({ id, slug, title, description, icon }, index) => {
            const Icon = findIcon(icon ?? '') ?? IconBook

            return (
              <li key={id}>
                <Item
                  asChild
                  variant="outline"
                  className="h-full flex-nowrap items-stretch gap-0 overflow-hidden bg-card p-0 hover:border-primary sm:flex-col [a]:hover:bg-card"
                >
                  <Link href={`/${program.slug}/${slug}`}>
                    <ItemMedia
                      className={cn(
                        'w-28 text-primary-foreground sm:h-40 sm:w-full',
                        index % 2 ? 'bg-ink' : 'bg-primary',
                      )}
                    >
                      <Icon aria-hidden stroke={1} className="size-12 sm:size-16" />
                    </ItemMedia>
                    <ItemContent className="min-w-0 gap-1 p-4 text-base sm:p-6">
                      <span className="text-primary">{program.title}</span>
                      <h3 className="text-lg leading-snug font-bold text-ink sm:text-xl">
                        {title}
                      </h3>
                      {description && <p className="text-muted-foreground">{description}</p>}
                    </ItemContent>
                  </Link>
                </Item>
              </li>
            )
          })}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <h3 className="text-lg font-bold text-ink">Coming next</h3>
          <ul className="flex flex-wrap gap-2 sm:gap-3">
            {['NEB 11 and 12', 'IOE entrance', 'CEE entrance', 'Nursery to Class 9'].map(
              (course) => (
                <li key={course}>
                  <Badge
                    variant="outline"
                    className="h-auto bg-card px-4 py-2 text-base font-normal"
                  >
                    {course}
                  </Badge>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}
