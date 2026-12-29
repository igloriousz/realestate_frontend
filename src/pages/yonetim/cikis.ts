import type { APIRoute } from 'astro'
import { SESSION_COOKIE, adminApi } from '../../lib/admin'

export const POST: APIRoute = async ({ locals, cookies, redirect }) => {
  await adminApi(locals.token, '/logout', { method: 'POST' })
  cookies.delete(SESSION_COOKIE, { path: '/yonetim' })
  return redirect('/yonetim/giris?m=cikis', 303)
}
