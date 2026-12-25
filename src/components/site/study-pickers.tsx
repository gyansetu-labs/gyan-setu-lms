import {
  IconBook,
  IconBook2,
  IconFileUnknown,
  IconListCheck,
  IconPencil,
  IconTable,
  type TablerIcon,
} from '@tabler/icons-react'
import React from 'react'

import type { Program } from '@/payload-types'
import { findIcon } from '@/shared/lib/find-icon'
import { resourceTypes } from '@/shared/lib/resource-types'
import { getSubjectPath, getSubjects } from '@/shared/lib/subject'

import { Picker } from './picker'

const resourceTypeIcons: Record<string, TablerIcon> = {
  syllabus: IconListCheck,
  'past-papers': IconFileUnknown,
  'specification-grid': IconTable,
  'model-questions': IconPencil,
  textbook: IconBook2,
}

type ResourceTypePickerProps = {
  label: string
  /** What comes before the path of each type, such as `/class-10/science/` or `#`. */
  hrefPrefix: string
}

/** Links to every type of study material. */
export function ResourceTypePicker({ label, hrefPrefix }: ResourceTypePickerProps) {
  return (
    <Picker
      label={label}
      items={resourceTypes.map(({ title, path }) => ({
        title,
        icon: resourceTypeIcons[path] ?? IconBook,
        href: `${hrefPrefix}${path}`,
      }))}
    />
  )
}

/** Links to every subject of a program. */
export function SubjectPicker({ program }: { program: Program }) {
  return (
    <Picker
      label="Subjects"
      items={getSubjects(program).map((subject) => ({
        title: subject.title,
        icon: findIcon(subject.icon ?? '') ?? IconBook,
        href: getSubjectPath(program, subject),
      }))}
    />
  )
}
