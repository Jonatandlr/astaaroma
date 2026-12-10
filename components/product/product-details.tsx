'use client'

import { useState, type ReactNode } from 'react'
import { MessageCircle, X } from 'lucide-react'
import type { Category, Product, ProductVariant } from '@/src/types/product'
import { productStatus, sortedVariants, variantLabel, variantStatus } from '@/src/lib/catalog'
import { translateAccord, translatePerformance, translatePopularity } from '@/src/lib/labels'
import { productFullName, productPath, store } from '@/src/lib/products'
import { AvailabilityBadge } from '@/components/shared/availability-badge'
import { Bottle } from '@/components/shared/bottle'
import { VariantPrice } from '@/components/shared/price'
import { WhatsAppLink } from '@/components/shared/whatsapp-link'

const categoryLabels: Record<Category, string> = {
  designer: 'Diseñador',
  niche: 'Perfumería de nicho',
  arabic: 'Perfumería árabe',
}

interface ProductDetailsProps {
  product: Product
  onClose: () => void
}

interface ProductInfoProps {
  product: Product
  headingLevel?: 'h1' | 'h2'
  headingId?: string
  /** Se muestra al final de la ficha (p. ej. el enlace a la página del perfume). */
  children?: ReactNode
}

/**
 * Ficha completa del perfume: se usa en el modal del catálogo y en /perfumes/[slug].
 * Precio, stock y tamaño dependen de la presentación elegida.
 * Acordes, notas, duración, estela, valoración, año y perfumistas vienen de Fragella
 * (guardados en products.json por `scripts/sync-perfume-images.mjs`).
 *
 * Montar con `key={product.id}` para que la presentación elegida se reinicie al cambiar de perfume.
 */
export function ProductInfo({ product, headingLevel = 'h2', headingId, children }: ProductInfoProps) {
  const variants = sortedVariants(product)
  const [selectedIndex, setSelectedIndex] = useState(() =>
    Math.max(0, variants.findIndex((variant) => variantStatus(variant) !== 'out_of_stock')))
  const variant = variants[selectedIndex]
  const status = variantStatus(variant)
  const concentration = variants.length === 1 ? [product.concentration, variantLabel(variant)] : [product.concentration]
  const Heading = headingLevel

  return (
    <div className="detail-copy">
      <span className="eyebrow">{product.brand} · {categoryLabels[product.category]}</span>
      {/* El nombre lleva la marca (oculta a la vista, ya está arriba) para que el encabezado diga "Versace Eros". */}
      <Heading id={headingId} className="detail-title"><span className="sr-only">{product.brand} </span>{product.name}</Heading>
      {concentration.some(Boolean) && <p className="detail-meta">{concentration.filter(Boolean).join(' · ')}</p>}

      {variants.length > 1 && <SizeSelector variants={variants} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />}

      <div className="detail-price"><VariantPrice variant={variant} /></div>
      <AvailabilityBadge status={status} />
      {product.description && <p className="detail-description">{product.description}</p>}

      <Accords accords={product.accords} />
      <Notes notes={product.notes} />
      <Performance product={product} />
      <Facts year={product.year} perfumers={product.perfumers} />

      <WhatsAppLink product={product} variant={variant} className="button-primary detail-cta">
        <MessageCircle size={17} />{ctaLabel(status)}
      </WhatsAppLink>
      {!store.whatsappNumber && <p className="setup-note">Contacto por WhatsApp próximamente.</p>}
      {children}
    </div>
  )
}

/** Modal del catálogo. Enlaza a la página propia del perfume. */
export function ProductDetails({ product, onClose }: ProductDetailsProps) {
  const status = productStatus(product)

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
          <Bottle name={productFullName(product)} image={product.image} large out={status === 'out_of_stock'} />
        </div>

        <ProductInfo product={product} headingId="detail-title">
          <a className="text-link detail-page-link" href={productPath(product)}>Ver página del perfume</a>
        </ProductInfo>
      </section>
    </div>
  )
}

function ctaLabel(status: ReturnType<typeof variantStatus>) {
  if (status === 'out_of_stock') return 'Consultar próxima disponibilidad'
  if (status === 'coming_soon') return 'Consultar disponibilidad'
  return 'Consultar por WhatsApp'
}

interface SizeSelectorProps {
  variants: ProductVariant[]
  selectedIndex: number
  onSelect: (index: number) => void
}

function SizeSelector({ variants, selectedIndex, onSelect }: SizeSelectorProps) {
  return (
    <div className="size-options" role="radiogroup" aria-label="Presentación">
      {variants.map((variant, index) => (
        <button
          key={variantLabel(variant)}
          type="button"
          role="radio"
          aria-checked={index === selectedIndex}
          className={`${index === selectedIndex ? 'is-active' : ''}${variantStatus(variant) === 'out_of_stock' ? ' is-out' : ''}`}
          onClick={() => onSelect(index)}
        >
          {variantLabel(variant)}
        </button>
      ))}
    </div>
  )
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

/** Duración, estela, valoración y popularidad (solo las que existan). */
function Performance({ product }: { product: Product }) {
  const items = [
    product.longevity && { label: 'Duración estimada', value: translatePerformance(product.longevity) },
    product.sillage && { label: 'Estela estimada', value: translatePerformance(product.sillage) },
    product.rating && { label: 'Valoración', value: `★ ${product.rating.toFixed(1)} / 5` },
    product.popularity && { label: 'Popularidad', value: translatePopularity(product.popularity) },
  ].filter((item): item is { label: string; value: string } => Boolean(item))
  if (items.length === 0) return null
  return (
    <div className="performance-grid" aria-label="Rendimiento estimado">
      {items.map(({ label, value }) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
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
