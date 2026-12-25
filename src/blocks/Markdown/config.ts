import type { Block } from 'payload'

export const Markdown: Block = {
  slug: 'markdown',
  interfaceName: 'MarkdownBlock',
  labels: { singular: 'Markdown', plural: 'Markdown' },
  fields: [
    {
      name: 'markdown',
      type: 'code',
      label: false,
      required: true,
      admin: {
        language: 'markdown',
        description:
          'Paste or write Markdown. Headings, lists, tables and links all work. Show a PDF with ![Title](/api/media/file/name.pdf).',
      },
    },
  ],
}
