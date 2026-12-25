import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import GithubSlugger from 'github-slugger'
import { describe, expect, it } from 'vitest'

import { getHeadings, getMarkdownHeadings, getNodeText } from './md'

describe('getNodeText', () => {
  it('returns the text of a text node', () => {
    expect(getNodeText({ text: 'Reading' })).toBe('Reading')
  })

  it('joins the text of every part, however deep it is', () => {
    const heading = {
      children: [
        { text: 'Unit 1: ' },
        { type: 'link', children: [{ text: 'Reading', format: 1 }] },
        { text: ' पढाइ' },
      ],
    }
    expect(getNodeText(heading)).toBe('Unit 1: Reading पढाइ')
  })

  it.each([
    ['nothing in it', {}],
    ['no children', { children: [] }],
    ['only a line break', { children: [{ type: 'linebreak' }] }],
    ['empty text', { text: '' }],
  ])('returns empty text for a node with %s', (_name, node) => {
    expect(getNodeText(node)).toBe('')
  })
})

const headingsIn = (markdown: string) => getMarkdownHeadings(markdown, new GithubSlugger())

describe('getMarkdownHeadings', () => {
  it('lists headings of every level in order', () => {
    expect(headingsIn('# Syllabus\n\nText\n\n## Units\n\n### Reading\n\n#### Poems')).toEqual([
      { id: 'syllabus', text: 'Syllabus', tag: 'h1' },
      { id: 'units', text: 'Units', tag: 'h2' },
      { id: 'reading', text: 'Reading', tag: 'h3' },
      { id: 'poems', text: 'Poems', tag: 'h4' },
    ])
  })

  it('leaves formatting out of the text', () => {
    expect(headingsIn('## **Unit 1:** [Reading](/reading) `now`')).toEqual([
      { id: 'unit-1-reading-now', text: 'Unit 1: Reading now', tag: 'h2' },
    ])
  })

  it('includes headings inside quotes', () => {
    expect(headingsIn('> ## Tips')).toEqual([{ id: 'tips', text: 'Tips', tag: 'h2' }])
  })

  it('does not take a table followed by a line for a heading', () => {
    const markdown = '## One\n\n| Unit | Marks |\n| --- | --- |\n| Algebra | 5 |\n---\n\n## Two'
    expect(headingsIn(markdown).map(({ id }) => id)).toEqual(['one', 'two'])
  })

  it('ignores a # inside code', () => {
    expect(headingsIn('```\n## Not a heading\n```')).toEqual([])
  })

  it.each(['', 'Only text'])('returns an empty list for %j', (markdown) => {
    expect(headingsIn(markdown)).toEqual([])
  })

  it('numbers repeated headings, also across texts that share a slugger', () => {
    const slugger = new GithubSlugger()
    const ids = ['## Tips\n\n## Tips', '## Tips'].flatMap((markdown) =>
      getMarkdownHeadings(markdown, slugger).map(({ id }) => id),
    )
    expect(ids).toEqual(['tips', 'tips-1', 'tips-2'])
  })
})

const heading = (tag: string, text: string) => ({ type: 'heading', tag, children: [{ text }] })
const paragraph = (text: string) => ({ type: 'paragraph', children: [{ text }] })
const markdown = (text?: string | null) => ({
  type: 'block',
  fields: { blockType: 'markdown', markdown: text },
})
const documentWith = (...children: unknown[]) =>
  ({ root: { children } }) as unknown as DefaultTypedEditorState

describe('getHeadings', () => {
  it('lists headings from the editor and from Markdown blocks in order', () => {
    const content = documentWith(
      heading('h2', 'About the course'),
      paragraph('Text'),
      markdown('## Units\n\n### Unit 1: Reading'),
      heading('h3', 'Marks'),
    )

    expect(getHeadings(content)).toEqual([
      { id: 'about-the-course', text: 'About the course', tag: 'h2' },
      { id: 'units', text: 'Units', tag: 'h2' },
      { id: 'unit-1-reading', text: 'Unit 1: Reading', tag: 'h3' },
      { id: 'marks', text: 'Marks', tag: 'h3' },
    ])
  })

  it('only lists h2 and h3', () => {
    const content = documentWith(
      ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((tag) => heading(tag, `Editor ${tag}`)),
      markdown('# One\n\n## Two\n\n### Three\n\n#### Four'),
    )

    expect(getHeadings(content).map(({ text }) => text)).toEqual([
      'Editor h2',
      'Editor h3',
      'Two',
      'Three',
    ])
  })

  it('gives repeated headings different ids across the whole document', () => {
    const content = documentWith(
      heading('h2', 'Tips'),
      markdown('## Tips'),
      markdown('## Tips'),
      heading('h2', 'Tips'),
    )

    expect(getHeadings(content).map(({ id }) => id)).toEqual(['tips', 'tips-1', 'tips-2', 'tips-3'])
  })

  it('counts headings it does not list, because they have an id on the page too', () => {
    const content = documentWith(heading('h4', 'Tips'), heading('h2', 'Tips'))
    expect(getHeadings(content)).toEqual([{ id: 'tips-1', text: 'Tips', tag: 'h2' }])
  })

  it('keeps Nepali headings', () => {
    expect(getHeadings(documentWith(heading('h2', 'पाठ एक')))).toEqual([
      { id: 'पाठ-एक', text: 'पाठ एक', tag: 'h2' },
    ])
  })

  it('leaves out empty headings', () => {
    expect(getHeadings(documentWith(heading('h2', ''), heading('h2', '  ')))).toEqual([])
  })

  it.each([
    ['no content', []],
    ['an empty Markdown block', [markdown(''), markdown(null), markdown()]],
    ['another kind of block', [{ type: 'block', fields: { blockType: 'banner' } }]],
  ])('returns an empty list for %s', (_name, children) => {
    expect(getHeadings(documentWith(...children))).toEqual([])
  })
})
