import type { APIRoute } from 'astro'
import { adminApi } from '../../../../../lib/admin'
import { send } from '../../../../../lib/api'

const reply = (r: Awaited<ReturnType<typeof adminApi>>) => (r.ok ? Response.json(r.data) : Response.json({ error: r.error }, { status: r.status }))
const path = (id: string | undefined) => `/listings/${Number(id)}/contract`

/** Belge herkese kapalıdır; yalnızca oturumu olan ve portföyü görebilen kişi indirir (kontrol backend'de). */
export const GET: APIRoute = async ({ params, locals }) => {
  const res = await send(`/api/admin${path(params.id)}`, { headers: { Authorization: `Bearer ${locals.token}` } })
  if (!res.ok) return new Response('Belge bulunamadı.', { status: 404 })
  return new Response(res.body, { headers: { 'Content-Type': res.headers.get('Content-Type') ?? 'application/octet-stream', 'Content-Disposition': res.headers.get('Content-Disposition') ?? 'inline' } })
}

export const POST: APIRoute = async ({ params, request, locals }) => reply(await adminApi(locals.token, path(params.id), { body: await request.formData() }))

export const DELETE: APIRoute = async ({ params, locals }) => reply(await adminApi(locals.token, path(params.id), { method: 'DELETE' }))
