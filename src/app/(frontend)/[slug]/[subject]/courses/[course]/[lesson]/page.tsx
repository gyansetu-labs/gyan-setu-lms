import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EduShell } from '@/components/edu'
import { YouTube } from '@/components/edu/YouTube'
import { groupLessons } from '@/utilities/eduHelpers'
import { getCourses, getProgramSubject } from '@/utilities/eduQueries'
import { cn } from '@/utilities/ui'

type Args = { params: Promise<{ slug: string; subject: string; course: string; lesson: string }> }

const loadLesson = async (programSlug: string, subjectSlug: string, courseSlug: string, lessonSlug: string) => {
  const ctx = await getProgramSubject(programSlug, subjectSlug)
  if (!ctx) return null
  const [course] = await getCourses({ subject: { equals: ctx.subject.id }, slug: { equals: courseSlug } })
  const lessons = course?.lessons ?? []
  const index = lessons.findIndex((l) => l.slug === lessonSlug)
  return course && index >= 0 ? { ...ctx, course, lessons, index, lesson: lessons[index]! } : null
}

export default async function LessonPage({ params }: Args) {
  const { slug, subject, course: courseSlug, lesson: lessonSlug } = await params
  const ctx = await loadLesson(slug, subject, courseSlug, lessonSlug)
  if (!ctx) notFound()
  const { program, course, lessons, index, lesson } = ctx
  const base = `/${program.slug}/${ctx.subject.slug}`
  const courseUrl = `${base}/courses/${course.slug}`
  const prev = lessons[index - 1]
  const next = lessons[index + 1]
  const chapter = typeof lesson.chapter === 'object' ? lesson.chapter : null

  return (
    <EduShell
      crumbs={[{ label: program.title, href: `/${program.slug}` }, { label: ctx.subject.title, href: base }, { label: course.title, href: courseUrl }, { label: `Lesson ${index + 1}` }]}
      title={lesson.title}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <YouTube id={lesson.youtubeId} title={lesson.title} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            {prev ? <Link href={`${courseUrl}/${prev.slug}`} className="hover:underline">← {prev.title}</Link> : <span />}
            {next && <Link href={`${courseUrl}/${next.slug}`} className="hover:underline">{next.title} →</Link>}
          </div>
          {chapter && (
            <Link href={`${base}/chapters/${chapter.slug}/notes`} className="mt-6 inline-block rounded-md border px-4 py-2 text-sm hover:bg-accent">
              Read the notes for {chapter.title}
            </Link>
          )}
        </div>

        <aside aria-label="Course lessons" className="rounded-lg border lg:max-h-[70vh] lg:overflow-y-auto">
          {groupLessons(lessons).map((g) => (
            <div key={g.title}>
              <p className="bg-muted px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g.title}</p>
              <ol>
                {g.lessons.map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={`${courseUrl}/${l.slug}`}
                      aria-current={l.slug === lesson.slug ? 'page' : undefined}
                      className={cn('block px-4 py-2.5 text-sm hover:bg-accent', l.slug === lesson.slug && 'bg-accent font-medium')}
                    >
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </aside>
      </div>
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, course, lesson } = await params
  const ctx = await loadLesson(slug, subject, course, lesson)
  return ctx ? { title: `${ctx.lesson.title} | ${ctx.course.title}` } : {}
}
