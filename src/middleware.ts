import { defineMiddleware } from 'astro:middleware'
import { DEFAULT_LOCALE, isLocale } from './i18n'
import { SITE_FALLBACK, getSite } from './lib/api'
import { SESSION_COOKIE, adminApi, type AdminUser } from './lib/admin'

/** /yonetim altındaki her şey oturum ister (giriş sayfası hariç). Yetki kontrolünün aslı backend'dedir; burası yalnızca kapıdır. */
export const onRequest = defineMiddleware(async (ctx, next) => {
  const path = ctx.url.pathname
  // Site tek adreste yaşar: www'li istekler kalıcı olarak www'siz adrese yönlenir (arama motorunda çift içerik olmasın).
  if (ctx.url.hostname.startsWith('www.')) {
    const to = new URL(ctx.url)
    to.hostname = to.hostname.slice(4)
    return Response.redirect(to.toString(), 301)
  }
  // Marka ve iletişim ayarları sayfa başına bir kez okunur; bileşenler Astro.locals.site'ı kullanır.
  ctx.locals.site = /^\/(api|media)\//.test(path) || path === '/robots.txt' ? SITE_FALLBACK : await getSite()
  // Dil öneki: /en/…, /de/…, /ru/…, /ar/… aynı sayfaları o dilde gösterir. Türkçe önek taşımaz.
  const [, first, ...restParts] = path.split('/')
  ctx.locals.lang = DEFAULT_LOCALE
  if (isLocale(first)) {
    const rest = `/${restParts.join('/')}`
    // Türkçenin öneki yoktur; yönetim paneli ve iç uçlar da çevrilmez: öneksiz adrese gönderilir.
    if (first === DEFAULT_LOCALE || /^\/(yonetim|api|media|sitemap\.xml|robots\.txt)(\/|$)/.test(rest)) return ctx.redirect(rest + ctx.url.search, 301)
    ctx.locals.lang = first
    return next(rest + ctx.url.search)
  }
  if (!path.startsWith('/yonetim')) return next()

  const guard = async () => {
    if (path === '/yonetim/giris') return next()
    const isApi = path.startsWith('/yonetim/api/')
    const deny = () => (isApi ? Response.json({ error: 'Oturum gerekli.' }, { status: 401 }) : ctx.redirect('/yonetim/giris'))
    const token = ctx.cookies.get(SESSION_COOKIE)?.value
    if (!token) return deny()
    const me = await adminApi<{ user: AdminUser }>(token, '/me')
    if (!me.ok) {
      if (me.status === 401) ctx.cookies.delete(SESSION_COOKIE, { path: '/yonetim' })
      return me.status === 401 ? deny() : new Response('Yönetim sunucusuna ulaşılamadı. Biraz sonra tekrar deneyin.', { status: 502 })
    }
    ctx.locals.user = me.data.user
    ctx.locals.token = token
    return next()
  }

  const res = await guard()
  res.headers.set('Cache-Control', 'no-store')
  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return res
})
