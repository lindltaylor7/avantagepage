import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { WhatsAppButton } from '@/components/site'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' })
export const metadata: Metadata = {
  metadataBase: new URL('https://avantage.group'),
  title: 'Avantage Group | Investigación, tecnología y marketing',
  description: 'Acompañamos tesis, investigaciones y proyectos digitales con estrategia, evidencia y propósito.',
  generator: 'Avantage Group',
  icons: {
    icon: [
      { url: '/images/logo-symbol.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo-symbol.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/images/logo-symbol.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/images/logo-symbol.png',
  },
  openGraph: {
    title: 'Avantage Group | Investigación, tecnología y marketing',
    description: 'Acompañamos tesis, investigaciones y proyectos digitales con estrategia, evidencia y propósito.',
    images: [{ url: '/images/logo.png', width: 860, height: 654, alt: 'Avantage Group' }],
    siteName: 'Avantage Group',
  }
}
export const viewport: Viewport = { colorScheme: 'dark light', themeColor: '#0A0D0D' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${poppins.variable} font-sans`}>
        {children}
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
