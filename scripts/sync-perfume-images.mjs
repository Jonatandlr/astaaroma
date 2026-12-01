import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const catalogPath = path.join(root, 'src/data/products.json')
const apiKey = process.env.FRAGELLA_API_KEY

if (!apiKey) {
  console.error('Missing FRAGELLA_API_KEY. Add it to the project environment before syncing images.')
  process.exit(1)
}

const products = JSON.parse(await readFile(catalogPath, 'utf8'))
const outputDirectory = path.join(root, 'public/images/products')
await mkdir(outputDirectory, { recursive: true })

const inventoryByProductId = {
  'valentino-born-in-roma-intense': 4,
  'chanel-bleu-de-chanel-edp': 2,
  'dior-sauvage-edp': 3,
  'carolina-herrera-good-girl-edp': 3,
  'yves-saint-laurent-libre-edp': 6,
  'jean-paul-gaultier-le-male': 2,
  'versace-eros-edp': 3,
  'yves-saint-laurent-y-edp': 3,
  'prada-paradoxe-intense-edp': 1,
  'azzaro-the-most-wanted-edp-intense': 1,
  'valentino-born-in-roma-coral-fantasy': 2,
  'emporio-armani-stronger-with-you-intensely': 3,
  'jean-paul-gaultier-le-beau': 2,
  'maison-francis-kurkdjian-baccarat-rouge-540': 1,
  'louis-vuitton-imagination': 1,
  'emporio-armani-stronger-with-you-absolutely': 2,
  'tom-ford-tobacco-vanille': 2,
  'creed-aventus': 1,
  'louis-vuitton-limmensite': 1,
}

const concentrationByProductId = {
  'jean-paul-gaultier-le-male': 'Eau de Toilette',
  'versace-eros-edp': 'Eau de Toilette',
  'valentino-born-in-roma-coral-fantasy': 'Eau de Toilette',
  'emporio-armani-stronger-with-you-intensely': 'Eau de Parfum',
  'jean-paul-gaultier-le-beau': 'Eau de Toilette',
  'emporio-armani-stronger-with-you-absolutely': 'Eau de Parfum',
  'louis-vuitton-imagination': 'Eau de Parfum',
  'louis-vuitton-limmensite': 'Eau de Parfum',
  'tom-ford-tobacco-vanille': 'Eau de Parfum',
  'maison-francis-kurkdjian-baccarat-rouge-540': 'Eau de Parfum',
  'creed-aventus': 'Eau de Parfum',
}

const fragranceMatches = {
  'valentino-born-in-roma-intense': { query: 'Valentino Uomo Born In Roma Intense Eau de Parfum', name: 'Valentino Uomo Born In Roma Intense', gender: 'men', oilType: 'Eau de Parfum' },
  'chanel-bleu-de-chanel-edp': { query: 'Chanel Bleu de Chanel Eau de Parfum men', name: 'Bleu de Chanel Eau de Parfum for men', gender: 'men', oilType: 'Eau de Parfum' },
  'dior-sauvage-edp': { query: 'Dior Sauvage Eau de Parfum', name: 'Christian Dior Dior Sauvage Edp', gender: 'men', oilType: 'Eau de Parfum' },
  'jean-paul-gaultier-le-male': { query: 'Jean Paul Gaultier Le Male Eau de Toilette', name: 'Jean Paul Gaultier Le Male Edt 1', gender: 'men', oilType: 'Eau de Toilette' },
  'versace-eros-edp': { query: 'Versace Eros Eau de Toilette men', name: 'Versace Eros', gender: 'men', oilType: 'Eau de Toilette' },
  'yves-saint-laurent-y-edp': { query: 'Yves Saint Laurent Y Eau de Parfum men', name: 'Yves Saint Laurent Y Eau de Parfum', gender: 'men', oilType: 'Eau de Parfum' },
  'azzaro-the-most-wanted-edp-intense': { query: 'Azzaro The Most Wanted Eau de Parfum Intense', name: 'Azzaro The Most Wanted', gender: 'men', oilType: 'Eau de Parfum' },
  'valentino-born-in-roma-coral-fantasy': { query: 'Valentino Uomo Born In Roma Coral Fantasy Eau de Toilette', name: 'Valentino Uomo Born In Roma Coral Fantasy', gender: 'men', oilType: 'Eau de Toilette' },
  'emporio-armani-stronger-with-you-intensely': { query: 'Emporio Armani Stronger With You Intensely Eau de Parfum', name: 'Emporio Armani Stronger With You Intensely', gender: 'men', oilType: 'Eau de Parfum' },
  'jean-paul-gaultier-le-beau': { query: 'Jean Paul Gaultier Le Beau Eau de Toilette', name: 'Jean Paul Gaultier Le Beau', gender: 'men', oilType: 'Eau de Toilette' },
  'emporio-armani-stronger-with-you-absolutely': { query: 'Emporio Armani Stronger With You Absolutely Eau de Parfum', name: 'Emporio Armani Stronger With You Absolutely', gender: 'men', oilType: 'Eau de Parfum' },
  'louis-vuitton-imagination': { query: 'Louis Vuitton Imagination', name: 'Imagination for men', gender: 'men' },
  'louis-vuitton-limmensite': { query: "Louis Vuitton L'Immensité Eau de Parfum men", name: "Louis Vuitton L'Immensite", gender: 'men', oilType: 'Eau de Parfum' },
  'carolina-herrera-good-girl-edp': { query: 'Carolina Herrera Good Girl Original Eau de Parfum', name: 'Good Girl Velvet Fatale for women', gender: 'women', downloadImage: false, skipYear: true, skipPerfumers: true },
  'yves-saint-laurent-libre-edp': { query: 'Yves Saint Laurent Libre Eau de Parfum', name: 'Libre Yves Saint Laurent', gender: 'women', oilType: 'Eau de Parfum' },
  'prada-paradoxe-intense-edp': { query: 'Prada Paradoxe Intense Eau de Parfum', name: 'Prada Paradoxe Intense', gender: 'women', oilType: 'Eau de Parfum' },
  'tom-ford-tobacco-vanille': { query: 'Tom Ford Tobacco Vanille Eau de Parfum', name: 'Tom Ford Tobacco Vanille', gender: 'unisex', oilType: 'Eau de Parfum' },
  'maison-francis-kurkdjian-baccarat-rouge-540': { query: 'Maison Francis Kurkdjian Baccarat Rouge 540 Eau de Parfum', name: 'Maison Francis Kurkdjian Baccarat Rouge 540', gender: 'unisex', oilType: 'Eau de Parfum' },
  'creed-aventus': { query: 'Creed Aventus', name: 'Creed Aventus', gender: 'men', oilType: 'Eau de Parfum', skipNotes: true, skipYear: true, skipPerfumers: true },
}

