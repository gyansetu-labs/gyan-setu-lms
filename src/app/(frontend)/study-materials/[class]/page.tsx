import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import studentsStudying from '@/assets/illustrations/students-studying.svg'
import { PageHero } from '@/components/site/page-hero'
import { getAllPrograms, getProgramBySlug } from '@/server/modules/programs/action'
import { generateMeta } from '@/shared/lib/og'

import { ResourceGroups } from './(components)/resource-groups'
import { SubjectPicker } from './(components)/subject-picker'
import { TypePicker } from './(components)/type-picker'

type Args = { params: Promise<{ class: string }> }

export const revalidate = 600

// Every class in the CMS is built ahead of time. One added later is built on its first visit.
export async function generateStaticParams() {
  const programs = await getAllPrograms()
  return programs.map(({ slug }) => ({ class: slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const program = await getProgramBySlug((await params).class)
  if (!program) return generateMeta(null)

  return {
    title: `${program.title} study materials | Gyan Setu`,
    description: `Study materials for ${program.title}: past questions, specification grids, textbooks, syllabus and model questions, all in one place.`,
  }
}

export default async function ClassStudyPage({ params }: Args) {
  const program = await getProgramBySlug((await params).class)
  if (!program) notFound()

  const subjects = (program.subjects ?? []).filter((s) => typeof s === 'object')

  return (
    <main>
      <PageHero
        eyebrow="Study materials"
        title={program.title}
        description="Past questions, specification grids, model questions and textbooks, all in one place."
        illustration={studentsStudying}
        alt="Two students studying with books and past papers"
      />
      <TypePicker />
      <SubjectPicker classSlug={program.slug} subjects={subjects} />
      <ResourceGroups classSlug={program.slug} subjects={subjects} />
    </main>
  )
}
