import React from 'react'

import { Reveal } from '@/components/site/reveal'
import { SectionTitle } from '@/components/site/section-title'
import type { TeamMember } from '@/payload-types'
import { cn } from '@/shared/lib/ui'

import { TeamMemberItem } from './team-member-item'

type Props = {
  id: string
  title: string
  description: string
  members: TeamMember[]
  className?: string
}

export function TeamGroup({ id, title, description, members, className }: Props) {
  if (!members.length) return null

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('scroll-mt-20', className)}>
      <Reveal className="container py-12 sm:py-24">
        <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4">
          {members.map((member) => (
            <TeamMemberItem key={member.id} member={member} />
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
