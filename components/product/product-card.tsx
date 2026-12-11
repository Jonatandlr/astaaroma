import { ArrowRight, Gift } from 'lucide-react'
import type { Product } from '@/src/types/product'
import { bestDiscount, productStatus } from '@/src/lib/catalog'
import { badgeNames } from '@/src/lib/labels'
import { productFullName, productMeta, productPath } from '@/src/lib/products'
import { openUnlessModified } from '@/src/lib/links'
import { AvailabilityBadge } from '@/components/shared/availability-badge'
import { Bottle } from '@/components/shared/bottle'
import { Price } from '@/components/shared/price'

interface ProductCardProps {
  product: Product
  onSelect: (product: Product) => void
}

/**
 * Tarjeta de la cuadrícula del catálogo. Es un enlace real a /perfumes/[slug] (lo siguen Google y
 * "abrir en otra pestaña"); un clic normal abre el modal de detalles sin salir de la página.
 */
export function ProductCard({ product, onSelect }: ProductCardProps) {
  const discount = bestDiscount(product)
  const status = productStatus(product)
  const firstBadge = product.badges[0]

  return (
    <article className="product-card" data-reveal>
      <a className="product-card-button" href={productPath(product)} onClick={openUnlessModified(() => onSelect(product))}>
        <div className="product-visual">
          <Bottle name={productFullName(product)} image={product.image} out={status === 'out_of_stock'} />
          <div className="card-tags">
            {discount !== null
              ? <span className="tag tag-offer"><Gift size={10} aria-hidden="true" /> Navidad · −{discount}%</span>
              : firstBadge && <span className="tag">{badgeNames[firstBadge] || firstBadge}</span>}
          </div>
          <AvailabilityBadge status={status} />
        </div>
        <div className="product-copy">
          <h3><span className="product-brand">{product.brand}</span> {product.name}</h3>
          <div className="product-meta">{productMeta(product) || ' '} </div>
          <Price product={product} />
        </div>
      </a>
      <a className="details-link" href={productPath(product)} onClick={openUnlessModified(() => onSelect(product))} aria-label={`Ver detalles de ${productFullName(product)}`}>Ver detalles <ArrowRight size={14} /></a>
    </article>
  )
}
