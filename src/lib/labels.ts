import type { Gender } from '@/src/types/product'

/** Traducciones al español de los valores que vienen en inglés (datos propios y de Fragella). */

export const genderNames: Record<Gender, string> = { men: 'Hombre', women: 'Mujer', unisex: 'Unisex' }

export const badgeNames: Record<string, string> = {
  nuevo: 'Nuevo', mas_vendido: 'Más vendido', destacado: 'Destacado', edicion_limitada: 'Edición limitada', exclusivo: 'Exclusivo',
}

export const accordNames: Record<string, string> = {
  vanilla: 'Vainilla', lavender: 'Lavanda', aromatic: 'Aromático', woody: 'Amaderado', powdery: 'Empolvado',
  'fresh spicy': 'Especiado fresco', earthy: 'Terroso', sweet: 'Dulce', amber: 'Ámbar', 'white floral': 'Floral blanco',
  'warm spicy': 'Especiado cálido', balsamic: 'Balsámico', fresh: 'Fresco', citrus: 'Cítrico', fruity: 'Afrutado',
  musky: 'Almizclado', herbal: 'Herbal', anis: 'Anisado', green: 'Verde', smoky: 'Ahumado',
  'soft spicy': 'Especiado suave', floral: 'Floral', gourmand: 'Gourmand', violet: 'Violeta', aldehydic: 'Aldehídico',
  conifer: 'Conífero', cinnamon: 'Canela', marine: 'Marino', leather: 'Cuero', rose: 'Rosa', caramel: 'Caramelo',
  animalic: 'Animalístico', cacao: 'Cacao', lactonic: 'Lactónico', tropical: 'Tropical', mossy: 'Musgoso',
  aquatic: 'Acuático', oud: 'Oud', metallic: 'Metálico', nutty: 'A nuez', tobacco: 'Tabaco', patchouli: 'Pachulí',
  alcohol: 'Licoroso',
}

export const performanceNames: Record<string, string> = {
  'very long lasting': 'Muy duradera', 'long lasting': 'Duradera', moderate: 'Moderada', weak: 'Ligera',
  short: 'Corta', strong: 'Intensa', soft: 'Suave',
}

export const popularityNames: Record<string, string> = {
  'very high': 'Muy alta', high: 'Alta', medium: 'Media', low: 'Baja', 'very low': 'Muy baja', 'not popular': 'Poco conocida',
}

/** Traduce un acorde, rendimiento o popularidad; si no hay traducción, devuelve el original. */
export const translateAccord = (accord: string) => accordNames[accord.toLowerCase()] || accord
export const translatePerformance = (value: string) => performanceNames[value.toLowerCase()] || value
export const translatePopularity = (value: string) => popularityNames[value.toLowerCase()] || value
