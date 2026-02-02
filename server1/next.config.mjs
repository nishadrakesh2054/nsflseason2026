import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  typescript: {
    ignoreBuildErrors: true,
  },
  env: {
    DATABASE_URI: process.env.DATABASE_URI,


    PAYLOAD_SECRET: process.env.PAYLOAD_SECRET,
    SESSION_SECRET: process.env.SESSION_SECRET,
   
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
    ADMIN_EMAIL: process.env.ADMIN_EMAIL,
    PORT: process.env.PORT,
  

    YOUTUBE_API_KEY: process.env.YOUTUBE_API_KEY,
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
