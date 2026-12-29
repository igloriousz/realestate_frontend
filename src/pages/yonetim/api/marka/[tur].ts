import type { APIRoute } from 'astro'
import { adminApi } from '../../../../lib/admin'

// Marka görseli (logo, koyu zemin logosu, sekme simgesi, ana sayfa görseli): yükle ya da kaldır. Yetki kontrolü backend'dedir.
export const POST: APIRoute = async ({ params, request, locals }) => {
  const r = await adminApi(locals.token, `/settings/asset/${params.tur}`, { body: await request.formData() })
  return r.ok ? Response.json(r.data) : Response.json({ error: r.error }, { status: r.status })
}

export const DELETE: APIRoute = async ({ params, locals }) => {
  const r = await adminApi(locals.token, `/settings/asset/${params.tur}`, { method: 'DELETE' })
  return r.ok ? Response.json(r.data) : Response.json({ error: r.error }, { status: r.status })
}