const normalize = (value) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLocaleLowerCase('en')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim()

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

      const filename = `${product.id}.${extensions[contentType]}`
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

async function syncProduct(product) {
  const expected = fragranceMatches[product.id]
  if (!expected) return 'skipped'

  const url = new URL('https://api.fragella.com/api/v1/fragrances')
  url.searchParams.set('search', expected.query)
  url.searchParams.set('limit', '20')
  const response = await fetch(url, {
    headers: { 'x-api-key': apiKey, accept: 'application/json' },
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error(`Fragella returned HTTP ${response.status} for ${expected.query}`)

  const candidates = resultsFrom(await response.json())
  const expectedName = normalize(expected.name)
  const fragrance = candidates.find((item) => {
    const apiName = normalize(item.Name || item.name || '')
    const apiGender = normalize(item.Gender || '')
    const apiOilType = normalize(item.OilType || '')
    const exactVariant = apiName === expectedName || apiName.startsWith(`${expectedName} `)
    const matchingGender = apiGender === expected.gender || apiGender.startsWith(`${expected.gender} `)
    const matchingConcentration = !expected.oilType || apiOilType === normalize(expected.oilType)
    return exactVariant && matchingGender && matchingConcentration
  })
  if (!fragrance) {
    console.warn(`No exact Fragella variant for ${product.brand} ${product.name}; left its fragrance details and image unchanged.`)
    return 'not-found'
  }

  const noteGroups = fragrance.Notes || fragrance.notes || {}
  if (expected.skipNotes) {
    product.notes = { top: [], heart: [], base: [] }
  } else {
    product.notes = {
      top: noteNames(noteGroups.Top || noteGroups.top),
      heart: noteNames(noteGroups.Middle || noteGroups.middle || noteGroups.Heart || noteGroups.heart),
      base: noteNames(noteGroups.Base || noteGroups.base),
    }
  }
  product.accords = Array.isArray(fragrance['Main Accords']) ? fragrance['Main Accords'] : []
  if (expected.skipYear) delete product.year
  else product.year = Number(fragrance.Year || fragrance.year) || null
  if (expected.skipPerfumers) {
    delete product.perfumers
  } else {
    const perfumers = fragrance.perfumers || fragrance.Perfumers || ''
    const names = Array.isArray(perfumers)
      ? perfumers.filter(Boolean)
      : typeof perfumers === 'string'
        ? perfumers.split(';').map((name) => name.trim()).filter(Boolean)
        : []
    const uniquePerfumers = names.filter((name, index) => {
      const normalizedName = normalize(name)
      return !names.some((other, otherIndex) => otherIndex !== index && normalize(other).startsWith(`${normalizedName} `))
    })
    product.perfumers = [...new Map(uniquePerfumers.map((name) => [normalize(name), name])).values()]
  }
  product.longevity = fragrance.Longevity || fragrance.longevity || null
  product.sillage = fragrance.Sillage || fragrance.sillage || null
  const imageDownloaded = expected.downloadImage === false ? false : await downloadMatchedImage(product, fragrance)
  return imageDownloaded ? 'downloaded' : 'enriched'
}

const counts = { downloaded: 0, enriched: 0, skipped: 0, 'not-found': 0, failed: 0 }
for (let start = 0; start < products.length; start += 5) {
  const batch = products.slice(start, start + 5)
  await Promise.all(batch.map(async (product) => {
    try {
      const seedQuantity = inventoryByProductId[product.id]
      if (!Number.isInteger(product.stockQuantity) && Number.isInteger(seedQuantity)) product.stockQuantity = seedQuantity
      if (Number.isInteger(product.stockQuantity)) {
        product.status = product.stockQuantity === 0 ? 'out_of_stock' : product.stockQuantity <= 2 ? 'low_stock' : 'available'
      }
      if (concentrationByProductId[product.id]) product.concentration = concentrationByProductId[product.id]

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

await writeFile(catalogPath, `[\n${products.map((product) => `  ${JSON.stringify(product)}`).join(',\n')}\n]\n`)
console.log(`Catalog sync finished: ${counts.downloaded} images saved, ${counts.enriched} enriched without image, ${counts['not-found']} exact variants unavailable, ${counts.failed} failed.`)
if (counts.failed > 0) process.exitCode = 1
