import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/content'

// Requerido por `output: 'export'`: la ruta se materializa en build.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
