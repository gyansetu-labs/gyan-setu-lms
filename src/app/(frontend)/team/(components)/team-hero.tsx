import React from 'react'

import teamExperts from '@/assets/illustrations/team-experts.svg'
import { PageHero } from '@/components/site/page-hero'

export function TeamHero() {
  return (
    <PageHero
      title="Our team"
      description="Learn from doctors, engineers and subject experts who use these lessons in their own work on a daily basis."
      illustration={teamExperts}
      alt="A doctor, an engineer and a teacher from the team"
    />
  )
}
