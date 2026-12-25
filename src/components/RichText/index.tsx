import { MediaBlock } from '@/blocks/MediaBlock/Component'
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

import { CodeBlock, CodeBlockProps } from '@/blocks/Code/Component'
import { MarkdownBlock } from '@/blocks/Markdown/Component'

import { Media } from '@/components/Media'
import { PdfViewer } from '@/components/site/pdf-viewer'
import type {
  BannerBlock as BannerBlockProps,
  Media as MediaDoc,
  CallToActionBlock as CTABlockProps,
  MarkdownBlock as MarkdownBlockProps,
  MediaBlock as MediaBlockProps,
} from '@/payload-types'
import { BannerBlock } from '@/blocks/Banner/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { getNodeText } from '@/utilities/getHeadings'
import { cn } from '@/utilities/ui'
import GithubSlugger from 'github-slugger'

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<
      CTABlockProps | MediaBlockProps | BannerBlockProps | CodeBlockProps | MarkdownBlockProps
    >

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  const slug = value.slug
  return relationTo === 'posts' ? `/posts/${slug}` : `/${slug}`
}

// Images inserted in rich text render as a figure with the media's caption and credit line.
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

// Headings get an id, so a page can link to them. See getHeadings for the matching list.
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
      banner: ({ node }) => <BannerBlock className="col-start-2 mb-4" {...node.fields} />,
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
      code: ({ node }) => <CodeBlock className="col-start-2" {...node.fields} />,
      markdown: ({ node }) => <MarkdownBlock {...node.fields} />,
      cta: ({ node }) => <CallToActionBlock {...node.fields} />,
    },
  })

type Props = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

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
