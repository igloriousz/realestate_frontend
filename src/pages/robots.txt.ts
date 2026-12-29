import type { APIRoute } from 'astro'

/** Arama motorlarına: yönetim paneli ve iç uçlar taranmaz; site haritasının adresi bildirilir. */
export const GET: APIRoute = ({ url }) =>
  new Response(['User-agent: *', 'Allow: /', 'Disallow: /yonetim', 'Disallow: /api/', '', `Sitemap: ${url.origin}/sitemap.xml`, ''].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
