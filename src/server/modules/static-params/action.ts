import { getAllCourses } from '@/server/modules/courses/action'
import { getAllPages } from '@/server/modules/pages/action'
import { getAllPrograms } from '@/server/modules/programs/action'
import { getAllResources } from '@/server/modules/resources/action'
import { resourceTypes } from '@/shared/lib/resource-types'
import { getSubjects } from '@/shared/lib/subject'

/** The routes that show programs, subjects, resources, courses and custom pages. */
type Route =
  | '[slug]'
  | '[slug]/[subject]'
  | '[slug]/[subject]/[type]'
  | '[slug]/[subject]/[type]/[resource]'
  | '[slug]/[subject]/courses/[course]'
  | '[slug]/[subject]/courses/[course]/[lesson]'
  | '[...path]'

/**
 * Finds the route that Next.js uses for an address.
 *
 * @param path - The parts of the address, such as `['class-10', 'science']`.
 * @returns The route, such as `[slug]/[subject]`.
 */
function getRoute(path: string[]): Route {
  const isCourse = path[2] === 'courses'
  if (path.length === 1) return '[slug]'
  if (path.length === 2) return '[slug]/[subject]'
  if (path.length === 3) return '[slug]/[subject]/[type]'
  if (path.length === 4) {
    return isCourse ? '[slug]/[subject]/courses/[course]' : '[slug]/[subject]/[type]/[resource]'
  }
  if (path.length === 5 && isCourse) return '[slug]/[subject]/courses/[course]/[lesson]'
  return '[...path]'
}

/**
 * Gets the address of every program, subject, resource, course and lesson that visitors can open.
 *
 * @returns The parts of each address, such as `['class-10', 'science', 'syllabus']`.
 */
async function getStudyPaths() {
  const [programs, resources, courses] = await Promise.all([
    getAllPrograms(),
    getAllResources(),
    getAllCourses(),
  ])

  return programs.flatMap((program) => [
    [program.slug],
    ...getSubjects(program).flatMap((subject) => {
      const path = [program.slug, subject.slug]
      return [
        path,
        ...resourceTypes.flatMap((resourceType) => [
          [...path, resourceType.path],
          ...resources
            .filter(({ subject: id, type }) => id === subject.id && type === resourceType.type)
            .map(({ slug }) => [...path, resourceType.path, slug]),
        ]),
        ...courses
          .filter((course) => course.subject === subject.id)
          .flatMap((course) => [
            [...path, 'courses', course.slug],
            ...(course.lessons ?? []).map(({ slug }) => [...path, 'courses', course.slug, slug]),
          ]),
      ]
    }),
  ])
}

/**
 * Gets the params of every address of a route, so the build makes all its pages ahead of time. An
 * address that is added later is made on its first visit.
 *
 * @param route - The folder of the page inside `(frontend)`.
 * @returns The params for Next.js.
 *
 * @example
 * export const generateStaticParams = () => getStaticParams('[slug]/[subject]')
 * // [{ slug: 'class-10', subject: 'science' }, …]
 */
export async function getStaticParams(route: Route) {
  const [studyPaths, pages] = await Promise.all([getStudyPaths(), getAllPages()])
  const paths = [...studyPaths, ...pages.map(({ path }) => path.split('/'))].filter(
    (path) => getRoute(path) === route,
  )
  if (route === '[...path]') return paths.map((path) => ({ path }))

  const names = route.split('/')
  return paths.map((path) =>
    Object.fromEntries(
      names.flatMap((name, index) =>
        name.startsWith('[') ? [[name.slice(1, -1), path[index]!]] : [],
      ),
    ),
  )
}
