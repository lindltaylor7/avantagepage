import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { WhatsAppButton, Analytics } from '@/components/site'
import { SITE_URL, WHATSAPP_NUMBER, CONTACT_EMAIL, BRANCHES, MAIN_BRANCH } from '@/lib/content'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Avantage Group | Asesoría de tesis e investigación académica',
  description:
    'Asesoría metodológica de tesis y acompañamiento en investigación académica y publicación científica. Pregrado, maestría y doctorado. Perú, 100 % online.',
  generator: 'Avantage Group',
  icons: {
    icon: [
      { url: '/images/logo-symbol-sm.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo-symbol.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/images/logo-symbol.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/images/logo-symbol-sm.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    title: 'Avantage Group | Asesoría de tesis e investigación académica',
    description:
      'Asesoría metodológica de tesis y acompañamiento en investigación académica y publicación científica. Perú, 100 % online.',
    images: [{ url: '/images/logo.png', width: 860, height: 654, alt: 'Avantage Group' }],
    siteName: 'Avantage Group',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { colorScheme: 'dark light', themeColor: '#0A0D0D' }

/**
 * Entidad de marca. Un solo grafo con la organización y el sitio web, de modo
 * que todas las páginas apunten por `@id` a la misma entidad en lugar de
 * repetir los datos.
 *
 * Solo contiene información real y visible en el sitio: ni valoraciones, ni
 * reseñas, ni acreditaciones, ni precios.
 */
/** Una sucursal en el formato `PostalAddress` de schema.org. */
function postalAddress(branch: (typeof BRANCHES)[number]) {
  return {
    '@type': 'PostalAddress',
    streetAddress: branch.street,
    addressLocality: branch.city,
    addressCountry: 'PE',
  }
}

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Avantage Group',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo.png`,
        width: 860,
        height: 654,
      },
      description:
        'Asesoría de tesis para pregrado, maestría y doctorado, investigación académica y publicación de artículos científicos.',
      knowsAbout: [
        'Metodología de la investigación',
        'Asesoría de tesis',
        'Tesis de pregrado',
        'Tesis de maestría y doctorado',
        'Análisis estadístico',
        'Artículos científicos',
        'Publicación científica',
        'Redacción académica',
      ],
      areaServed: { '@type': 'Country', name: 'Perú' },
      // `address` admite un solo valor en la mayoría de consumidores, así que
      // lleva la sede principal; las dos se declaran en `location`, que es la
      // propiedad pensada para organizaciones con varias sedes.
      address: postalAddress(MAIN_BRANCH),
      location: BRANCHES.map((branch) => ({
        '@type': 'Place',
        '@id': `${SITE_URL}/#sucursal-${branch.id}`,
        name: `Avantage Group · Sucursal ${branch.city}`,
        address: postalAddress(branch),
      })),
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: `+${WHATSAPP_NUMBER}`,
          contactType: 'customer service',
          availableLanguage: ['es'],
          areaServed: 'PE',
        },
      ],
      email: CONTACT_EMAIL,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Avantage Group',
      description:
        'Asesoría de tesis e investigación académica en Perú, con una biblioteca de recursos sobre metodología, estadística y publicación científica.',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'es',
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${poppins.variable} font-sans`}>
        {/* El hero del inicio y el de las páginas interiores es un fondo CSS:
            sin este preload el navegador no lo descubre hasta haber descargado
            la hoja de estilos, lo que retrasa el LCP. Next eleva el <link> al
            <head>; declararlo aquí evita que se emita por duplicado. */}
        <link
          rel="preload"
          as="image"
          href="/images/research-hero.avif"
          type="image/avif"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {children}
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
