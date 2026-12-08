import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/src/lib/site'

export const dynamic = 'force-static'

/** Cloudflare antepone sus "content signals" (comentarios) a este archivo; las reglas reales son estas. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
