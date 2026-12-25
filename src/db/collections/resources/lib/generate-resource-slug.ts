import { slug } from 'github-slugger'
import type { slugField } from 'payload'

type Slugify = NonNullable<NonNullable<Parameters<typeof slugField>[0]>['slugify']>

/**
 * Makes the slug of a resource from its title. Payload's own version drops Nepali letters, and this
 * one keeps them.
 *
 * @param args - What Payload passes. Only `valueToSlugify`, the title or typed slug, is used.
 * @returns The slug, or an empty string when there is no title yet.
 */
export const generateResourceSlug: Slugify = ({ valueToSlugify }) =>
  slug(String(valueToSlugify ?? '').trim())
