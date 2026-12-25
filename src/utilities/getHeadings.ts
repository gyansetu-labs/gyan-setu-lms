import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import GithubSlugger from 'github-slugger'
import { fromMarkdown } from 'mdast-util-from-markdown'
import { toString } from 'mdast-util-to-string'

export type Heading = { id: string; text: string; tag: string }

type TextNode = { text?: string; children?: unknown[] }

/** The plain text of an editor node. */
export const getNodeText = ({ text, children }: TextNode): string =>
  text ?? (children ?? []).map((child) => getNodeText(child as TextNode)).join('')

/** The h2 and h3 headings of an editor document and its Markdown blocks, with the ids RichText gives them. */
export function getHeadings(content: DefaultTypedEditorState): Heading[] {
  const slugger = new GithubSlugger()

  return content.root.children
    .flatMap((node): Heading[] => {
      if (node.type === 'heading') {
        const text = getNodeText(node as TextNode)
        return [{ id: slugger.slug(text), text, tag: (node as { tag: string }).tag }]
      }

      const fields =
        'fields' in node ? (node.fields as { blockType?: string; markdown?: string }) : {}
      if (fields.blockType !== 'markdown' || !fields.markdown) return []

      const markdownSlugger = new GithubSlugger()
      return fromMarkdown(fields.markdown).children.flatMap((child) => {
        if (child.type !== 'heading') return []
        const text = toString(child)
        return [{ id: markdownSlugger.slug(text), text, tag: `h${child.depth}` }]
      })
    })
    .filter(({ tag, text }) => text.trim() && (tag === 'h2' || tag === 'h3'))
}
