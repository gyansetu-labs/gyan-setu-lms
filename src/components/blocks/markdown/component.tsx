import type { Root } from 'mdast'
import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { visit } from 'unist-util-visit'

import { PdfViewer } from '@/components/site/pdf-viewer'
import type { MarkdownBlock as MarkdownBlockProps } from '@/payload-types'

/** Checks that an image address is a PDF file. */
const isPdf = (src: unknown): src is string => typeof src === 'string' && /\.pdf($|[?#])/i.test(src)

/**
 * A Markdown plugin that gives each heading its id.
 *
 * @param ids - One id for each heading, in the order they appear.
 * @returns The function that adds the ids to the Markdown tree.
 */
function addHeadingIds(ids: string[]) {
  return (tree: Root) => {
    let index = 0
    visit(tree, 'heading', (node) => {
      node.data = { ...node.data, hProperties: { id: ids[index++] } }
    })
  }
}

type Props = MarkdownBlockProps & {
  /** The ids of the headings, from `getMarkdownHeadings`. */
  headingIds: string[]
}

/**
 * Shows Markdown text inside the prose styles of `RichText`, so it looks the same as the text
 * around it. A PDF is added like an image: `![Title](/api/media/file/name.pdf)`.
 */
export function MarkdownBlock({ markdown, headingIds }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, [addHeadingIds, headingIds]]}
      components={{
        table: ({ children }) => (
          <div className="lexical-table-container">
            <table>{children}</table>
          </div>
        ),
        // The viewer is a block, which HTML does not allow inside a paragraph.
        p: ({ node, children }) =>
          node?.children.some((child) => 'properties' in child && isPdf(child.properties.src)) ? (
            <div>{children}</div>
          ) : (
            <p>{children}</p>
          ),
        img: ({ src, alt }) =>
          isPdf(src) ? (
            <div className="not-prose my-8">
              <PdfViewer url={src} title={alt || 'PDF'} />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- the size of a pasted image is unknown
            <img src={src} alt={alt ?? ''} loading="lazy" />
          ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  )
}
