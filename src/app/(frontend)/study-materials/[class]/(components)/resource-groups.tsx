import { IconBook } from '@tabler/icons-react'
import Link from 'next/link'
import React from 'react'

import { SectionTitle } from '@/components/site/section-title'
import { Item, ItemContent, ItemMedia } from '@/components/ui/item'
import type { Program } from '@/payload-types'
import { getAllResources } from '@/server/modules/resources/action'
import { findIcon } from '@/shared/lib/find-icon'
import { getAvailableTypes } from '@/shared/lib/resource-types'
import { getSubjectPath, getSubjects } from '@/shared/lib/subject'
import { cn } from '@/shared/lib/ui'

/** A section for each type of study material, with a link to it for every subject that has it. */
export async function ResourceGroups({ program }: { program: Program }) {
  const resources = await getAllResources()
  const allSubjects = getSubjects(program)

  return getAvailableTypes(resources, allSubjects).map((type, index) => {
    const { path, title, description } = type
    const subjects = allSubjects.filter((subject) =>
      getAvailableTypes(resources, [subject]).includes(type),
    )

    // Every other section is a pale band with white cards, instead of white with pale cards.
    const tinted = index % 2 === 1

    return (
      <section
        key={path}
        id={path}
        aria-labelledby={`${path}-title`}
        className={cn('scroll-mt-16 lg:scroll-mt-20', tinted && 'bg-muted')}
      >
        <div className="container py-12 sm:py-20">
          <SectionTitle id={`${path}-title`}>{title}</SectionTitle>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {subjects.map((subject) => {
              const Icon = findIcon(subject.icon ?? '') ?? IconBook

              return (
                <li key={subject.id}>
                  <Item
                    asChild
                    variant="outline"
                    className={cn(
                      'h-full flex-nowrap gap-4 p-5 hover:border-primary sm:p-6',
                      tinted ? 'bg-card' : 'bg-muted',
                    )}
                  >
                    <Link href={`${getSubjectPath(program, subject)}/${path}`}>
                      <ItemMedia className="text-primary">
                        <Icon
                          aria-hidden
                          stroke={1.5}
                          className="size-8 transition-transform duration-200 group-hover/item:-translate-y-0.5"
                        />
                      </ItemMedia>
                      <ItemContent className="min-w-0 text-lg leading-snug font-normal text-ink">
                        {subject.title}
                      </ItemContent>
                    </Link>
                  </Item>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    )
  })
}
