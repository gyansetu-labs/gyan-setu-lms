import React from 'react'

import { ResourceTypePicker } from '@/components/site/study-pickers'
import type { Program } from '@/payload-types'
import { getSubjects } from '@/shared/lib/subject'

/** Links to the sections of `ResourceGroups` below. */
export function ResourceTypeSection({ program }: { program: Program }) {
  return (
    <section aria-labelledby="pick-title">
      <div className="container py-12 sm:py-16">
        <h2
          id="pick-title"
          className="mb-6 font-display text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl"
        >
          What do you need?
        </h2>
        <ResourceTypePicker
          label="Resource sections"
          hrefPrefix="#"
          subjects={getSubjects(program)}
        />
      </div>
    </section>
  )
}
