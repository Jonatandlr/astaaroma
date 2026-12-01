import { MessageCircle, X } from 'lucide-react'
import type { Product } from '@/src/types/product'
import { translateAccord, translatePerformance } from '@/src/lib/labels'
import { productFullName, productMeta, store } from '@/src/lib/products'
import { AvailabilityBadge } from '@/components/shared/availability-badge'
import { Bottle } from '@/components/shared/bottle'
import { Price } from '@/components/shared/price'
import { WhatsAppLink } from '@/components/shared/whatsapp-link'

interface ProductDetailsProps {
  product: Product | null
  onClose: () => void
}

/**
 * Modal con la ficha completa del perfume.
 * Acordes, notas, duración, estela, año y perfumistas vienen de la API de Fragella
 * (guardados en products.json por `scripts/sync-perfume-images.mjs`).
 */
export function ProductDetails({ product, onClose }: ProductDetailsProps) {
  if (!product) return null

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={(event) => { if (event.key === 'Escape') onClose() }}
    >
      <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar detalles"><X size={18} /></button>

        <div className="detail-image">
          <Bottle name={productFullName(product)} image={product.image} large out={product.status === 'out_of_stock'} />
        </div>

        <div className="detail-copy">
          <span className="eyebrow">{product.brand} · {product.category === 'niche' ? 'Perfumería de nicho' : 'Diseñador'}</span>
          <h2 id="detail-title">{product.name}</h2>
          {productMeta(product) && <p className="detail-meta">{productMeta(product)}</p>}
          <div className="detail-price"><Price product={product} /></div>
          <AvailabilityBadge status={product.status} />
          {product.description && <p className="detail-description">{product.description}</p>}

          <Accords accords={product.accords} />
          <Notes notes={product.notes} />
          <Performance longevity={product.longevity} sillage={product.sillage} />
          <Facts year={product.year} perfumers={product.perfumers} />

          <WhatsAppLink product={product} className="button-primary detail-cta">
            <MessageCircle size={17} />{ctaLabel(product.status)}
          </WhatsAppLink>
          {!store.whatsappNumber && <p className="setup-note">Contacto por WhatsApp próximamente.</p>}
        </div>
      </section>
    </div>
  )
}

function ctaLabel(status: Product['status']) {
  if (status === 'out_of_stock') return 'Consultar próxima disponibilidad'
  if (status === 'coming_soon') return 'Consultar disponibilidad'
  return 'Consultar por WhatsApp'
}

function Accords({ accords }: { accords?: string[] }) {
  if (!accords?.length) return null
  return (
    <section className="accords-block" aria-label="Acordes principales">
      <span className="detail-kicker">Acordes principales</span>
      <ul className="accord-list">
        {accords.slice(0, 6).map((accord) => <li key={accord}>{translateAccord(accord)}</li>)}
      </ul>
    </section>
  )
}

/** Pirámide olfativa: salida / corazón / fondo (oculta los grupos vacíos). */
function Notes({ notes }: { notes: Product['notes'] }) {
  const groups = ([['Salida', notes.top], ['Corazón', notes.heart], ['Fondo', notes.base]] as const)
    .filter(([, values]) => values.length > 0)
  if (groups.length === 0) return null
  return (
    <div className="notes-grid">
      {groups.map(([label, values]) => <div key={label}><span>{label}</span><p>{values.join(', ')}</p></div>)}
    </div>
  )
}

function Performance({ longevity, sillage }: { longevity?: string | null; sillage?: string | null }) {
  if (!longevity && !sillage) return null
  return (
    <div className="performance-grid" aria-label="Rendimiento estimado">
      {longevity && <div><span>Duración estimada</span><strong>{translatePerformance(longevity)}</strong></div>}
      {sillage && <div><span>Estela estimada</span><strong>{translatePerformance(sillage)}</strong></div>}
    </div>
  )
}

function Facts({ year, perfumers }: { year?: number | null; perfumers?: string[] }) {
  if (!year && !perfumers?.length) return null
  return (
    <dl className="detail-facts">
      {year ? <div><dt>Año</dt><dd>{year}</dd></div> : null}
      {perfumers?.length ? <div><dt>Perfumista{perfumers.length > 1 ? 's' : ''}</dt><dd>{perfumers.join(', ')}</dd></div> : null}
    </dl>
  )
}
