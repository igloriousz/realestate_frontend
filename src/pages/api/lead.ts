import type { APIRoute } from 'astro'
import { postLead } from '../../lib/api'
import { isLocale, localePath } from '../../i18n'

/**
 * Detay sayfasındaki "Bilgi Al" formu buraya gönderilir, talep backend'e iletilir.
 * Sayfadaki betik JSON ister; JavaScript kapalıysa form doğrudan gelir ve ilana geri yönlendirilir.
 */
export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData()
  const text = (k: string) => String(form.get(k) ?? '').slice(0, 200)
  const slug = text('slug')
  const wantsJson = request.headers.get('accept')?.includes('application/json')

  let result: Awaited<ReturnType<typeof postLead>>
  try {
    result = await postLead({ slug, name: text('name'), phone: text('phone'), consent: form.get('consent') === 'on' })
  } catch (e) {
    console.error(e)
    result = { ok: false, error: 'Talebiniz şu anda iletilemedi. Lütfen telefonla ulaşın.' }
  }

  if (wantsJson) return Response.json(result, { status: result.ok ? 201 : 400 })
  const lang = text('lang')
  return redirect(`${localePath(isLocale(lang) ? lang : 'tr', `/portfoy/${encodeURIComponent(slug)}`)}?talep=${result.ok ? 'ok' : 'hata'}#bilgi-al`, 303)
}
