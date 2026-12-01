import type { Product, Store } from '@/src/types/product'
import { currentPrice, formatPrice } from '@/src/lib/catalog'

export function whatsappLink(store: Store, product?: Product) {
  if (!store.whatsappNumber.trim()) return null
  const number = store.whatsappNumber.replace(/\D/g, '')
  if (!number) return null
  const message = product
    ? `Hola, ASTA AROMA. Me interesa el ${product.brand} ${product.name}${currentPrice(product) !== null ? ` (${formatPrice(currentPrice(product)!)})` : ''}. ¿Podrían compartirme más información sobre su disponibilidad?`
    : 'Hola, ASTA AROMA. Me gustaría conocer más sobre su catálogo y disponibilidad.'
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
