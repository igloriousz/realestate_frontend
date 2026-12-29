import type { APIRoute } from 'astro'
import { getSitemapListings } from '../lib/api'
import { LOCALES, localePath } from '../i18n'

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
  // Her sayfa dört dilde ayrı bir adrestir; arama motoru hangisinin hangi dile ait olduğunu hreflang'den öğrenir.
  const alternates = (loc: string) => LOCALES.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(origin + localePath(l, loc))}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(origin + loc)}"/>`
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    pages
      .flatMap((p) => LOCALES.map((l) => `  <url><loc>${esc(origin + localePath(l, p.loc))}</loc>${alternates(p.loc)}${p.lastmod ? `<lastmod>${p.lastmod.slice(0, 10)}</lastmod>` : ''}<priority>${l === 'tr' ? p.priority : (Number(p.priority) * 0.8).toFixed(1)}</priority></url>`))
      .join('\n') +
    '\n</urlset>\n'
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' } })
}
