import type { Metadata } from 'next'
import type { CSSProperties } from 'react'

import configPromise from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import type { Subject } from '@/payload-types'

import { getChapters, getProgram } from '@/utilities/eduQueries'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'Gyan Setu: Class 10 notes, questions and video lessons for the SEE',
  description:
    'Gyan Setu is a learning institute in Nepal. Read Class 10 notes and practise SEE-pattern questions, written to the CDC curriculum.',
}

const chapterParts = [
  {
    title: 'Notes',
    text: 'Each unit explained in plain English, in the order of the CDC textbook, with worked examples, diagrams to practise and a summary for revision.',
  },
  {
    title: 'Questions',
    text: 'Practice in the four groups of the SEE paper: multiple choice, very short, short and long answers, each with a model answer.',
  },
  {
    title: 'Video lessons',
    text: 'Lessons from our teachers, linked to the chapter they explain. We are adding them unit by unit.',
  },
]

const standards = [
  {
    title: 'Inside the curriculum',
    text: 'Every unit follows the CDC Secondary Level Curriculum (2078) and the Grade 10 textbook. Nothing outside the syllabus.',
  },
  {
    title: 'Written for the reader',
    text: 'Short sentences and plain words, for students who read English as a second language.',
  },
  {
    title: 'Practice that matches the exam',
    text: 'Questions follow the SEE paper, with answers of the length that earns full marks.',
  },
  {
    title: 'Free to read',
    text: 'Notes and questions are open to everyone, on any phone, with no account.',
  },
]

