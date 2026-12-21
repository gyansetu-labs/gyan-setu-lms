import type { Metadata } from 'next'

import Link from 'next/link'
import React from 'react'

import { PageIntro } from '@/components/site/PageIntro'

export const metadata: Metadata = {
  title: 'About Gyan Setu',
  description: 'Gyan Setu is a learning institute in Nepal that writes study material for the SEE and beyond.',
}

const principles = [
  {
    title: 'The curriculum decides what we teach',
    text: 'We follow the CDC curriculum and the Grade 10 textbooks unit by unit. If a topic is not in the syllabus, it is not in our notes.',
  },
  {
    title: 'Every page is written by us',
    text: 'We do not copy textbooks or guide books. Notes, questions and answers are written in our own words and checked against the textbook.',
  },
  {
    title: 'Clear English over clever English',
    text: 'Most of our readers study science in their second language. We keep sentences short, define each term once, and use one word for one idea.',
  },
  {
    title: 'Practice in the form of the exam',
    text: 'Questions follow the four groups of the SEE paper, and model answers show the length and detail that earn full marks.',
  },
]

const roadmap = [
  { stage: 'Now', text: 'Class 10 Science: notes and SEE-pattern questions for all 19 units, the syllabus and the question pattern.' },
  { stage: 'Next', text: 'The other Class 10 subjects, past papers with worked answers, and video lessons for each unit.' },
  { stage: 'Later', text: 'Classes 11 and 12, starting with the Science stream.' },
]

export default function AboutPage() {
  return (
    <main>
      <PageIntro title="About Gyan Setu">
        <p>
          <span lang="ne">ज्ञान सेतु</span> means &ldquo;bridge of knowledge&rdquo;. We are a growing institute in Nepal,
          and we write study material that takes a student from the textbook to the exam hall.
        </p>
      </PageIntro>

      <section className="container py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-ink md:text-[2.5rem]">What we do</h2>
          <div className="max-w-2xl space-y-5 text-[1.125rem] leading-relaxed">
            <p>
              A Class 10 student in Nepal studies six or seven subjects for the SEE, mostly from one textbook per subject
              and whatever notes a teacher writes on the board. Good explanations exist, but they are spread across guide
              books, tuition classes and video channels, and much of it does not match the current curriculum.
            </p>
            <p>
              Gyan Setu puts the material for each subject in one place. For every unit we write notes that explain the
              topic in the textbook&rsquo;s order, practice questions in the SEE pattern with model answers, and video
              lessons for the parts that are easier to understand when someone shows them.
            </p>
            <p>The notes and questions are free to read. A student needs only a phone and an internet connection.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container py-20 md:py-24">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-ink md:text-[2.5rem]">How we work</h2>
          <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-l-2 border-margin pl-5">
                <dt className="text-xl font-bold">{p.title}</dt>
                <dd className="mt-2 max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container py-20 md:py-24">
        <h2 className="font-display text-3xl font-extrabold leading-tight text-ink md:text-[2.5rem]">Where we are going</h2>
        <ol className="mt-10 border-t border-rule">
          {roadmap.map((r) => (
            <li key={r.stage} className="grid gap-1 border-b border-rule py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <span className="font-display text-xl font-bold text-ink">{r.stage}</span>
              <span className="max-w-2xl text-[1.0625rem] leading-relaxed">{r.text}</span>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/team"
            className="press rounded-md bg-ink px-5 py-3 font-semibold text-primary-foreground hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Meet the team
          </Link>
          <Link
            href="/contact"
            className="press rounded-md border border-ink/30 px-5 py-3 font-semibold text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  )
}
