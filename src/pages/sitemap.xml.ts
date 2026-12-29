import type { APIRoute } from 'astro'
import { getSitemapListings } from '../lib/api'

/**
 * Site haritası her istekte veritabanından üretilir: bir portföy yayına girdiği an listeye eklenir,
 * yayından kalkınca çıkar. Arama motorlarına Search Console üzerinden bir kez bildirilmesi yeterlidir.
 */
export const GET: APIRoute = async ({ url }) => {
  const origin = url.origin
  const listings = await getSitemapListings().catch(() => [])
  const newest = listings[0]?.updatedAt
  const types = ['satilik', 'kiralik', 'gunluk']
  const categories = ['konut', 'isyeri', 'arsa', 'villa', 'proje']
  const pages: { loc: string; lastmod?: string; priority: string }[] = [
    { loc: '/', lastmod: newest, priority: '1.0' },
    { loc: '/portfoyler', lastmod: newest, priority: '0.9' },
    ...types.map((t) => ({ loc: `/portfoyler?tip=${t}`, lastmod: newest, priority: '0.8' })),
    ...categories.map((c) => ({ loc: `/portfoyler?kategori=${c}`, lastmod: newest, priority: '0.7' })),
    ...listings.map((l) => ({ loc: `/portfoy/${l.slug}`, lastmod: l.updatedAt, priority: '0.8' })),
    { loc: '/kvkk', priority: '0.2' },
    { loc: '/cerez-politikasi', priority: '0.2' },
  ]
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map((p) => `  <url><loc>${esc(origin + p.loc)}</loc>${p.lastmod ? `<lastmod>${p.lastmod.slice(0, 10)}</lastmod>` : ''}<priority>${p.priority}</priority></url>`).join('\n') +
    '\n</urlset>\n'
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' } })
}
