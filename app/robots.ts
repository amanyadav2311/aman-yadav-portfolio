import type { MetadataRoute } from 'next'
import { site } from '@/site'

export default function robots(): MetadataRoute.Robots {
  // Crawlers must see the noindex headers on the résumé and JSON responses.
  return site.indexable
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: site.origin + '/sitemap.xml' }
    : { rules: { userAgent: '*', disallow: '/' } }
}
