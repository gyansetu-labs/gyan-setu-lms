import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)
const site = new URL(process.env.NEXT_PUBLIC_SERVER_URL)
const cdn = process.env.S3_PUBLIC_URL && new URL(process.env.S3_PUBLIC_URL)

const nextConfig: NextConfig = {
  // Temporarily required on Windows until Next.js fixes Turbopack Sass resolution.
  // See: https://github.com/vercel/next.js/issues/86431
  sassOptions: {
    loadPaths: ['./node_modules/@payloadcms/ui/dist/scss/'],
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
    qualities: [100],
    remotePatterns: [
      {
        hostname: site.hostname,
        port: site.port,
        protocol: site.protocol === 'https:' ? 'https' : 'http',
      },
      ...(cdn ? [{ protocol: 'https' as const, hostname: cdn.hostname }] : []),
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/:path((?!ie-incompatible.html$).*)',
        has: [{ type: 'header', key: 'user-agent', value: '(.*Trident.*)' }],
        destination: '/ie-incompatible.html',
        permanent: false,
      },
    ]
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
