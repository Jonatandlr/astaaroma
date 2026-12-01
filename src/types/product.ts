export type Gender = 'men' | 'women' | 'unisex'
export type Category = 'designer' | 'niche'
export type Availability = 'available' | 'out_of_stock' | 'coming_soon' | 'low_stock'
export type ProductBadge = 'nuevo' | 'mas_vendido' | 'destacado' | 'edicion_limitada' | 'exclusivo'

export interface Product {
  id: string
  brand: string
  name: string
  concentration: string | null
  sizeMl: number | null
  gender: Gender
  category: Category
  price: number | null
  salePrice: number | null
  currency: 'MXN'
  status: Availability
  visible: boolean
  featured: boolean
  badges: ProductBadge[]
  image: string
  description: string
  notes: { top: string[]; heart: string[]; base: string[] }
  accords?: string[]
  year?: number | null
  perfumers?: string[]
  longevity?: string | null
  sillage?: string | null
  stockQuantity?: number
}

export interface Store {
  name: string
  location: string
  whatsappNumber: string
  instagramUrl: string
  facebookUrl: string
  tiktokUrl: string
}
