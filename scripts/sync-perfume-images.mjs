/**
 * Completa src/data/products.json con datos de Fragella (notas, acordes, año, perfumistas,
 * duración, estela, valoración, popularidad) y descarga la foto de cada perfume.
 *
 * Uso:  pnpm sync:perfume-images   (lee FRAGELLA_API_KEY de .env.development.local)
 *
 * Solo toca los campos de Fragella. Los campos manuales (nombre, precio, stock, tamaños…)
 * nunca se modifican. Para agregar un perfume:
 *   1. Busca su _id:  python3 fragella.py search "Marca Nombre"
 *   2. Agrégalo a products.json con ese _id como "id".
 *   3. Agrega su búsqueda en `fragranceQueries` (abajo) y corre este script.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const catalogPath = path.join(root, 'src/data/products.json')
const outputDirectory = path.join(root, 'public/images/products')
const apiKey = process.env.FRAGELLA_API_KEY

if (!apiKey) {
  console.error('Missing FRAGELLA_API_KEY. Add it to .env.development.local before syncing.')
  process.exit(1)
}

/**
 * Texto que se manda a la búsqueda de Fragella para cada producto (llave = id = _id de Fragella).
 * El resultado debe traer ese _id exacto dentro de los primeros 10; si no, ajusta el texto.
 * Opciones: skipNotes / skipYear / skipPerfumers → no usar esos datos de Fragella (si vienen mal).
 *           skipImage → no descargar la foto (se conserva la que pongas a mano).
 * Los productos que no estén aquí se saltan (p. ej. los que Fragella no tiene).
 */
const fragranceQueries = {
  'Valentino-Uomo-Born-In-Roma-Intense': { query: 'Valentino Uomo Born In Roma Intense Eau de Parfum' },
  'bleu-de-chanel-eau-de-parfum-chanel-for-men': { query: 'Chanel Bleu de Chanel Eau de Parfum men' },
  'Christian-Dior-Dior-Sauvage-Edp': { query: 'Dior Sauvage Eau de Parfum' },
  'eros-eau-de-parfum-versace-for-men': { query: 'Versace Eros Eau de Parfum' },
  'Azzaro-The-Most-Wanted': { query: 'Azzaro The Most Wanted Eau de Parfum Intense' },
  'Valentino-Uomo-Born-In-Roma-Coral-Fantasy': { query: 'Valentino Uomo Born In Roma Coral Fantasy Eau de Toilette' },
  'Emporio-Armani-Stronger-With-You-Intensely': { query: 'Emporio Armani Stronger With You Intensely Eau de Parfum' },
  'Jean-Paul-Gaultier-Le-Beau-Le-Parfum': { query: 'Jean Paul Gaultier Le Beau Le Parfum' },
  'Emporio-Armani-Stronger-With-You-Absolutely': { query: 'Emporio Armani Stronger With You Absolutely Eau de Parfum' },
  'imagination-louis-vuitton-for-men': { query: 'Louis Vuitton Imagination' },
  // Fragella solo tiene fotos de un vial de muestra → foto manual
  "Louis-Vuitton-L'Immensite": { query: "Louis Vuitton L'Immensité Eau de Parfum men", skipImage: true },
  'Libre-Yves-Saint-Laurent': { query: 'Yves Saint Laurent Libre Eau de Parfum' },
  'Prada-Paradoxe-Intense': { query: 'Prada Paradoxe Intense Eau de Parfum' },
  'Tom-Ford-Tobacco-Vanille': { query: 'Tom Ford Tobacco Vanille Eau de Parfum' },
  'baccarat-rouge-540-extrait-de-parfum-maison-francis-kurkdjian-unisex': { query: 'Baccarat Rouge 540 Extrait de Parfum' },
  'Creed-Aventus': { query: 'Creed Aventus', skipNotes: true, skipYear: true, skipPerfumers: true },
  'the-most-wanted-parfum-azzaro-for-men': { query: 'Azzaro The Most Wanted Parfum' },
  'Lattafa-Yara-Elixir': { query: 'Lattafa Yara Elixir' },
  '212-Vip-Black': { query: '212 VIP Black' },
  'Valentino-Uomo-Born-In-Roma-Extradose': { query: 'Valentino Uomo Born In Roma Extradose' },
  // Sin entrada correcta en Fragella (datos manuales):
  //   carolina-herrera-good-girl-edp, yves-saint-laurent-y-edp, jean-paul-gaultier-le-male-le-parfum
}

/** Orden de los campos al guardar: primero los manuales, al final los de Fragella. */
const fieldOrder = [
  'id', 'brand', 'name', 'concentration', 'gender', 'category', 'visible', 'featured', 'badges', 'description', 'currency', 'variants',
  'image', 'notes', 'accords', 'year', 'perfumers', 'longevity', 'sillage', 'rating', 'popularity',
]

const normalize = (value) => value
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .toLocaleLowerCase('en')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim()

/** Nombre de archivo seguro a partir del id (p. ej. quita el apóstrofo de L'Immensite). */
const fileSafe = (id) => id.replace(/[^A-Za-z0-9-]+/g, '-')

function resultsFrom(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.fragrances)) return payload.fragrances
  if (payload && typeof payload === 'object') return [payload]
  return []
}

function imageUrlsFrom(fragrance) {
  const fallbacks = Array.isArray(fragrance['Image Fallbacks']) ? fragrance['Image Fallbacks'] : []
  return [
    fragrance['Image URL Transparent'],
    fragrance.image_url_transparent,
    fragrance['Image URL'],
    fragrance.image_url,
    ...fallbacks,
  ].filter((url, index, urls) => typeof url === 'string' && url && urls.indexOf(url) === index)
}

