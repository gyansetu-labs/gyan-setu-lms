import React from 'react'
import ReactMarkdown from 'react-markdown'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

import { PdfViewer } from '@/components/site/pdf-viewer'
import type { MarkdownBlock as MarkdownBlockProps } from '@/payload-types'

const isPdf = (src: unknown): src is string => typeof src === 'string' && /\.pdf($|[?#])/i.test(src)

// Rendered inside the prose styles of RichText, so it looks the same as the text around it.
// A PDF is added like an image: ![Title](/api/media/file/name.pdf)
export function MarkdownBlock({ markdown }: MarkdownBlockProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug]}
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
