// Every variable in .env.example is listed here. Add new ones to both files.
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      /** PostgreSQL connection string. */
      DATABASE_URL: string

      /** S3 storage for files uploaded in the admin. */
      S3_ENDPOINT: string
      S3_REGION: string
      S3_BUCKET: string
      S3_ACCESS_KEY_ID: string
      S3_SECRET_ACCESS_KEY: string
      /** Public CDN address of the bucket, without a trailing slash. Not set in development. */
      S3_PUBLIC_URL?: string

      /** Used to encrypt JWT tokens. */
      PAYLOAD_SECRET: string

      /** Public site URL without a trailing slash. */
      NEXT_PUBLIC_SERVER_URL: string

      /** Tag Manager for public production pages. */
      NEXT_PUBLIC_GTM_ID?: string

      /** Used to validate preview requests. */
      PREVIEW_SECRET: string

      /**
       * Emails contact form messages to the team. Not set in development, where nothing is emailed.
       * The token needs the "Email Sending Write" permission, and the address must be a verified
       * destination address in Cloudflare.
       */
      CLOUDFLARE_ACCOUNT_ID?: string
      CLOUDFLARE_EMAIL_TOKEN?: string
      INQUIRY_EMAIL_TO?: string

      /** Set by CI services, not in .env files. */
      CI?: string
    }
  }
}

// If this file has no import/export statements (i.e. is a script)
// convert it into a module by adding an empty export statement.
export {}
