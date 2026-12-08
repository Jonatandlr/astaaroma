import type { Metadata, Viewport } from 'next'
import { SITE_URL } from '@/src/lib/site'
import { jsonLdHtml, storeJsonLd } from '@/src/lib/structured-data'
import './globals.css'

const title = 'Perfumes en Monterrey | ASTA AROMA'
const description = 'Descubre nuestro catálogo de perfumes de diseñador y nicho en Monterrey. Explora fragancias, consulta precios y disponibilidad, y realiza tu pedido directamente por WhatsApp.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | ASTA AROMA' },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: 'Perfumería de diseñador y nicho en Monterrey, Nuevo León.',
    url: '/',
    siteName: 'ASTA AROMA',
    locale: 'es_MX',
    type: 'website',
    images: [{ url: '/images/brand/og-image.png', width: 1200, height: 630, alt: 'ASTA AROMA — Perfumería de diseñador y nicho en Monterrey' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/images/brand/favicon.svg' },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(storeJsonLd())} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
