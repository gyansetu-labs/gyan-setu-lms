import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentPage } from '@/components/site/document-page'
import { SubjectPicker } from '@/components/site/study-pickers'
import { getAllPages } from '@/server/modules/pages/action'
import { getProgramBySlug } from '@/server/modules/programs/action'

type Args = { params: Promise<{ slug: string }> }

export const revalidate = 600

/** Builds the custom pages with a path of one part in advance. Longer paths have other routes. */
export async function generateStaticParams() {
  const pages = await getAllPages()
  return pages.filter(({ path }) => !path.includes('/')).map(({ path }) => ({ slug: path }))
}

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
