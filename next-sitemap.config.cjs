/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SERVER_URL,
  generateRobotsTxt: true,
  exclude: ['/pages-sitemap.xml', '/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        disallow: '/admin/*',
      },
    ],
    additionalSitemaps: [`${process.env.NEXT_PUBLIC_SERVER_URL}/pages-sitemap.xml`],
  },
}
