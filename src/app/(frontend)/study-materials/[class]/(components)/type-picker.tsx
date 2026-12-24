import {
  IconBook2,
  IconFileText,
  IconFileUnknown,
  IconListCheck,
  IconPencil,
  IconTable,
} from '@tabler/icons-react'
import React from 'react'

import { Picker } from '@/components/site/picker'

export function TypePicker() {
  return (
    <section aria-labelledby="pick-title">
      <div className="container py-12 sm:py-16">
        <h2
          id="pick-title"
          className="mb-6 font-display text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl"
        >
          What do you need?
        </h2>
        <Picker
          label="Resource sections"
          items={[
            { title: 'Syllabus', icon: IconListCheck, href: '#syllabus' },
            { title: 'Past questions', icon: IconFileUnknown, href: '#past-questions' },
            { title: 'Specification grid', icon: IconTable, href: '#specification-grid' },
            { title: 'Model questions', icon: IconPencil, href: '#model-questions' },
            { title: 'Textbook PDF', icon: IconBook2, href: '#textbook-pdf' },
            { title: 'Chapter-wise notes', icon: IconFileText, href: '#chapter-wise-notes' },
          ]}
        />
      </div>
    </section>
  )
}
