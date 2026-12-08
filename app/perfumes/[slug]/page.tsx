import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { productStatus, sortedVariants } from '@/src/lib/catalog'
import { genderNames, translateAccord } from '@/src/lib/labels'
import { productBySlug, productFullName, productPath, productSlug, products } from '@/src/lib/products'
import { breadcrumbJsonLd, jsonLdHtml, productJsonLd } from '@/src/lib/structured-data'
import type { Product } from '@/src/types/product'
import { AnnouncementBar } from '@/components/layout/announcement-bar'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { FloatingWhatsApp } from '@/components/layout/floating-whatsapp'
import { Bottle } from '@/components/shared/bottle'
import { ProductInfo } from '@/components/product/product-details'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return products.map((product) => ({ slug: productSlug(product) }))
}

/** Descripción armada solo con datos del catálogo (concentración, tamaños, acordes). */
function productDescription(product: Product) {
  const sizes = [...new Set(sortedVariants(product).map((variant) => variant.sizeMl))]
  const presentation = [product.concentration, sizes.length ? `${sizes.join(' y ')} ml` : null].filter(Boolean).join(', ')
  const accords = (product.accords ?? []).slice(0, 3).map((accord) => translateAccord(accord).toLowerCase())
  const parts = [
    `${productFullName(product)}${presentation ? ` (${presentation})` : ''}, perfume para ${genderNames[product.gender].toLowerCase()} en Monterrey.`,
    accords.length ? `Acordes ${accords.join(', ')}.` : null,
    'Consulta precio y disponibilidad por WhatsApp en ASTA AROMA.',
  ]
  return parts.filter(Boolean).join(' ')
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const product = productBySlug((await params).slug)
  if (!product) return {}
  const title = [productFullName(product), product.concentration].filter(Boolean).join(' ')
  const description = productDescription(product)
  return {
    title,
    description,
    alternates: { canonical: productPath(product) },
    openGraph: {
      title: `${title} | ASTA AROMA`,
      description,
      url: productPath(product),
      siteName: 'ASTA AROMA',
      locale: 'es_MX',
      type: 'website',
      images: [{ url: product.image, alt: `Fotografía de ${productFullName(product)}` }],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const product = productBySlug((await params).slug)
  if (!product) notFound()

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(productJsonLd(product))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd(product))} />
      <AnnouncementBar />
      <SiteHeader />

      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        <a href="/">Inicio</a><span aria-hidden="true">/</span>
        <a href="/#catalogo">Catálogo</a><span aria-hidden="true">/</span>
        <span aria-current="page">{productFullName(product)}</span>
      </nav>

      <article className="product-page">
        <div className="detail-image">
          <Bottle name={productFullName(product)} image={product.image} large out={productStatus(product) === 'out_of_stock'} />
        </div>
        <ProductInfo product={product} headingLevel="h1">
          <a className="text-link detail-page-link" href="/#catalogo"><ArrowLeft size={14} /> Ver todo el catálogo</a>
        </ProductInfo>
      </article>

      <SiteFooter />
      <FloatingWhatsApp />
    </main>
  )
}
