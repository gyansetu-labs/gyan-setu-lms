import type { Metadata } from 'next'
import Link from 'next/link'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentPage } from '@/components/site/document-page'
import { LinkList } from '@/components/site/link-list'
import { Button } from '@/components/ui/button'
import { getCourseBySlug } from '@/server/modules/courses/action'
import { getProgramSubject } from '@/server/modules/programs/action'
import { getStaticParams } from '@/server/modules/static-params/action'
import { getSubjectCrumbs, getSubjectPath } from '@/shared/lib/subject'

type Args = { params: Promise<{ slug: string; subject: string; course: string }> }

export const generateStaticParams = () => getStaticParams('[slug]/[subject]/courses/[course]')

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject: subjectSlug, course: courseSlug } = await params
  const found = await getProgramSubject(slug, subjectSlug)
  if (!found) return generateCustomPageMetadata([slug, subjectSlug, 'courses', courseSlug])
  const { program, subject } = found

  const course = await getCourseBySlug(subject.id, courseSlug)
  if (!course) return generateCustomPageMetadata([slug, subjectSlug, 'courses', courseSlug])

  return {
    title: `${course.title}: ${program.title} ${subject.title} video course`,
    description: course.description ?? undefined,
  }
}

/** A video course and its lessons, or else a custom page. */
export default async function CoursePage({ params }: Args) {
  const { slug, subject: subjectSlug, course: courseSlug } = await params
  const found = await getProgramSubject(slug, subjectSlug)
  if (!found) return <CustomPage segments={[slug, subjectSlug, 'courses', courseSlug]} />
  const { program, subject } = found

  const course = await getCourseBySlug(subject.id, courseSlug)
  if (!course) return <CustomPage segments={[slug, subjectSlug, 'courses', courseSlug]} />

  const lessons = (course.lessons ?? []).map(({ title, slug }) => ({
    label: title,
    href: `${getSubjectPath(program, subject)}/courses/${course.slug}/${slug}`,
  }))

  return (
    <DocumentPage
      crumbs={getSubjectCrumbs(program, subject)}
      label={course.title}
      title={course.title}
    >
      {course.description && (
        <p className="mb-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {course.description}
        </p>
      )}
      {lessons[0] && (
        <>
          <Button asChild size="lg" className="mb-10 h-12 px-6 text-base font-bold">
            <Link href={lessons[0].href}>Start course</Link>
          </Button>
          <h2 className="mb-4 font-display text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl">
            Lessons
          </h2>
          <LinkList items={lessons} />
        </>
      )}
    </DocumentPage>
  )
}
