import {
  IconBook,
  IconBook2,
  IconFileUnknown,
  IconListCheck,
  IconTable,
  type TablerIcon,
} from '@tabler/icons-react'
import React from 'react'

import type { Program, Subject } from '@/payload-types'
import { getAllResources } from '@/server/modules/resources/action'
import { findIcon } from '@/shared/lib/find-icon'
import { getAvailableTypes } from '@/shared/lib/resource-types'
import { getSubjectPath, getSubjects } from '@/shared/lib/subject'

import { Picker } from './picker'

const resourceTypeIcons: Record<string, TablerIcon> = {
  syllabus: IconListCheck,
  'past-papers': IconFileUnknown,
  'specification-grid': IconTable,
  textbook: IconBook2,
}

type ResourceTypePickerProps = {
  label: string
  /** What comes before the path of each type, such as `/class-10/science/` or `#`. */
  hrefPrefix: string
  /** Types without a resource in any of these subjects are left out. */
  subjects: Subject[]
}

/** Links to every type of study material that the subjects have. */
export async function ResourceTypePicker({ label, hrefPrefix, subjects }: ResourceTypePickerProps) {
  const types = getAvailableTypes(await getAllResources(), subjects)

  return (
    <Picker
      label={label}
      items={types.map(({ title, path }) => ({
        title,
        icon: resourceTypeIcons[path] ?? IconBook,
        href: `${hrefPrefix}${path}`,
      }))}
    />
  )
}

/** Links to every subject of a program that has study material. */
export async function SubjectPicker({ program }: { program: Program }) {
  const resources = await getAllResources()
  const subjects = getSubjects(program).filter(
    (subject) => getAvailableTypes(resources, [subject]).length > 0,
  )

  return (
    <Picker
      label="Subjects"
      items={subjects.map((subject) => ({
        title: subject.title,
        icon: findIcon(subject.icon ?? '') ?? IconBook,
        href: getSubjectPath(program, subject),
      }))}
    />
  )
}
