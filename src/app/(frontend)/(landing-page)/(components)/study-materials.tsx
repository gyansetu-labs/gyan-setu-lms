import React from 'react'

import { studyHref } from '@/components/site/data'
import { Reveal } from '@/components/site/reveal'
import { SectionTitle } from '@/components/site/section-title'
import { ResourceTypePicker } from '@/components/site/study-pickers'

export function StudyMaterials() {
  return (
    <section aria-labelledby="study-materials-title">
      <Reveal className="container py-12 sm:py-24">
        <SectionTitle id="study-materials-title">Study materials</SectionTitle>
        <p className="mt-3 mb-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Everything you need for Class 10 (SEE), in one place.
        </p>
        <ResourceTypePicker label="Study materials" hrefPrefix={`${studyHref}#`} />
      </Reveal>
    </section>
  )
}
