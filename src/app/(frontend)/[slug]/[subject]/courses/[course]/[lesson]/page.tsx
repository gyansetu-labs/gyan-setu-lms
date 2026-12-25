import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentPage } from '@/components/site/document-page'
import { getCourseBySlug } from '@/server/modules/courses/action'
import { getProgramSubject } from '@/server/modules/programs/action'
import { getStaticParams } from '@/server/modules/static-params/action'
import { getSubjectCrumbs, getSubjectPath } from '@/shared/lib/subject'

import { LessonLinks } from './(components)/lesson-links'
import { LessonList } from './(components)/lesson-list'
import { YouTubePlayer } from './(components)/youtube-player'

type Args = { params: Promise<{ slug: string; subject: string; course: string; lesson: string }> }

export const generateStaticParams = () =>
  getStaticParams('[slug]/[subject]/courses/[course]/[lesson]')

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject, course: courseSlug, lesson: lessonSlug } = await params
  const found = await getProgramSubject(slug, subject)
  if (!found) {
    return generateCustomPageMetadata([slug, subject, 'courses', courseSlug, lessonSlug])
  }

  const course = await getCourseBySlug(found.subject.id, courseSlug)
  const lesson = course?.lessons?.find(({ slug }) => slug === lessonSlug)
  if (!course || !lesson) {
    return generateCustomPageMetadata([slug, subject, 'courses', courseSlug, lessonSlug])
  }

  return { title: `${lesson.title} | ${course.title}` }
}

/** The video of one lesson with the other lessons of the course, or else a custom page. */
export default async function LessonPage({ params }: Args) {
  const { slug, subject: subjectSlug, course: courseSlug, lesson: lessonSlug } = await params
  const found = await getProgramSubject(slug, subjectSlug)
  if (!found) {
    return <CustomPage segments={[slug, subjectSlug, 'courses', courseSlug, lessonSlug]} />
  }
  const { program, subject } = found

  const course = await getCourseBySlug(subject.id, courseSlug)
  const lessons = course?.lessons ?? []
  const index = lessons.findIndex(({ slug }) => slug === lessonSlug)
  const lesson = lessons[index]
  if (!course || !lesson) {
    return <CustomPage segments={[slug, subjectSlug, 'courses', courseSlug, lessonSlug]} />
  }

  const coursePath = `${getSubjectPath(program, subject)}/courses/${course.slug}`

  return (
    <DocumentPage
      crumbs={[...getSubjectCrumbs(program, subject), { label: course.title, href: coursePath }]}
      label={`Lesson ${index + 1}`}
      title={lesson.title}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <YouTubePlayer id={lesson.youtubeId} title={lesson.title} />
          <LessonLinks
            coursePath={coursePath}
            previous={lessons[index - 1]}
            next={lessons[index + 1]}
          />
        </div>
        <LessonList coursePath={coursePath} lessons={lessons} current={lesson.slug} />
      </div>
    </DocumentPage>
  )
}
