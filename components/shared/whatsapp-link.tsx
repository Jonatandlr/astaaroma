import type { ReactNode } from 'react'
import type { Product } from '@/src/types/product'
import { store } from '@/src/lib/products'
import { whatsappLink } from '@/src/lib/whatsapp'

interface WhatsAppLinkProps {
  /** Si se pasa, el mensaje prellenado menciona ese perfume. */
  product?: Product
  children: ReactNode
  className?: string
  ariaLabel?: string
}

/** Enlace a wa.me; no renderiza nada si la tienda no tiene número configurado. */
export function WhatsAppLink({ product, children, className = '', ariaLabel }: WhatsAppLinkProps) {
  const href = whatsappLink(store, product)
  if (!href) return null
  return <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel}>{children}</a>
}
