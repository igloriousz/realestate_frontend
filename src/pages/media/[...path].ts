import type { APIRoute } from 'astro'
import { send } from '../../lib/api'

// Panelden yüklenen fotoğraflar backend'deki R2'de durur; site aynı alan adından sunar.
export const GET: APIRoute = async ({ params }) => {
  const res = await send(`/media/${params.path}`)
  if (!res.ok) return new Response(null, { status: 404 })
  return new Response(res.body, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' } })
}
