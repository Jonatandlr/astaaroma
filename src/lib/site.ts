/** Dominio canónico (sin www). Se usa en canonical, sitemap, Open Graph y JSON-LD. */
export const SITE_URL = 'https://astaaroma.com'

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString()
