import { ArrowRight } from 'lucide-react'
import type { Product } from '@/src/types/product'
import { featuredProducts, productFullName } from '@/src/lib/products'
import { Bottle } from '@/components/shared/bottle'
import { Eyebrow } from '@/components/shared/eyebrow'
import { Price } from '@/components/shared/price'

/** "Algunas favoritas": los primeros 4 productos con `featured: true`. */
export function FeaturedSection({ onSelectProduct }: { onSelectProduct: (product: Product) => void }) {
  return (
    <section className="featured-section" id="destacados" data-reveal>
      <div className="section-heading">
        <div>
          <Eyebrow>SELECCIÓN ASTA</Eyebrow>
          <h2>Algunas favoritas<span>.</span></h2>
        </div>
        <a href="#catalogo" className="text-link">Ver catálogo completo <ArrowRight size={15} /></a>
      </div>

      <div className="featured-grid">
        {featuredProducts.slice(0, 4).map((product, index) => (
          <button key={product.id} className="featured-card" data-reveal onClick={() => onSelectProduct(product)}>
            <div className={`featured-photo featured-photo-${index + 1}`}>
              <Bottle name={productFullName(product)} image={product.image} />
              <span className="featured-index">0{index + 1}</span>
              <span className="featured-arrow"><ArrowRight size={16} /></span>
            </div>
            <div className="featured-details">
              <span>{product.brand}</span>
              <strong>{product.name}</strong>
              <Price product={product} />
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
