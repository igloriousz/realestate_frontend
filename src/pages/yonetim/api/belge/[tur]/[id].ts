import type { APIRoute } from 'astro'
import { adminApi } from '../../../../../lib/admin'
import { send } from '../../../../../lib/api'

/** Herkese kapalı belgeler: yer gösterme belgesi ve kapanış sözleşmesi. Yetki kontrolü backend'de. */
const target = (tur: string | undefined, id: string | undefined) => {
  const n = Number(id)
  if (!Number.isSafeInteger(n) || n <= 0) return null
  return tur === 'gosterim' ? `/showings/${n}/doc` : tur === 'kapanis' ? `/listings/${n}/closing-doc` : null
}

export const GET: APIRoute = async ({ params, locals }) => {
  const path = target(params.tur, params.id)
  const res = path ? await send(`/api/admin${path}`, { headers: { Authorization: `Bearer ${locals.token}` } }) : null
  if (!res?.ok) return new Response('Belge bulunamadı.', { status: 404 })
  return new Response(res.body, { headers: { 'Content-Type': res.headers.get('Content-Type') ?? 'application/octet-stream', 'Content-Disposition': res.headers.get('Content-Disposition') ?? 'inline' } })
}

export const POST: APIRoute = async ({ params, request, locals }) => {
  const path = target(params.tur, params.id)
  if (!path) return Response.json({ error: 'Geçersiz belge türü.' }, { status: 400 })
  const r = await adminApi(locals.token, path, { body: await request.formData() })
  return r.ok ? Response.json(r.data) : Response.json({ error: r.error }, { status: r.status })
}
