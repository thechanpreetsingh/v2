import { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/config'

export const dynamic = 'force-static'

// Only real pages: search engines ignore #section links.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified,
      images: [`${siteConfig.url}/images/chanpreet-singh.jpg`],
    },
    { url: `${siteConfig.url}/archive/`, lastModified },
  ]
}
