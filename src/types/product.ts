export type Gender = 'men' | 'women' | 'unisex'
export type Category = 'designer' | 'niche' | 'arabic'
export type Availability = 'available' | 'out_of_stock' | 'coming_soon' | 'low_stock'
export type ProductBadge = 'nuevo' | 'mas_vendido' | 'destacado' | 'edicion_limitada' | 'exclusivo'

/** Una presentación (tamaño) del perfume, con su propio precio y stock. */
export interface ProductVariant {
  sizeMl: number
  stockQuantity: number
  price: number | null
  salePrice: number | null
  /** Solo para forzar 'coming_soon'; si no se pone, se calcula con stockQuantity. */
  status?: Availability
  /** Tester: mismo perfume, sin caja/tapa de venta, normalmente más barato. */
  tester?: boolean
}

export interface Product {
  // ── Campos que se llenan a mano ──
  /** `_id` de Fragella cuando existe (así el sync sabe exactamente qué perfume es). */
  id: string
  brand: string
  name: string
  concentration: string | null
  gender: Gender
  category: Category
  visible: boolean
  featured: boolean
  badges: ProductBadge[]
  description: string
  currency: 'MXN'
  variants: ProductVariant[]

  // ── Campos que llena scripts/sync-perfume-images.mjs desde Fragella ──
  image: string
  notes: { top: string[]; heart: string[]; base: string[] }
  accords?: string[]
  year?: number | null
  perfumers?: string[]
  longevity?: string | null
  sillage?: string | null
  /** Calificación de usuarios en Fragella (0–5). */
  rating?: number | null
  /** "Very high" | "High" | "Medium" | "Low" | "Not popular" */
  popularity?: string | null
}

export interface Store {
  name: string
  location: string
  whatsappNumber: string
  instagramUrl: string
  facebookUrl: string
  tiktokUrl: string
}
