import type { Metadata } from 'next'

import React from 'react'

import { getTeamMembers } from '@/server/modules/team-members/action'

import { TeamGroup } from './(components)/team-group'
import { TeamHero } from './(components)/team-hero'

export const metadata: Metadata = {
  title: 'Our team | Gyan Setu',
  description: 'Meet the doctors, engineers and subject experts who teach at Gyan Setu.',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <main>
      <TeamHero />
      <TeamGroup
        id="leadership"
        title="Leadership"
        description="Guiding GyanSetu Labs and its work."
        members={members.filter((m) => m.group === 'leadership')}
      />
      <TeamGroup
        id="experts"
        title="Experts"
        description="Doctors, engineers and teachers who explain each subject and prepare students for the exam."
        members={members.filter((m) => m.group === 'expert')}
        className="bg-muted"
      />
      <TeamGroup
        id="content-team"
        title="Content team"
        description="The people who create and edit our videos and run our social media."
        members={members.filter((m) => m.group === 'content')}
      />
    </main>
  )
}
