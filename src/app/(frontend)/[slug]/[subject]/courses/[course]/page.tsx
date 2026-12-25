import type { Metadata } from 'next'
import Link from 'next/link'

import { EduShell, LinkList, Section } from '@/components/edu'
import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { getCourseBySlug } from '@/server/modules/courses/action'
import { getProgramSubject } from '@/server/modules/programs/action'

type Args = { params: Promise<{ slug: string; subject: string; course: string }> }

const loadCourse = async (programSlug: string, subjectSlug: string, courseSlug: string) => {
  const ctx = await getProgramSubject(programSlug, subjectSlug)
  if (!ctx) return null
  const course = await getCourseBySlug(ctx.subject.id, courseSlug)
  return course ? { ...ctx, course } : null
}

export default async function CoursePage({ params }: Args) {
  const { slug, subject, course: courseSlug } = await params
  const ctx = await loadCourse(slug, subject, courseSlug)
  if (!ctx) return <CustomPage segments={[slug, subject, 'courses', courseSlug]} />
  const { program, course } = ctx
  const base = `/${program.slug}/${ctx.subject.slug}`
  const lessons = course.lessons ?? []

  return (
    <EduShell
      crumbs={[
        { label: program.title, href: `/${program.slug}` },
        { label: ctx.subject.title, href: base },
        { label: course.title },
      ]}
      title={course.title}
    >
      {course.description && (
        <p className="mb-6 max-w-2xl text-muted-foreground">{course.description}</p>
      )}
      {lessons[0] && (
        <Link
          href={`${base}/courses/${course.slug}/${lessons[0].slug}`}
          className="mb-10 inline-block rounded-md bg-primary px-5 py-2.5 text-primary-foreground"
        >
          Start course
        </Link>
      )}
      {lessons.length > 0 && (
        <Section title="Lessons">
          <LinkList
            items={lessons.map((l) => ({
              href: `${base}/courses/${course.slug}/${l.slug}`,
              label: l.title,
            }))}
          />
        </Section>
      )}
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, course } = await params
  const ctx = await loadCourse(slug, subject, course)
  return ctx
    ? {
        title: `${ctx.course.title}: ${ctx.program.title} ${ctx.subject.title} video course`,
        description: ctx.course.description ?? undefined,
      }
    : generateCustomPageMetadata([slug, subject, 'courses', course])
}
