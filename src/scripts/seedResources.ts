// Adds sample resources of every type to every subject, for local development only.
// A type that a subject already has is skipped. Run: pnpm payload run src/scripts/seedResources.ts
// All text is placeholder; replace it in the admin panel.
import config from '@payload-config'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import fs from 'fs'
import { slug } from 'github-slugger'
import { getPayload } from 'payload'

import { resourceEditor } from '../collections/Resources'
import type { Resource } from '../payload-types'

type Unit = { title: string; hours: number; topics: string[] }

const defaultUnits: Unit[] = [
  { title: 'Introduction', hours: 12, topics: ['Key terms', 'Basic ideas', 'Everyday examples'] },
  { title: 'Core concepts', hours: 24, topics: ['Main theory', 'Worked examples', 'Practice'] },
  { title: 'Revision', hours: 12, topics: ['Summary', 'Mixed exercises', 'Sample paper'] },
]

const unitsBySubject: Record<string, Unit[]> = {
  science: [
    {
      title: 'Motion and Force',
      hours: 10,
      topics: ['Gravitation', 'Free fall', 'Weightlessness'],
    },
    {
      title: 'Heredity',
      hours: 16,
      topics: ['Mitosis and meiosis', 'DNA and RNA', "Mendel's laws"],
    },
    {
      title: 'Chemical Reaction',
      hours: 10,
      topics: ['Balancing equations', 'Types of reaction', 'Catalysts'],
    },
  ],
  english: [
    { title: 'Reading', hours: 40, topics: ['Stories and poems', 'Essays', 'Notices and charts'] },
    { title: 'Writing', hours: 36, topics: ['Paragraphs', 'Letters and emails', 'Essays'] },
    {
      title: 'Grammar',
      hours: 30,
      topics: ['Tenses', 'Reported speech', 'Active and passive voice'],
    },
    {
      title: 'Listening and speaking',
      hours: 22,
      topics: ['Conversations', 'Short talks', 'Pronunciation'],
    },
  ],
  'compulsory-mathematics': [
    {
      title: 'Sets',
      hours: 12,
      topics: ['Union and intersection', 'Venn diagrams', 'Word problems'],
    },
    {
      title: 'Arithmetic',
      hours: 28,
      topics: ['Compound interest', 'Growth and depreciation', 'Currency exchange'],
    },
    {
      title: 'Algebra',
      hours: 32,
      topics: ['Sequences and series', 'Quadratic equations', 'Indices'],
    },
    {
      title: 'Geometry',
      hours: 30,
      topics: ['Triangles and quadrilaterals', 'Circles', 'Constructions'],
    },
    {
      title: 'Statistics and probability',
      hours: 18,
      topics: ['Mean and median', 'Quartiles', 'Tree diagrams'],
    },
  ],
  'optional-mathematics': [
    { title: 'Algebra', hours: 30, topics: ['Functions', 'Polynomials', 'Linear programming'] },
    {
      title: 'Coordinate geometry',
      hours: 24,
      topics: ['Angle between two lines', 'Pair of lines', 'Circles'],
    },
    {
      title: 'Trigonometry',
      hours: 30,
      topics: ['Multiple angles', 'Trigonometric equations', 'Heights and distances'],
    },
    {
      title: 'Vectors and transformations',
      hours: 24,
      topics: ['Scalar product', 'Vector geometry', 'Matrices'],
    },
  ],
  'computer-science': [
    {
      title: 'Networks and the internet',
      hours: 20,
      topics: ['Types of network', 'Internet services', 'Online safety'],
    },
    { title: 'Databases', hours: 24, topics: ['Tables', 'Queries', 'Forms and reports'] },
    {
      title: 'Programming',
      hours: 40,
      topics: ['Procedures', 'File handling', 'Introduction to C'],
    },
  ],
}

const payload = await getPayload({ config })
const editorConfig = await editorConfigFactory.fromEditor({
  config: payload.config,
  editor: resourceEditor,
})
const { docs: subjects } = await payload.find({
  collection: 'subjects',
  pagination: false,
  depth: 0,
})

const toRichText = (markdown: string) => convertMarkdownToLexical({ editorConfig, markdown })

const samplePdf = 'sample.pdf'
const { docs: pdfs } = await payload.find({
  collection: 'media',
  where: { filename: { equals: samplePdf } },
  limit: 1,
})
const data = fs.readFileSync(`src/scripts/${samplePdf}`)
const pdf =
  pdfs[0] ??
  (await payload.create({
    collection: 'media',
    data: { alt: 'Sample PDF' },
    file: { data, mimetype: 'application/pdf', name: samplePdf, size: data.length },
  }))

