/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SERVER_URL,
  generateRobotsTxt: true,
  exclude: ['/posts-sitemap.xml', '/pages-sitemap.xml', '/*', '/posts/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        disallow: '/admin/*',
      },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SERVER_URL}/pages-sitemap.xml`,
      `${process.env.NEXT_PUBLIC_SERVER_URL}/posts-sitemap.xml`,
    ],
  },
}
