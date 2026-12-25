import React from 'react'

import { studyClass, studyHref } from '@/components/site/data'
import { Reveal } from '@/components/site/reveal'
import { SectionTitle } from '@/components/site/section-title'
import { ResourceTypePicker } from '@/components/site/study-pickers'
import { getProgramBySlug } from '@/server/modules/programs/action'
import { getSubjects } from '@/shared/lib/subject'

export async function StudyMaterials() {
  const program = await getProgramBySlug(studyClass)

  return (
    <section aria-labelledby="study-materials-title">
      <Reveal className="container py-12 sm:py-24">
        <SectionTitle id="study-materials-title">Study materials</SectionTitle>
        <p className="mt-3 mb-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Everything you need for Class 10 (SEE), in one place.
        </p>
        <ResourceTypePicker
          label="Study materials"
          hrefPrefix={`${studyHref}#`}
          subjects={program ? getSubjects(program) : []}
        />
      </Reveal>
    </section>
  )
}
