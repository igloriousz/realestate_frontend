import type { APIRoute } from 'astro'
import { send } from '../../lib/api'

// Panelden yüklenen fotoğraflar backend'deki R2'de durur; site aynı alan adından sunar.
export const GET: APIRoute = async ({ params }) => {
  const res = await send(`/media/${params.path}`)
  if (!res.ok) return new Response(null, { status: 404 })
  // Tür backend'den gelir: çoğu WebP, iPhone'dan yüklenenler JPEG olabilir.
  const got = res.headers.get('content-type') ?? ''
  const type = ['image/jpeg', 'image/png'].includes(got) ? got : 'image/webp'
  return new Response(res.body, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } })
}
