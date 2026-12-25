import { MediaBlock } from '@/components/blocks/media-block/component'
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'

import { MarkdownBlock } from '@/components/blocks/markdown/component'

import { Media } from '@/components/Media'
import { PdfViewer } from '@/components/site/pdf-viewer'
import type {
  Media as MediaDoc,
  CallToActionBlock as CTABlockProps,
  MarkdownBlock as MarkdownBlockProps,
  MediaBlock as MediaBlockProps,
} from '@/payload-types'
import { CallToActionBlock } from '@/components/blocks/call-to-action/component'
import { getDocumentHref, type DocumentReference } from '@/shared/lib/get-document-href'
import { getMarkdownHeadings, getNodeText } from '@/shared/lib-dom/md'
import { cn } from '@/shared/lib/ui'
import GithubSlugger from 'github-slugger'

type NodeTypes =
  DefaultNodeTypes | SerializedBlockNode<CTABlockProps | MediaBlockProps | MarkdownBlockProps>

/**
 * Finds the address of a page that is linked inside the text.
 *
 * @param args - The link from the editor. Its document must be loaded, not only its id.
 * @returns The address, such as `/about-us`.
 * @throws If the linked document is only an id.
 */
const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const doc = linkNode.fields.doc as unknown as DocumentReference
  if (typeof doc.value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  return getDocumentHref(doc) ?? '/'
}

/** An image inserted in the text, with its caption and credit line. */
function UploadFigure({ media }: { media: MediaDoc }) {
  return (
    <figure className="not-prose my-8">
      <Media
        resource={media}
        imgClassName="h-auto max-h-[28rem] w-auto rounded-lg border border-border object-contain"
      />
      {(media.caption || media.credit) && (
        <figcaption className="mt-3 max-w-[40rem] text-sm leading-relaxed text-muted-foreground">
          {media.caption && (
            <RichText data={media.caption} enableGutter={false} enableProse={false} />
          )}
          {media.credit && (
            <span className="mt-1 block text-xs opacity-80">Image: {media.credit}</span>
          )}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * Decides how each part of the editor content is shown.
 * Headings get an id, so a page can link to them. `getHeadings` makes the matching list.
 *
 * @param slugger - Makes the heading ids. Use a new one for each document.
 * @returns The converters for Payload's `RichText`.
 */
const createConverters =
  (slugger: GithubSlugger): JSXConvertersFunction<NodeTypes> =>
  ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const Tag = node.tag
      return <Tag id={slugger.slug(getNodeText(node))}>{nodesToJSX({ nodes: node.children })}</Tag>
    },
    ...LinkJSXConverter({ internalDocToHref }),
    upload: ({ node }) => {
      if (node.relationTo !== 'media' || typeof node.value !== 'object') return null
      const media = node.value as MediaDoc
      if (media.mimeType?.startsWith('image/')) return <UploadFigure media={media} />
      if (media.mimeType !== 'application/pdf' || !media.url) return null
      return (
        <div className="not-prose my-8">
          <PdfViewer url={media.url} title={media.alt || media.filename || 'PDF'} />
        </div>
      )
    },
    blocks: {
      mediaBlock: ({ node }) => (
        <MediaBlock
          className="col-start-1 col-span-3"
          imgClassName="m-0"
          {...node.fields}
          captionClassName="mx-auto max-w-[48rem]"
          enableGutter={false}
          disableInnerContainer={true}
        />
      ),
      markdown: ({ node }) => (
        <MarkdownBlock
          {...node.fields}
          headingIds={getMarkdownHeadings(node.fields.markdown, slugger).map(({ id }) => id)}
        />
      ),
      cta: ({ node }) => <CallToActionBlock {...node.fields} />,
    },
  })

type Props = {
  data: DefaultTypedEditorState
  /** Adds the page margins on both sides. */
  enableGutter?: boolean
  /** Adds the text styles for headings, lists and paragraphs. */
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

/** Shows content written in the Payload editor, including images, PDFs and blocks. */
export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props
  return (
    <ConvertRichText
      converters={createConverters(new GithubSlugger())}
      className={cn(
        'payload-richtext',
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert': enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
