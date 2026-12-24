import {
  IconBook2,
  IconFileText,
  IconFileUnknown,
  IconListCheck,
  IconPencil,
  IconTable,
} from '@tabler/icons-react'
import React from 'react'

import { studyHref } from '@/components/site/data'
import { Picker } from '@/components/site/picker'
import { SectionTitle } from '@/components/site/section-title'

export function StudyMaterials() {
  return (
    <section aria-labelledby="study-materials-title">
      <div className="container py-12 sm:py-24">
        <SectionTitle id="study-materials-title">Study materials</SectionTitle>
        <p className="mt-3 mb-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Everything you need for Class 10 (SEE), in one place.
        </p>
        <Picker
          label="Study materials"
          items={[
            { title: 'Syllabus', icon: IconListCheck, href: `${studyHref}#syllabus` },
            { title: 'Past questions', icon: IconFileUnknown, href: `${studyHref}#past-questions` },
            {
              title: 'Specification grid',
              icon: IconTable,
              href: `${studyHref}#specification-grid`,
            },
            { title: 'Model questions', icon: IconPencil, href: `${studyHref}#model-questions` },
            { title: 'Textbook PDF', icon: IconBook2, href: `${studyHref}#textbook-pdf` },
            {
              title: 'Chapter-wise notes',
              icon: IconFileText,
              href: `${studyHref}#chapter-wise-notes`,
            },
          ]}
        />
      </div>
    </section>
  )
}
