import type { APIRoute } from 'astro'
import { adminApi } from '../../../../../lib/admin'

const reply = (r: Awaited<ReturnType<typeof adminApi>>) => (r.ok ? Response.json(r.data) : Response.json({ error: r.error }, { status: r.status }))

/** Fotoğraf yükleme: tarayıcıdan gelen çok parçalı form olduğu gibi backend'e iletilir. */
export const POST: APIRoute = async ({ params, request, locals }) =>
  reply(await adminApi(locals.token, `/listings/${Number(params.id)}/photos`, { body: await request.formData() }))

/** Sıralama ve silme. */
export const PUT: APIRoute = async ({ params, request, locals }) =>
  reply(await adminApi(locals.token, `/listings/${Number(params.id)}/photos`, { method: 'PUT', json: await request.json().catch(() => ({})) }))
