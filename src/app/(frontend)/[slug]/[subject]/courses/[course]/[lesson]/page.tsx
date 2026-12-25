import type { Metadata } from 'next'
import Link from 'next/link'

import { EduShell } from '@/components/edu'
import { YouTube } from '@/components/edu/YouTube'
import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { getCourseBySlug } from '@/server/modules/courses/action'
import { getProgramSubject } from '@/server/modules/programs/action'
import { cn } from '@/shared/lib/ui'

type Args = { params: Promise<{ slug: string; subject: string; course: string; lesson: string }> }

const loadLesson = async (
  programSlug: string,
  subjectSlug: string,
  courseSlug: string,
  lessonSlug: string,
) => {
  const ctx = await getProgramSubject(programSlug, subjectSlug)
  if (!ctx) return null
  const course = await getCourseBySlug(ctx.subject.id, courseSlug)
  const lessons = course?.lessons ?? []
  const index = lessons.findIndex((l) => l.slug === lessonSlug)
  return course && index >= 0 ? { ...ctx, course, lessons, index, lesson: lessons[index]! } : null
}

export default async function LessonPage({ params }: Args) {
  const { slug, subject, course: courseSlug, lesson: lessonSlug } = await params
  const ctx = await loadLesson(slug, subject, courseSlug, lessonSlug)
  if (!ctx) return <CustomPage segments={[slug, subject, 'courses', courseSlug, lessonSlug]} />
  const { program, course, lessons, index, lesson } = ctx
  const base = `/${program.slug}/${ctx.subject.slug}`
  const courseUrl = `${base}/courses/${course.slug}`
  const prev = lessons[index - 1]
  const next = lessons[index + 1]

  return (
    <EduShell
      crumbs={[
        { label: program.title, href: `/${program.slug}` },
        { label: ctx.subject.title, href: base },
        { label: course.title, href: courseUrl },
        { label: `Lesson ${index + 1}` },
      ]}
      title={lesson.title}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <YouTube id={lesson.youtubeId} title={lesson.title} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            {prev ? (
              <Link href={`${courseUrl}/${prev.slug}`} className="hover:underline">
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`${courseUrl}/${next.slug}`} className="hover:underline">
                {next.title} →
              </Link>
            )}
          </div>
        </div>

        <aside
          aria-label="Course lessons"
          className="rounded-lg border lg:max-h-[70vh] lg:overflow-y-auto"
        >
          <ol>
            {lessons.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`${courseUrl}/${l.slug}`}
                  aria-current={l.slug === lesson.slug ? 'page' : undefined}
                  className={cn(
                    'block px-4 py-2.5 text-sm hover:bg-accent',
                    l.slug === lesson.slug && 'bg-accent font-medium',
                  )}
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, course, lesson } = await params
  const ctx = await loadLesson(slug, subject, course, lesson)
  return ctx
    ? { title: `${ctx.lesson.title} | ${ctx.course.title}` }
    : generateCustomPageMetadata([slug, subject, 'courses', course, lesson])
}
