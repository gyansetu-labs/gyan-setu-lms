import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EduShell, LinkList, Section } from '@/components/edu'
import { groupLessons } from '@/utilities/eduHelpers'
import { getCourses, getProgramSubject } from '@/utilities/eduQueries'

type Args = { params: Promise<{ slug: string; subject: string; course: string }> }

const loadCourse = async (programSlug: string, subjectSlug: string, courseSlug: string) => {
  const ctx = await getProgramSubject(programSlug, subjectSlug)
  if (!ctx) return null
  const [course] = await getCourses({ subject: { equals: ctx.subject.id }, slug: { equals: courseSlug } })
  return course ? { ...ctx, course } : null
}

export default async function CoursePage({ params }: Args) {
  const { slug, subject, course: courseSlug } = await params
  const ctx = await loadCourse(slug, subject, courseSlug)
  if (!ctx) notFound()
  const { program, course } = ctx
  const base = `/${program.slug}/${ctx.subject.slug}`
  const lessons = course.lessons ?? []

  return (
    <EduShell crumbs={[{ label: program.title, href: `/${program.slug}` }, { label: ctx.subject.title, href: base }, { label: course.title }]} title={course.title}>
      {course.description && <p className="mb-6 max-w-2xl text-muted-foreground">{course.description}</p>}
      {lessons[0] && (
        <Link href={`${base}/courses/${course.slug}/${lessons[0].slug}`} className="mb-10 inline-block rounded-md bg-primary px-5 py-2.5 text-primary-foreground">
          Start course
        </Link>
      )}
      {groupLessons(lessons).map((g) => (
        <Section key={g.title} title={g.title}>
          <LinkList items={g.lessons.map((l) => ({ href: `${base}/courses/${course.slug}/${l.slug}`, label: l.title }))} />
        </Section>
      ))}
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, course } = await params
  const ctx = await loadCourse(slug, subject, course)
  return ctx ? { title: `${ctx.course.title}: ${ctx.program.title} ${ctx.subject.title} video course`, description: ctx.course.description ?? undefined } : {}
}
