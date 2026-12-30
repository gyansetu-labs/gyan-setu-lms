import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField, type FieldHook, type Tab, type TextFieldSingleValidation } from 'payload'

import { getResourceType } from '@/shared/lib/resource-types'
import { toPath, toSlug } from '@/shared/lib/slug'

/** Pages in the code. Only the exact path is taken, so `team/history` is still free. */
const takenPaths = ['contact', 'team']

/** First parts that belong to the admin or to built-in pages, with everything below them. */
const takenFolders = ['admin', 'api', 'preview', 'routines', 'study-materials']

const takenMessage = 'The site already has a page here.'

/**
 * Checks the path of a page before it is published. It must not be empty, and it must not be the
 * address of a built-in page, because the built-in page would show instead. That includes the
 * classes, their subjects, and the study materials and courses of a subject.
 *
 * Payload checks separately that no other page has the same path.
 *
 * @param value - The path, already cleaned by `toPath`.
 * @param options - What Payload passes. The request is used to look up the classes.
 * @returns `true` when the path can be used, or the message to show to the editor.
 *
 * @example
 * // With a class at /class-10 that has the subject science:
 * await validatePath('class-10/exam-tips', options) // true
 * await validatePath('class-10/science', options) // 'The site already has a page here.'
 */
export const validatePath: TextFieldSingleValidation = async (value, { event, req }) => {
  if (!value) return 'Enter the path of the page, such as about-us or class-10/exam-tips.'
  if (event === 'onChange') return true // The full check runs when the page is published.

  const [first, second, third] = value.split('/')
  if (takenPaths.includes(value) || takenFolders.includes(first!)) return takenMessage

  const { docs } = await req.payload.find({
    collection: 'programs',
    where: { slug: { equals: first } },
    limit: 1,
    depth: 1,
    req,
  })
  const program = docs[0]
  if (!program) return true
  if (!second) return takenMessage

  const hasSubject = program.subjects?.some(
    (subject) => typeof subject === 'object' && subject.slug === second,
  )
  if (!hasSubject) return true

  const isBuiltIn = !third || third === 'courses' || getResourceType(third) !== undefined
  return isBuiltIn ? takenMessage : true
}

type Slugify = NonNullable<NonNullable<Parameters<typeof slugField>[0]>['slugify']>

/**
 * Makes the path from the title of a new page, or cleans the path an editor typed.
 * A slash in the title does not start a new part of the path.
 *
 * @param args - What Payload passes: the page and the text to convert, a title or a path.
 * @returns The path, or `undefined` when the text has no English letters or numbers.
 */
export const generatePath: Slugify = ({ data, valueToSlugify }) => {
  if (typeof valueToSlugify !== 'string') return undefined
  const convert = valueToSlugify === data?.title ? toSlug : toPath
  return convert(valueToSlugify) || undefined
}

/**
 * Payload hook that cleans the path before it is checked and saved.
 * An empty path becomes `null`, because two pages cannot both have the same empty text.
 *
 * @param args - What Payload passes. Only `value`, the path, is used.
 * @returns The clean path.
 */
export const cleanPath: FieldHook = ({ value }) =>
  typeof value === 'string' ? toPath(value) || null : value

/**
 * The path of a page: its full address on the site without the first slash, such as `about-us` or
 * `class-10/exam-tips`. It works like Payload's slug field, so it is made from the title until an
 * editor changes it, and two pages cannot have the same one.
 */
export const pathField = slugField({
  name: 'path',
  slugify: generatePath,
  overrides: (row) => ({
    ...row,
    fields: row.fields.map((field) =>
      field.type === 'text'
        ? ({
            ...field,
            label: 'Path',
            hooks: { beforeValidate: [cleanPath] },
            validate: validatePath,
          } as typeof field)
        : field,
    ),
  }),
})

/**
 * The SEO tab of a document in the admin: the title, description and image that search engines and
 * shared links show, with a preview of the search result. The values are saved in `meta`.
 *
 * @example
 * { type: 'tabs', tabs: [contentTab, seoTab] }
 */
export const seoTab: Tab = {
  name: 'meta',
  label: 'SEO',
  fields: [
    OverviewField({
      titlePath: 'meta.title',
      descriptionPath: 'meta.description',
      imagePath: 'meta.image',
    }),
    MetaTitleField({
      hasGenerateFn: true,
    }),
    MetaImageField({
      relationTo: 'media',
    }),

    MetaDescriptionField({}),
    PreviewField({
      // if the `generateUrl` function is configured
      hasGenerateFn: true,

      // field paths to match the target field for data
      titlePath: 'meta.title',
      descriptionPath: 'meta.description',
    }),
  ],
}
