import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return host ? [{ url: `https://${host}`, lastModified: new Date() }] : []
}
