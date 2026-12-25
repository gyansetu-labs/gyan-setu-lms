import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { render } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import RichText from '@/components/rich-text'
import { getHeadings } from '@/shared/lib-dom/md'

// The copy icon of code blocks loads a stylesheet that tests cannot read.
vi.mock('@payloadcms/ui/icons/Copy', () => ({ CopyIcon: () => null }))

const heading = (tag: string, text: string) => ({
  type: 'heading',
  tag,
  children: [{ type: 'text', text, format: 0 }],
})
const markdown = (text: string) => ({
  type: 'block',
  fields: { blockType: 'markdown', markdown: text },
})

it('gives headings the same ids as the "On this page" links', () => {
  const content = {
    root: {
      type: 'root',
      children: [
        heading('h2', 'Tips'),
        markdown('## Tips\n\n> ## Tips\n\n### ~~Old~~ **New** tips\n\nText[^1]\n\n[^1]: Note'),
        heading('h3', 'Marks'),
        markdown('## Tips\n\n## Marks'),
      ],
    },
  } as unknown as DefaultTypedEditorState

  const { container } = render(<RichText data={content} />)
  const ids = [...container.querySelectorAll('h2, h3')]
    .map(({ id }) => id)
    // Footnotes come with a hidden heading of their own.
    .filter((id) => !id.endsWith('footnote-label'))

  expect(ids).toEqual(getHeadings(content).map(({ id }) => id))
  expect(new Set(ids).size).toBe(7)
})