for (const subject of subjects) {
  const units = unitsBySubject[subject.slug] ?? defaultUnits
  const total = units.reduce((sum, unit) => sum + unit.hours, 0)
  const topics = units.flatMap((unit) => unit.topics)

  // Normal editor content: headings, a table, lists and a link.
  const syllabus = toRichText(`## About the course

This is **sample text** for the ${subject.title} syllabus. It has ${units.length} units and ${total} teaching hours. Replace it with the real syllabus in the admin.

You can find the official curriculum on the [Curriculum Development Centre website](https://moecdc.gov.np).

## Units and teaching hours

| Unit | Title | Hours |
| --- | --- | --- |
${units.map((unit, i) => `| ${i + 1} | ${unit.title} | ${unit.hours} |`).join('\n')}

## What each unit covers

${units.map((unit, i) => `### Unit ${i + 1}: ${unit.title}\n\n${unit.topics.map((topic) => `- ${topic}`).join('\n')}`).join('\n\n')}`)

  // The same page can also hold a Markdown block.
  syllabus.root.children.push({
    type: 'block',
    version: 2,
    format: '',
    fields: {
      id: crypto.randomUUID(),
      blockName: '',
      blockType: 'markdown',
      markdown: `## How you are assessed

| Part | Marks | What it includes |
| :-- | --: | :-- |
| Written exam | 75 | Short and long questions from every unit |
| Internal assessment | 25 | Classwork, project work and attendance |

### Tips

1. Start with the units that have the most hours.
2. Revise one unit every week.
3. Try the [model questions](/class-10/${subject.slug}/model-questions) before the exam.

> This section is a Markdown block. Edit it as plain Markdown in the admin.`,
    },
  } as unknown as (typeof syllabus.root.children)[number])

  const questionPaper = (name: string) =>
    toRichText(`This is a **sample paper** for ${name}. Replace it with the real questions in the admin.

| Time | Full marks | Pass marks |
| --- | --- | --- |
| 3 hours | 75 | 27 |

## Group A: Very short answer questions

${topics
  .slice(0, 5)
  .map((topic, i) => `${i + 1}. What do you mean by "${topic}"? (1 mark)`)
  .join('\n')}

## Group B: Short answer questions

${topics
  .slice(3, 8)
  .map((topic, i) => `${i + 1}. Explain "${topic}" with one example. (2 marks)`)
  .join('\n')}

## Group C: Long answer questions

${units.map((unit, i) => `${i + 1}. Describe the main ideas of the unit "${unit.title}". (4 marks)`).join('\n')}`)

  const samples: Pick<Resource, 'title' | 'type' | 'content' | 'year' | 'file'>[] = [
    { title: `${subject.title} syllabus`, type: 'syllabus', content: syllabus },
    ...[2081, 2080, 2079, 2078].map((year) => ({
      title: `SEE ${year} ${subject.title}`,
      type: 'past_paper' as const,
      year,
      content: questionPaper(`SEE ${year} ${subject.title}`),
      // The newest paper also shows the scanned PDF.
      file: year === 2081 ? pdf.id : undefined,
    })),
    ...[1, 2, 3].map((set) => ({
      title: `${subject.title} model questions: Set ${set}`,
      type: 'model_questions' as const,
      content: questionPaper(`${subject.title} Set ${set}`),
    })),
    {
      title: `${subject.title} specification grid`,
      type: 'spec_grid',
      content: toRichText(`This is a **sample grid**. Replace it with the official one in the admin.

## Marks by unit

| Unit | Very short | Short | Long | Total marks |
| --- | --- | --- | --- | --- |
${units.map((unit) => `| ${unit.title} | 2 | 3 | 1 | 12 |`).join('\n')}

## Question types

| Type | Marks each | What it tests |
| --- | --- | --- |
| Very short | 1 | Knowledge |
| Short | 2 | Understanding |
| Long | 4 | Application |`),
    },
    { title: `${subject.title} textbook`, type: 'textbook', file: pdf.id },
  ]

  const { docs: existing } = await payload.find({
    collection: 'resources',
    where: { subject: { equals: subject.id } },
    select: { type: true },
    pagination: false,
    depth: 0,
  })
  const added = samples.filter(({ type }) => !existing.some((doc) => doc.type === type))
  for (const sample of added) {
    await payload.create({
      collection: 'resources',
      data: { ...sample, slug: slug(sample.title), subject: subject.id, _status: 'published' },
    })
  }
  payload.logger.info(`${subject.title}: ${added.length} sample resources added`)
}
process.exit(0)
