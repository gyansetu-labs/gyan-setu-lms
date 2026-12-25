import {
  IconBook2,
  IconFileUnknown,
  IconListCheck,
  IconPencil,
  IconTable,
} from '@tabler/icons-react'
import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { DocumentHero } from '@/components/site/document-hero'
import { Picker } from '@/components/site/picker'
import { getProgramSubject } from '@/server/modules/programs/action'

type Args = { params: Promise<{ slug: string; subject: string }> }

export default async function SubjectPage({ params }: Args) {
  const { slug, subject: subjectSlug } = await params
  const ctx = await getProgramSubject(slug, subjectSlug)
  if (!ctx) return <CustomPage segments={[slug, subjectSlug]} />
  const { program, subject } = ctx
  const base = `/${program.slug}/${subject.slug}`

  return (
    <main>
      <DocumentHero
        crumbs={[{ label: program.title, href: `/${program.slug}` }]}
        label={subject.title}
        title={`${program.title} ${subject.title}`}
      />
      <section aria-labelledby="pick-title" className="container min-h-[50svh] py-12 sm:py-16">
        <h2
          id="pick-title"
          className="mb-6 font-display text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl"
        >
          What do you need?
        </h2>
        <Picker
          label={`${subject.title} study materials`}
          items={[
            { title: 'Syllabus', icon: IconListCheck, href: `${base}/syllabus` },
            { title: 'Past questions', icon: IconFileUnknown, href: `${base}/past-papers` },
            { title: 'Specification grid', icon: IconTable, href: `${base}/specification-grid` },
            { title: 'Model questions', icon: IconPencil, href: `${base}/model-questions` },
            { title: 'Textbook PDF', icon: IconBook2, href: `${base}/textbook` },
          ]}
        />
      </section>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject } = await params
  const ctx = await getProgramSubject(slug, subject)
  return ctx
    ? { title: `${ctx.program.title} ${ctx.subject.title} study materials` }
    : generateCustomPageMetadata([slug, subject])
}
