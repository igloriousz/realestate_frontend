import type { APIRoute } from 'astro'
import { adminApi } from '../../../../../lib/admin'

export const POST: APIRoute = async ({ params, request, locals }) => {
  const r = await adminApi(locals.token, `/users/${Number(params.id)}/photo`, { body: await request.formData() })
  return r.ok ? Response.json(r.data) : Response.json({ error: r.error }, { status: r.status })
}
