import { IconBook } from '@tabler/icons-react'
import React from 'react'

import { Picker } from '@/components/site/picker'
import { SectionTitle } from '@/components/site/section-title'
import type { Subject } from '@/payload-types'
import { findIcon } from '@/shared/lib/find-icon'

type Props = { classSlug: string; subjects: Subject[] }

export function SubjectPicker({ classSlug, subjects }: Props) {
  return (
    <section aria-labelledby="subjects-title" className="bg-muted">
      <div className="container py-12 sm:py-20">
        <SectionTitle id="subjects-title">Study materials by subject</SectionTitle>
        <p className="mt-3 mb-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Pick a subject to see everything for it.
        </p>
        <Picker
          label="Subjects"
          items={subjects.map(({ title, slug, icon }) => ({
            title,
            icon: findIcon(icon ?? '') ?? IconBook,
            href: `/${classSlug}/${slug}`,
          }))}
        />
      </div>
    </section>
  )
}
