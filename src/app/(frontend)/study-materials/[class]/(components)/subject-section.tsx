import React from 'react'

import { SectionTitle } from '@/components/site/section-title'
import { SubjectPicker } from '@/components/site/study-pickers'
import type { Program } from '@/payload-types'

export function SubjectSection({ program }: { program: Program }) {
  return (
    <section aria-labelledby="subjects-title" className="bg-muted">
      <div className="container py-12 sm:py-20">
        <SectionTitle id="subjects-title">Study materials by subject</SectionTitle>
        <p className="mt-3 mb-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Pick a subject to see everything for it.
        </p>
        <SubjectPicker program={program} />
      </div>
    </section>
  )
}
