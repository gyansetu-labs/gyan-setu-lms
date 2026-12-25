import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentPage } from '@/components/site/document-page'
import { ResourceTypePicker } from '@/components/site/study-pickers'
import { getProgramSubject } from '@/server/modules/programs/action'
import { getStaticParams } from '@/server/modules/static-params/action'
import { getSubjectPath } from '@/shared/lib/subject'

type Args = { params: Promise<{ slug: string; subject: string }> }

export const generateStaticParams = () => getStaticParams('[slug]/[subject]')

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject } = await params
  const found = await getProgramSubject(slug, subject)
  return found
    ? { title: `${found.program.title} ${found.subject.title} study materials` }
    : generateCustomPageMetadata([slug, subject])
}

/** The types of study material for a subject, such as /class-10/science, or else a custom page. */
export default async function SubjectPage({ params }: Args) {
  const { slug, subject: subjectSlug } = await params
  const found = await getProgramSubject(slug, subjectSlug)
  if (!found) return <CustomPage segments={[slug, subjectSlug]} />
  const { program, subject } = found

  return (
    <DocumentPage
      crumbs={[{ label: program.title, href: `/${program.slug}` }]}
      label={subject.title}
      title={`${program.title} ${subject.title}`}
    >
      <h2 className="mb-6 font-display text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl">
        What do you need?
      </h2>
      <ResourceTypePicker
        label={`${subject.title} study materials`}
        hrefPrefix={`${getSubjectPath(program, subject)}/`}
        subjects={[subject]}
      />
    </DocumentPage>
  )
}
