import type { MetadataRoute } from 'next'

/**
 * Makes /robots.txt, which keeps search engines out of the admin and shows them the sitemap.
 *
 * @returns The rules for Next.js.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/admin/' },
    sitemap: `${process.env.NEXT_PUBLIC_SERVER_URL}/sitemap.xml`,
  }
}
