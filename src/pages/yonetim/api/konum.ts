import type { APIRoute } from 'astro'
import { adminApi } from '../../../lib/admin'

/** Harita bağlantısından enlem/boylam (çözümleme backend'de). */
export const POST: APIRoute = async ({ request, locals }) => {
  const r = await adminApi(locals.token, '/geo/resolve', { json: await request.json().catch(() => ({})) })
  return r.ok ? Response.json(r.data) : Response.json({ error: r.error }, { status: r.status })
}
