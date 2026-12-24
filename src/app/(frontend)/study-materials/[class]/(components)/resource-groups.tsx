import { IconBook } from '@tabler/icons-react'
import Link from 'next/link'
import React from 'react'

import { SectionTitle } from '@/components/site/section-title'
import { Item, ItemContent, ItemMedia } from '@/components/ui/item'
import type { Subject } from '@/payload-types'
import { findIcon } from '@/utilities/findIcon'
import { cn } from '@/utilities/ui'

// Shown in this order. Each id is the target of a link in type-picker.tsx.
// The path is added to the subject page address, for example /class-10/science/syllabus.
const resourceGroups = [
  {
    id: 'syllabus',
    title: 'Syllabus',
    description: 'Every unit and topic in each course.',
    path: '/syllabus',
  },
  {
    id: 'past-questions',
    title: 'Past questions',
    description: 'SEE papers from all 7 provinces. Pick a subject to see its papers.',
    path: '/past-papers',
  },
  {
    id: 'specification-grid',
    title: 'Specification grid',
    description: 'How many marks and which question types each chapter carries.',
    path: '/specification-grid',
  },
  {
    id: 'model-questions',
    title: 'Model questions',
    description: 'Practice sets in the exam format.',
    path: '/model-questions',
  },
  {
    id: 'textbook-pdf',
    title: 'Textbook PDF',
    description: 'The full textbook for each subject.',
    path: '/textbook',
  },
  {
    id: 'chapter-wise-notes',
    title: 'Chapter-wise notes',
    description: 'Short revision notes for every chapter.',
    path: '#chapters',
  },
]

type Props = { classSlug: string; subjects: Subject[] }

export function ResourceGroups({ classSlug, subjects }: Props) {
  return resourceGroups.map(({ id, title, description, path }, index) => {
    // Every other section is a pale band with white cards, instead of white with pale cards.
    const tinted = index % 2 === 1

    return (
      <section
        key={id}
        id={id}
        aria-labelledby={`${id}-title`}
        className={cn('scroll-mt-16 lg:scroll-mt-20', tinted && 'bg-muted')}
      >
        <div className="container py-12 sm:py-20">
          <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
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
                    <Link href={`/${classSlug}/${subject.slug}${path}`}>
                      <ItemMedia className="text-primary">
                        <Icon aria-hidden stroke={1.5} className="size-8" />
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
