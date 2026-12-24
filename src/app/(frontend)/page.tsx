import type { Metadata } from 'next'

import React from 'react'

import { FollowUs } from '@/components/site/follow-us'
import { getProgram } from '@/utilities/eduQueries'

import { BridgeBanner } from './(components)/bridge-banner'
import { Contact } from './(components)/contact'
import { Courses } from './(components)/courses'
import { Guidance } from './(components)/guidance'
import { HomeHero } from './(components)/home-hero'
import { StudyMaterials } from './(components)/study-materials'
import { Team } from './(components)/team'
import { WatchLessons } from './(components)/watch-lessons'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'Gyan Setu: Learn for Life. Prepare for Exams.',
  description:
    'Gyan Setu connects school lessons with real life and future careers, and prepares students in Nepal for their exams.',
}

export default async function HomePage() {
  const program = await getProgram('class-10')

  return (
    <main>
      <HomeHero />
      <BridgeBanner />
      {program && <Courses program={program} />}
      <StudyMaterials />
      <WatchLessons />
      <Guidance />
      <Team />
      <FollowUs />
      <Contact />
    </main>
  )
}
