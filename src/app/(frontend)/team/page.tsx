import type { Metadata } from 'next'

import React from 'react'

import { leadership, subjectExperts } from '@/components/site/team-members'

import { TeamGroup } from './(components)/team-group'
import { TeamHero } from './(components)/team-hero'

export const metadata: Metadata = {
  title: 'Our team | Gyan Setu',
  description: 'Meet the doctors, engineers and subject experts who teach at Gyan Setu.',
}

export default function TeamPage() {
  return (
    <main>
      <TeamHero />
      <TeamGroup
        id="leadership"
        title="Leadership"
        description="Guiding GyanSetu Labs and its work."
        members={leadership}
      />
      <TeamGroup
        id="experts"
        title="Subject experts"
        description="Doctors, engineers and teachers who explain each subject and prepare students for the exam."
        members={subjectExperts}
        className="bg-muted"
      />
    </main>
  )
}
