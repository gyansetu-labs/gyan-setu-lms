import type { Resource, Subject } from '@/payload-types'

type ResourceType = {
  type: Resource['type']
  /** The last part of the address, for example /class-10/science/past-papers. */
  path: string
  /** The name in menus and section titles. */
  title: string
  /** The name on its own page. */
  label: string
  description: string
}

/** The resource types that the site shows, in the order of the menus. */
export const resourceTypes: ResourceType[] = [
  {
    type: 'syllabus',
    path: 'syllabus',
    title: 'Syllabus',
    label: 'Syllabus',
    description: 'Every unit and topic in each course.',
  },
  {
    type: 'past_paper',
    path: 'past-papers',
    title: 'Past questions',
    label: 'Past papers',
    description: 'SEE papers from all 7 provinces. Pick a subject to see its papers.',
  },
  {
    type: 'spec_grid',
    path: 'specification-grid',
    title: 'Specification grid',
    label: 'Specification grid',
    description: 'How many marks and which question types each chapter carries.',
  },
  {
    type: 'textbook',
    path: 'textbook',
    title: 'Textbook PDF',
    label: 'Textbook',
    description: 'The full textbook for each subject.',
  },
]

/**
 * Finds a resource type by the last part of its address.
 *
 * @param path - The part of the address below the subject, such as `past-papers`.
 * @returns The resource type, or `undefined` when the site has none there.
 *
 * @example
 * getResourceType('past-papers')?.type // 'past_paper'
 */
export const getResourceType = (path: string) => resourceTypes.find((type) => type.path === path)

/**
 * Finds the resource types that have at least one resource, so the site does not link to an empty
 * page.
 *
 * @param resources - The published resources, from `getAllResources`.
 * @param subjects - The subjects to look in. A type is enough in one of them.
 * @returns The types, in the order of the menus.
 *
 * @example
 * getAvailableTypes(resources, [science]).map(({ path }) => path) // ['syllabus', 'textbook']
 */
export const getAvailableTypes = (
  resources: Pick<Resource, 'type' | 'subject'>[],
  subjects: Pick<Subject, 'id'>[],
) =>
  resourceTypes.filter(({ type }) =>
    resources.some(
      (resource) => resource.type === type && subjects.some(({ id }) => id === resource.subject),
    ),
  )
