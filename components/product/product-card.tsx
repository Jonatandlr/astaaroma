import { ArrowRight } from 'lucide-react'
import type { Product } from '@/src/types/product'
import { bestDiscount, productStatus } from '@/src/lib/catalog'
import { badgeNames } from '@/src/lib/labels'
import { productFullName, productMeta } from '@/src/lib/products'
import { AvailabilityBadge } from '@/components/shared/availability-badge'
import { Bottle } from '@/components/shared/bottle'
import { Price } from '@/components/shared/price'

interface ProductCardProps {
  product: Product
  onSelect: (product: Product) => void
}

/** Tarjeta de la cuadrícula del catálogo. Al hacer clic abre el modal de detalles. */
export function ProductCard({ product, onSelect }: ProductCardProps) {
  const discount = bestDiscount(product)
  const status = productStatus(product)
  const firstBadge = product.badges[0]

  return (
    <article className="product-card" data-reveal>
      <button className="product-card-button" onClick={() => onSelect(product)} aria-label={`Ver detalles de ${productFullName(product)}`}>
        <div className="product-visual">
          <Bottle name={productFullName(product)} image={product.image} out={status === 'out_of_stock'} />
          <div className="card-tags">
            {discount !== null
              ? <span className="tag tag-offer">Oferta · {discount}%</span>
              : firstBadge && <span className="tag">{badgeNames[firstBadge] || firstBadge}</span>}
          </div>
          <AvailabilityBadge status={status} />
        </div>
        <div className="product-copy">
          <span className="product-brand">{product.brand}</span>
          <h3>{product.name}</h3>
          <div className="product-meta">{productMeta(product) || ' '} </div>
          <Price product={product} />
        </div>
      </button>
      <button className="details-link" onClick={() => onSelect(product)}>Ver detalles <ArrowRight size={14} /></button>
    </article>
  )
}
