import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import GithubSlugger from 'github-slugger'
import { fromMarkdown } from 'mdast-util-from-markdown'
import { gfmFromMarkdown } from 'mdast-util-gfm'
import { toString } from 'mdast-util-to-string'
import { gfm } from 'micromark-extension-gfm'
import { visit } from 'unist-util-visit'

export type Heading = { id: string; text: string; tag: string }

type TextNode = { text?: string; children?: unknown[] }

/**
 * Gets the plain text of an editor node, including any bold, italic or linked parts inside it.
 *
 * @param node - A node from the Payload editor, such as a heading.
 * @returns The text without formatting. Empty when the node has none.
 *
 * @example
 * getNodeText({ children: [{ text: 'Unit 1: ' }, { text: 'Reading' }] }) // 'Unit 1: Reading'
 */
export function getNodeText({ text, children = [] }: TextNode): string {
  return text ?? children.map((child) => getNodeText(child as TextNode)).join('')
}

/**
 * Lists every heading in Markdown text, in the order they appear.
 *
 * @param markdown - The Markdown text.
 * @param slugger - Makes the ids. Share one for the whole page, so that repeated headings get
 * different ids, such as `tips` and `tips-1`.
 * @returns The headings of every level, with the ids they have on the page.
 *
 * @example
 * getMarkdownHeadings('## Tips', new GithubSlugger()) // [{ id: 'tips', text: 'Tips', tag: 'h2' }]
 */
export function getMarkdownHeadings(markdown: string, slugger: GithubSlugger): Heading[] {
  const headings: Heading[] = []
  // Read the same way as `MarkdownBlock` does, with tables, or the ids go to the wrong headings.
  const tree = fromMarkdown(markdown, {
    extensions: [gfm()],
    mdastExtensions: [gfmFromMarkdown()],
  })

  visit(tree, 'heading', (node) => {
    const text = toString(node)
    headings.push({ id: slugger.slug(text), text, tag: `h${node.depth}` })
  })

  return headings
}

type EditorNode = {
  type: string
  tag?: string
  children?: unknown[]
  fields?: { blockType?: string; markdown?: string | null }
}

/**
 * Lists the headings for the "On this page" links of a document.
 * Includes the h2 and h3 headings from the editor and from its Markdown blocks. Empty headings are
 * left out. The ids are the same ones `RichText` puts on the page, so each link finds its heading.
 *
 * @param content - The document content from the Payload editor.
 * @returns The headings, in the order they appear.
 *
 * @example
 * getHeadings(resource.content) // [{ id: 'unit-1-reading', text: 'Unit 1: Reading', tag: 'h3' }]
 */
export function getHeadings(content: DefaultTypedEditorState): Heading[] {
  const slugger = new GithubSlugger()

  return (content.root.children as EditorNode[])
    .flatMap((node) => {
      if (node.type === 'heading') {
        const text = getNodeText(node)
        return { id: slugger.slug(text), text, tag: node.tag ?? '' }
      }
      if (node.fields?.blockType === 'markdown') {
        return getMarkdownHeadings(node.fields.markdown ?? '', slugger)
      }
      return []
    })
    .filter(({ tag, text }) => ['h2', 'h3'].includes(tag) && text.trim())
}
