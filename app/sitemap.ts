import type { MetadataRoute } from 'next'
import { productPath, products } from '@/src/lib/products'
import { SITE_URL, absoluteUrl } from '@/src/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    ...products.map((product) => ({ url: absoluteUrl(productPath(product)), changeFrequency: 'weekly' as const, priority: 0.8 })),
  ]
}