async function downloadMatchedImage(product, fragrance) {
  const extensions = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }
  for (const candidateUrl of imageUrlsFrom(fragrance)) {
    let parsedUrl
    try {
      parsedUrl = new URL(/^https:\/\//i.test(candidateUrl) ? candidateUrl : `https://${candidateUrl}`)
    } catch {
      continue
    }
    if (parsedUrl.protocol !== 'https:') continue

    try {
      const imageResponse = await fetch(parsedUrl, { signal: AbortSignal.timeout(20000) })
      if (!imageResponse.ok) continue
      const contentType = imageResponse.headers.get('content-type')?.split(';')[0].trim() || ''
      if (!extensions[contentType]) continue
      const image = Buffer.from(await imageResponse.arrayBuffer())
      if (image.length === 0 || image.length > 10 * 1024 * 1024) continue

      const filename = `${fileSafe(product.id)}.${extensions[contentType]}`
      await writeFile(path.join(outputDirectory, filename), image)
      product.image = `/images/products/${filename}`
      return true
    } catch {
      continue
    }
  }

  return false
}

function noteNames(value) {
  if (!Array.isArray(value)) return []
  return value.map((note) => typeof note === 'string' ? note : note?.name).filter(Boolean)
}

function perfumerNames(fragrance) {
  const perfumers = fragrance.perfumers || fragrance.Perfumers || ''
  const names = Array.isArray(perfumers)
    ? perfumers.filter(Boolean)
    : typeof perfumers === 'string'
      ? perfumers.split(';').map((name) => name.trim()).filter(Boolean)
      : []
  // Quita duplicados y nombres cortos repetidos ("Antoine" si también está "Antoine Maisondieu")
  const uniquePerfumers = names.filter((name, index) => {
    const normalizedName = normalize(name)
    return !names.some((other, otherIndex) => otherIndex !== index && normalize(other).startsWith(`${normalizedName} `))
  })
  return [...new Map(uniquePerfumers.map((name) => [normalize(name), name])).values()]
}

async function syncProduct(product) {
  const expected = fragranceQueries[product.id]
  if (!expected) return 'skipped'

  const url = new URL('https://api.fragella.com/api/v1/fragrances')
  url.searchParams.set('search', expected.query)
  url.searchParams.set('limit', '20')
  const response = await fetch(url, {
    headers: { 'x-api-key': apiKey, accept: 'application/json' },
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error(`Fragella returned HTTP ${response.status} for ${expected.query}`)

  const fragrance = resultsFrom(await response.json()).find((item) => item._id === product.id)
  if (!fragrance) {
    console.warn(`No result with _id "${product.id}" for "${expected.query}"; left unchanged. Try: python3 fragella.py search "${expected.query}"`)
    return 'not-found'
  }

  const noteGroups = fragrance.Notes || fragrance.notes || {}
  product.notes = expected.skipNotes
    ? { top: [], heart: [], base: [] }
    : {
      top: noteNames(noteGroups.Top || noteGroups.top),
      heart: noteNames(noteGroups.Middle || noteGroups.middle || noteGroups.Heart || noteGroups.heart),
      base: noteNames(noteGroups.Base || noteGroups.base),
    }
  product.accords = Array.isArray(fragrance['Main Accords']) ? fragrance['Main Accords'] : []
  if (expected.skipYear) delete product.year
  else product.year = Number(fragrance.Year || fragrance.year) || null
  if (expected.skipPerfumers) delete product.perfumers
  else product.perfumers = perfumerNames(fragrance)
  product.longevity = fragrance.Longevity || fragrance.longevity || null
  product.sillage = fragrance.Sillage || fragrance.sillage || null
  product.rating = Number.parseFloat(fragrance.rating) || null
  product.popularity = fragrance.Popularity || null

  if (expected.skipImage) return 'enriched'
  return await downloadMatchedImage(product, fragrance) ? 'downloaded' : 'enriched'
}

function ordered(product) {
  const keys = [...fieldOrder, ...Object.keys(product).filter((key) => !fieldOrder.includes(key))]
  return Object.fromEntries(keys.filter((key) => product[key] !== undefined).map((key) => [key, product[key]]))
}

const products = JSON.parse(await readFile(catalogPath, 'utf8'))
await mkdir(outputDirectory, { recursive: true })

const counts = { downloaded: 0, enriched: 0, skipped: 0, 'not-found': 0, failed: 0 }
// De 5 en 5 para no saturar la API
for (let start = 0; start < products.length; start += 5) {
  const batch = products.slice(start, start + 5)
  await Promise.all(batch.map(async (product) => {
    try {
      const result = await syncProduct(product)
      counts[result] += 1
      if (result === 'downloaded') console.log(`Matched and saved: ${product.brand} — ${product.name}`)
      if (result === 'enriched') console.log(`Matched details: ${product.brand} — ${product.name}`)
    } catch (error) {
      counts.failed += 1
      console.error(error instanceof Error ? error.message : `Catalog sync failed for ${product.brand} ${product.name}`)
    }
  }))
}

await writeFile(catalogPath, `${JSON.stringify(products.map(ordered), null, 2)}\n`)
console.log(`Catalog sync finished: ${counts.downloaded} images saved, ${counts.enriched} enriched without image, ${counts.skipped} skipped, ${counts['not-found']} not found, ${counts.failed} failed.`)
if (counts.failed > 0) process.exitCode = 1
