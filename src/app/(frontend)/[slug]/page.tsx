import type { Metadata } from 'next'

import { EduShell, LinkList } from '@/components/edu'
import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import type { Program } from '@/payload-types'
import { getAllPages } from '@/server/modules/pages/action'
import { getProgramBySlug } from '@/server/modules/programs/action'

/** Builds the custom pages with a path of one part in advance. Longer paths have other routes. */
export async function generateStaticParams() {
  const pages = await getAllPages()
  return pages.filter(({ path }) => !path.includes('/')).map(({ path }) => ({ slug: path }))
}

type Args = { params: Promise<{ slug: string }> }

/** A program, such as /class-10, or else a custom page. */
export default async function Page({ params }: Args) {
  const { slug } = await params
  const program = await getProgramBySlug(decodeURIComponent(slug))
  return program ? <ProgramPage program={program} /> : <CustomPage segments={[slug]} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const program = await getProgramBySlug(decodeURIComponent(slug))
  return program
    ? { title: `${program.title}: past papers and video courses` }
    : generateCustomPageMetadata([slug])
}

function ProgramPage({ program }: { program: Program }) {
  const subjects = (program.subjects ?? []).filter((s) => typeof s === 'object')
  return (
    <EduShell
      crumbs={[{ label: 'Home', href: '/' }, { label: program.title }]}
      title={program.title}
    >
      <LinkList
        items={subjects.map((s) => ({ href: `/${program.slug}/${s.slug}`, label: s.title }))}
      />
    </EduShell>
  )
}
