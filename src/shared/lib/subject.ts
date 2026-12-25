import type { Program, Subject } from '@/payload-types'

/**
 * Gets the subjects of a program that are loaded. The CMS leaves only an id for a subject that it
 * did not load.
 *
 * @param program - The program, loaded with its subjects.
 * @returns The subjects, in the order set in the admin.
 *
 * @example
 * getSubjects(program).map(({ title }) => title) // ['Science and Technology', …]
 */
export const getSubjects = ({ subjects }: Pick<Program, 'subjects'>) =>
  (subjects ?? []).filter((subject): subject is Subject => typeof subject === 'object')

/**
 * Builds the address of a subject. Its resources and courses are below it.
 *
 * @param program - The program that has the subject.
 * @param subject - The subject.
 * @returns The address.
 *
 * @example
 * getSubjectPath(program, subject) // '/class-10/science'
 */
export const getSubjectPath = (program: Pick<Program, 'slug'>, subject: Pick<Subject, 'slug'>) =>
  `/${program.slug}/${subject.slug}`

/**
 * Builds the first steps of the breadcrumb for a page below a subject.
 *
 * @param program - The program that has the subject.
 * @param subject - The subject.
 * @returns The links to the program and the subject.
 *
 * @example
 * getSubjectCrumbs(program, subject)
 * // [{ label: 'Class 10', href: '/class-10' }, { label: 'Science', href: '/class-10/science' }]
 */
export const getSubjectCrumbs = (
  program: Pick<Program, 'slug' | 'title'>,
  subject: Pick<Subject, 'slug' | 'title'>,
) => [
  { label: program.title, href: `/${program.slug}` },
  { label: subject.title, href: getSubjectPath(program, subject) },
]