export default async function HomePage() {
  const program = await getProgram('class-10')
  const subjects = (program?.subjects ?? []).filter((s): s is Subject => typeof s === 'object')
  const payload = await getPayload({ config: configPromise })
  const counts = await Promise.all(
    subjects.map((s) => payload.count({ collection: 'chapters', where: { subject: { equals: s.id } } }).then((r) => r.totalDocs)),
  )
  const science = subjects.find((s) => s.slug === 'science')
  const units = science ? await getChapters(science.id) : []

  return (
    <main>
      <Hero subjects={subjects} counts={counts} />

      <section className="container py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-ink md:text-[2.5rem]">
              Every chapter has three parts
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
              Read the notes, test yourself with questions, then watch a lesson on anything that is still unclear.
            </p>
            {science && units[0] && (
              <Link
                href={`/class-10/science/chapters/${units[0].slug}`}
                className="mt-6 inline-block font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
              >
                Open Unit {units[0].number}: {units[0].title}
              </Link>
            )}
          </div>
          <dl className="border-t border-rule">
            {chapterParts.map((part) => (
              <div key={part.title} className="grid gap-1 border-b border-rule py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-display text-xl font-bold text-ink">{part.title}</dt>
                <dd className="text-[1.0625rem] leading-relaxed">{part.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {science && units.length > 0 && (
        <section className="border-y border-border bg-card">
          <div className="container py-20 md:py-24">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-extrabold leading-tight text-ink md:text-[2.5rem]">
                  {science.title}
                </h2>
                <p className="mt-3 text-lg text-muted-foreground">All {units.length} units of the Grade 10 course, ready to read.</p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-ink">
                <Link className="underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink" href="/class-10/science/syllabus">
                  Syllabus
                </Link>
                <Link className="underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink" href="/class-10/science/specification-grid">
                  SEE question pattern
                </Link>
                <Link className="underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink" href="/class-10/science/past-papers">
                  Past papers
                </Link>
              </div>
            </div>
            <ol className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {units.map((unit) => (
                <li key={unit.id} className="border-b border-rule">
                  <Link
                    href={`/class-10/science/chapters/${unit.slug}`}
                    className="group flex items-baseline gap-4 py-3 text-[1.0625rem] focus-visible:outline-2 focus-visible:outline-ink"
                  >
                    <span className="w-6 shrink-0 text-right font-semibold tabular-nums text-margin">{unit.number}</span>
                    <span className="group-hover:text-ink group-hover:underline group-hover:underline-offset-4">{unit.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="container py-20 md:py-28">
        <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-tight text-ink md:text-[2.5rem]">
          How we write the material
        </h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {standards.map((item) => (
            <div key={item.title} className="border-l-2 border-margin pl-5">
              <dt className="text-xl font-bold">{item.title}</dt>
              <dd className="mt-2 max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-ink px-8 py-10 text-primary-foreground md:flex-row md:items-center md:px-12">
          <div>
            <h2 className="font-display text-2xl font-extrabold md:text-3xl">Studying at home, or teaching a class?</h2>
            <p className="mt-2 text-lg opacity-85">Tell us what you need from Gyan Setu. We reply to every message.</p>
          </div>
          <Link
            href="/contact"
            className="press shrink-0 rounded-md bg-paper px-5 py-3 font-semibold text-ink hover:bg-paper/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  )
}

function Hero({ subjects, counts }: { subjects: Subject[]; counts: number[] }) {
  return (
    <section className="ruled border-b border-rule [--rule-gap:1.75rem] md:[--rule-gap:2.25rem] [background-position:0_var(--rule-shift)] [--rule-shift:-0.55rem]">
      <div className="container">
        <div className="margin-page draw-margin py-[calc(var(--rule-gap)*3)]">
          <h1 className="font-display text-[2.25rem] font-extrabold leading-[calc(var(--rule-gap)*2)] text-ink sm:text-[2.75rem] md:text-[3.5rem] xl:text-[4rem]">
            <span className="write-line block text-balance" style={{ '--line': 0 } as CSSProperties}>
              Study for the SEE,
            </span>
            <span className="write-line block text-balance" style={{ '--line': 1 } as CSSProperties}>
              one chapter at a time.
            </span>
          </h1>
          <div className="mt-[var(--rule-gap)] grid gap-[calc(var(--rule-gap)*2)] lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <p className="max-w-xl text-[1.0625rem] leading-[var(--rule-gap)] md:text-[1.1875rem]">
              Gyan Setu is a growing learning institute in Nepal. We write notes, practice questions and video lessons
              for Class 10, following the CDC curriculum. Science is ready now, with all 19 units.
            </p>
            <div className="mt-[var(--rule-gap)] flex flex-wrap gap-3">
              <Link
                href="/class-10/science"
                className="press rounded-md bg-ink px-5 py-3 font-semibold text-primary-foreground hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Start with Science
              </Link>
              <Link
                href="/about"
                className="press rounded-md border border-ink/30 bg-background px-5 py-3 font-semibold text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                About the institute
              </Link>
            </div>
          </div>

          {subjects.length > 0 && <Contents subjects={subjects} counts={counts} />}
          </div>
        </div>
      </div>
    </section>
  )
}

/** The Class 10 subjects as the contents page of an exercise book. */
function Contents({ subjects, counts }: { subjects: Subject[]; counts: number[] }) {
  return (
    <nav aria-labelledby="contents-title" className="self-start rounded-lg border border-border bg-popover p-6 shadow-[0_1px_2px_rgb(27_47_120/0.06),0_12px_32px_-12px_rgb(27_47_120/0.18)] md:p-8">
      <h2 id="contents-title" className="font-display text-xl font-extrabold text-ink">
        Class 10 subjects
      </h2>
      <ul className="mt-4">
        {subjects.map((subject, i) => {
          const units = counts[i] ?? 0
          return (
            <li key={subject.id}>
              <Link
                href={`/class-10/${subject.slug}`}
                className="group flex items-baseline gap-2 py-2.5 focus-visible:outline-2 focus-visible:outline-ink"
              >
                <span className="font-medium group-hover:text-ink group-hover:underline group-hover:underline-offset-4">
                  {subject.title}
                </span>
                <span aria-hidden className="flex-1 translate-y-[-0.25rem] border-b border-dotted border-muted-foreground/50" />
                <span className={units ? 'text-sm font-semibold text-ink' : 'text-sm text-muted-foreground'}>
                  {units ? `${units} units` : 'Coming soon'}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
