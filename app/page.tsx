'use client'

import { useState } from 'react'
import type { Product } from '@/src/types/product'
import { products } from '@/src/lib/products'
import { useCatalogFilters } from '@/src/hooks/use-catalog-filters'
import { useRevealOnScroll } from '@/src/hooks/use-reveal-on-scroll'

import { AnnouncementBar } from '@/components/layout/announcement-bar'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { FloatingWhatsApp } from '@/components/layout/floating-whatsapp'
import { Snowfall } from '@/components/layout/snowfall'
import { HeroSection } from '@/components/sections/hero-section'
import { CategoryStrip } from '@/components/sections/category-strip'
import { FeaturedSection } from '@/components/sections/featured-section'
import { CatalogSection } from '@/components/catalog/catalog-section'
import { OffersSection } from '@/components/sections/offers-section'
import { ServiceSection } from '@/components/sections/service-section'
import { ContactSection } from '@/components/sections/contact-section'
import { ProductDetails } from '@/components/product/product-details'

export default function HomePage() {
  const { filters, setFilter, resetFilters, filtered } = useCatalogFilters(products)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)

  useRevealOnScroll(filtered)

  return (
    <main>
      <AnnouncementBar />
      <SiteHeader onSelectGender={(gender) => setFilter('gender', gender)} />

      <HeroSection />
      <CategoryStrip onSelectGender={(gender) => setFilter('gender', gender)} />
      <FeaturedSection onSelectProduct={setActiveProduct} />
      <CatalogSection
        filters={filters}
        setFilter={setFilter}
        resetFilters={resetFilters}
        products={filtered}
        onSelectProduct={setActiveProduct}
      />
      <OffersSection onShowOffers={() => setFilter('offersOnly', true)} />
      <ServiceSection />
      <ContactSection />

      <SiteFooter />
      <FloatingWhatsApp />
      <Snowfall />
      {activeProduct && <ProductDetails key={activeProduct.id} product={activeProduct} onClose={() => setActiveProduct(null)} />}
    </main>
  )
}
