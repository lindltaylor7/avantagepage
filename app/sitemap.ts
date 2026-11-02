import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/content'
import { posts } from '@/lib/posts'

// Requerido por `output: 'export'`: la ruta se materializa en build.
export const dynamic = 'force-static'

// `trailingSlash: true` en next.config.mjs, así que las URLs canónicas
// del sitio llevan barra final. El sitemap debe declarar exactamente esas.
type Ruta = {
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  lastModified?: string
}

const routes: Ruta[] = [
  { path: '/', priority: 1, changeFrequency: 'monthly' },
  { path: '/tesis/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/investigacion-academica/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/blog/', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/contacto/', priority: 0.8, changeFrequency: 'yearly' },
  { path: '/consultoria/', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/nosotros/', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/portafolio/', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/faq/', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/privacidad/', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/terminos/', priority: 0.2, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date()

  // Cada artículo declara su propia fecha real de actualización, no la del
  // build: mover la fecha de todo el sitio en cada despliegue no aporta
  // información y resta credibilidad al `lastmod`.
  const articulos: Ruta[] = posts.map((p) => ({
    path: `/blog/${p.slug}/`,
    priority: 0.7,
    changeFrequency: 'yearly',
    lastModified: p.actualizado ?? p.publicado,
  }))

  return [...routes, ...articulos].map(
    ({ path, priority, changeFrequency, lastModified }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: lastModified ? new Date(`${lastModified}T12:00:00Z`) : ahora,
      changeFrequency,
      priority,
    }),
  )
}
