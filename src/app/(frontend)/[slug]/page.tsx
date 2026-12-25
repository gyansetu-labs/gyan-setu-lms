import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentPage } from '@/components/site/document-page'
import { SubjectPicker } from '@/components/site/study-pickers'
import { getProgramBySlug } from '@/server/modules/programs/action'
import { getStaticParams } from '@/server/modules/static-params/action'

type Args = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => getStaticParams('[slug]')

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const program = await getProgramBySlug(decodeURIComponent(slug))
  return program
    ? { title: `${program.title}: past papers and video courses` }
    : generateCustomPageMetadata([slug])
}

/** A program, such as /class-10, or else a custom page. */
export default async function ProgramPage({ params }: Args) {
  const { slug } = await params
  const program = await getProgramBySlug(decodeURIComponent(slug))
  if (!program) return <CustomPage segments={[slug]} />

  return (
    <DocumentPage
      crumbs={[{ label: 'Home', href: '/' }]}
      label={program.title}
      title={program.title}
    >
      <SubjectPicker program={program} />
    </DocumentPage>
  )
}
