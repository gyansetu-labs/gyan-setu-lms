import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EduShell, LinkList, Section } from '@/components/edu'
import { getChapters, getCourses, getProgramSubject, getResources } from '@/utilities/eduQueries'

type Args = { params: Promise<{ slug: string; subject: string }> }

export default async function SubjectPage({ params }: Args) {
  const { slug, subject: subjectSlug } = await params
  const ctx = await getProgramSubject(slug, subjectSlug)
  if (!ctx) notFound()
  const { program, subject } = ctx
  const base = `/${program.slug}/${subject.slug}`

  const [chapters, docs, courses] = await Promise.all([
    getChapters(subject.id),
    getResources({ subject: { equals: subject.id }, type: { in: ['syllabus', 'spec_grid', 'past_paper', 'textbook', 'model_questions'] } }),
    getCourses({ subject: { equals: subject.id } }),
  ])
  const has = (t: string) => docs.some((d) => d.type === t)
  const paperCount = docs.filter((d) => d.type === 'past_paper').length

  return (
    <EduShell crumbs={[{ label: program.title, href: `/${program.slug}` }, { label: subject.title }]} title={`${program.title} ${subject.title}`}>
      {subject.description && <p className="mb-8 max-w-2xl text-muted-foreground">{subject.description}</p>}

      <Section title="Exam resources">
        <LinkList
          items={[
            has('syllabus') && { href: `${base}/syllabus`, label: 'Syllabus' },
            has('spec_grid') && { href: `${base}/specification-grid`, label: 'Specification grid' },
            paperCount > 0 && { href: `${base}/past-papers`, label: 'Past papers', meta: `${paperCount} years` },
            has('model_questions') && { href: `${base}/model-questions`, label: 'Model questions' },
            has('textbook') && { href: `${base}/textbook`, label: 'Textbook' },
          ].filter((x): x is { href: string; label: string; meta?: string } => !!x)}
        />
      </Section>

      {courses.length > 0 && (
        <Section title="Video courses">
          <LinkList items={courses.map((c) => ({ href: `${base}/courses/${c.slug}`, label: c.title, meta: `${c.lessons?.length ?? 0} lessons` }))} />
        </Section>
      )}

      <Section id="chapters" title="Chapters">
        <LinkList items={chapters.map((ch) => ({ href: `${base}/chapters/${ch.slug}`, label: `${ch.number}. ${ch.title}` }))} />
      </Section>
    </EduShell>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug, subject } = await params
  const ctx = await getProgramSubject(slug, subject)
  return ctx ? { title: `${ctx.program.title} ${ctx.subject.title}: notes, past papers and videos` } : {}
}
