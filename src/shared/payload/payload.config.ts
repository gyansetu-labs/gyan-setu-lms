import { postgresAdapter } from '@payloadcms/db-postgres'
import sharp from 'sharp'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { Courses } from '@/db/collections/courses'
import { Inquiries } from '@/db/collections/inquiries'
import { Media } from '@/db/collections/media'
import { Pages } from '@/db/collections/pages'
import { Programs } from '@/db/collections/programs'
import { Resources } from '@/db/collections/resources'
import { Routines } from '@/db/collections/routines'
import { Subjects } from '@/db/collections/subjects'
import { TeamMembers } from '@/db/collections/team-members'
import { Users } from '@/db/collections/users'
import { Footer } from '@/components/footer/config'
import { Header } from '@/components/header/config'
import { plugins } from './plugins'
import { defaultLexical } from './fields/default-lexical'

const filename = fileURLToPath(import.meta.url)
const srcDir = path.resolve(path.dirname(filename), '../..')

export default buildConfig({
  admin: {
    components: {
      beforeLogin: ['@/components/admin/login/before-login'],
      graphics: {
        Logo: '@/components/Logo/Logo#AdminLogo',
        Icon: '@/components/Logo/Logo#AdminIcon',
      },
    },
    meta: {
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/logo.svg' }],
      //todo
      // openGraph: {
      //   images: [{ url: `${process.env.NEXT_PUBLIC_SERVER_URL}/logo.svg`, alt: 'Gyan Setu' }],
      // },
    },
    importMap: {
      baseDir: srcDir,
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: postgresAdapter({
    migrationDir: path.resolve(srcDir, 'db/migrations'),
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  collections: [
    Programs,
    Subjects,
    Resources,
    Routines,
    Courses,
    Inquiries,
    TeamMembers,
    Pages,
    Media,
    Users,
  ],
  cors: [process.env.NEXT_PUBLIC_SERVER_URL],
  globals: [Header, Footer],
  plugins,
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(srcDir, 'payload-types.ts'),
  },
})
