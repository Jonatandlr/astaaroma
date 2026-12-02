import type { ReactNode } from 'react'
import type { Product, ProductVariant } from '@/src/types/product'
import { store } from '@/src/lib/products'
import { whatsappLink } from '@/src/lib/whatsapp'

interface WhatsAppLinkProps {
  /** Si se pasa, el mensaje prellenado menciona ese perfume. */
  product?: Product
  /** Presentación elegida: el mensaje incluye su tamaño y precio. */
  variant?: ProductVariant
  children: ReactNode
  className?: string
  ariaLabel?: string
}

/** Enlace a wa.me; no renderiza nada si la tienda no tiene número configurado. */
export function WhatsAppLink({ product, variant, children, className = '', ariaLabel }: WhatsAppLinkProps) {
  const href = whatsappLink(store, product, variant)
  if (!href) return null
  return <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel}>{children}</a>
}
