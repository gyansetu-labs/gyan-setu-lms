import Link from 'next/link'
import React from 'react'

import { SectionTitle } from '@/components/site/section-title'
import { TeamMemberItem } from '@/components/site/team-member-item'
import { Button } from '@/components/ui/button'
import { getTeamMembers } from '@/server/modules/team-members/action'

export async function Team() {
  const members = await getTeamMembers(4)
  if (!members.length) return null

  return (
    <section aria-labelledby="team-title">
      <div className="container py-12 sm:py-24">
        <SectionTitle id="team-title">Our team</SectionTitle>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Doctors, engineers and subject experts who use these lessons in their own work on a daily
          basis.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4">
          {members.map((member) => (
            <TeamMemberItem key={member.id} member={member} />
          ))}
        </ul>
        <Button
          asChild
          size="lg"
          className="mt-8 h-12 w-full px-6 text-base font-bold sm:mt-10 sm:w-auto"
        >
          <Link href="/team">Meet the team</Link>
        </Button>
      </div>
    </section>
  )
}
