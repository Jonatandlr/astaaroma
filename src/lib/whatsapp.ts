import type { Product, ProductVariant, Store } from '@/src/types/product'
import { currentPrice, formatPrice } from '@/src/lib/catalog'

/**
 * Enlace wa.me con mensaje prellenado.
 * Sin producto → mensaje general. Con presentación → menciona tamaño y precio.
 */
export function whatsappLink(store: Store, product?: Product, variant?: ProductVariant) {
  if (!store.whatsappNumber.trim()) return null
  const number = store.whatsappNumber.replace(/\D/g, '')
  if (!number) return null

  let message = 'Hola, ASTA AROMA. Me gustaría conocer más sobre su catálogo y disponibilidad.'
  if (product) {
    const size = variant ? ` ${variant.sizeMl} ml${variant.tester ? ' (tester)' : ''}` : ''
    const price = variant ? currentPrice(variant) : null
    message = `Hola, ASTA AROMA. Me interesa el ${product.brand} ${product.name}${size}${price !== null ? ` (${formatPrice(price)})` : ''}. ¿Podrían compartirme más información sobre su disponibilidad?`
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
