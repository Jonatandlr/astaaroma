import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ASTA AROMA | Perfumería en Monterrey',
  description: 'Descubre nuestro catálogo de perfumes de diseñador y nicho en Monterrey. Explora fragancias, consulta precios y disponibilidad, y realiza tu pedido directamente por WhatsApp.',
  openGraph: {
    title: 'ASTA AROMA | Perfumería en Monterrey',
    description: 'Perfumería de diseñador y nicho en Monterrey, Nuevo León.',
    locale: 'es_MX',
    type: 'website',
  },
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
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
