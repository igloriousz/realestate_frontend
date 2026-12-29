// Çok dilli site: Türkçe kökte (/portfoyler), diğer diller önekle (/en/portfoyler, /de/…, /ru/…, /ar/…) yayınlanır.
// Sabit metinler dil dosyalarından gelir; ilan başlığı ve açıklaması yazıldığı dilde (Türkçe) kalır.
import ar from './ar'
import { translateValue } from './data'
import de from './de'
import en from './en'
import ru from './ru'
import tr, { type Dict } from './tr'

export const LOCALES = ['tr', 'en', 'de', 'ru', 'ar'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'tr'
export const LOCALE_NAME: Record<Locale, string> = { tr: 'Türkçe', en: 'English', de: 'Deutsch', ru: 'Русский', ar: 'العربية' }
/** Sayı ve tarih biçimi. Arapçada fiyatlar karışmasın diye Latin rakamları kullanılır. */
const INTL: Record<Locale, string> = { tr: 'tr-TR', en: 'en-GB', de: 'de-DE', ru: 'ru-RU', ar: 'ar-u-nu-latn' }
export const OG_LOCALE: Record<Locale, string> = { tr: 'tr_TR', en: 'en_GB', de: 'de_DE', ru: 'ru_RU', ar: 'ar_AR' }
const DICTS: Record<Locale, Dict> = { tr, en, de, ru, ar }

export const isLocale = (v: string | undefined): v is Locale => !!v && (LOCALES as readonly string[]).includes(v)

/** Dilin adresi: Türkçe kökte, diğerleri önekli. `path` her zaman `/` ile başlar. */
export const localePath = (locale: Locale, path: string) => (locale === DEFAULT_LOCALE ? path : `/${locale}${path === '/' ? '' : path}`)

export type I18n = ReturnType<typeof useI18n>

export function useI18n(locale: Locale = DEFAULT_LOCALE, siteName = '') {
  const t = DICTS[locale]
  const nf = new Intl.NumberFormat(INTL[locale])
  const number = (n: number) => nf.format(n)
  const money = (n: number) => `₺${nf.format(n)}`
  return {
    locale,
    t,
    dir: locale === 'ar' ? ('rtl' as const) : ('ltr' as const),
    /** Metindeki {site} yer tutucusuna ofisin adını koyar. */
    brand: (text: string) => text.replaceAll('{site}', siteName),
    /** Site içi bağlantıyı bu dilin adresine çevirir. */
    href: (path: string) => localePath(locale, path),
    number,
    price: (l: { price: number; listingType: string }) => `${money(l.price)}${l.listingType === 'kiralik' ? t.price.perMonth : l.listingType === 'gunluk' ? t.price.perNight : ''}`,
    /** "min-max" biçimindeki fiyat aralığının etiketi (max boşsa üst sınır yok). */
    priceRange: (value: string) => {
      const [min, max] = value.split('-').map(Number)
      const label = (n: number) => (n >= 1_000_000 && n % 1_000_000 === 0 ? t.price.million(n / 1_000_000) : `${nf.format(n)} ₺`)
      if (!min) return t.price.under(label(max))
      if (!max) return t.price.over(label(min))
      const whole = (n: number) => n >= 1_000_000 && n % 1_000_000 === 0
      return whole(min) && whole(max) ? t.price.millionRange(min / 1_000_000, max / 1_000_000) : `${nf.format(min)} – ${nf.format(max)} ₺`
    },
    date: (iso: string) => new Date(iso).toLocaleDateString(INTL[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' }),
    /** Hazır özellik, etiket, ısıtma ve kat adlarının çevirisi. */
    value: (v: string | null | undefined) => translateValue(locale, v),
    /** İlanın bu dildeki başlığı ve açıklaması; çevirisi girilmemişse Türkçesi. */
    listing: <T extends { title: string; description?: string; translations?: Record<string, { title?: string; description?: string }> }>(l: T) => {
      const tr = locale === DEFAULT_LOCALE ? undefined : l.translations?.[locale]
      return { title: tr?.title || l.title, description: tr?.description || l.description || '', titleTranslated: !!tr?.title, descriptionTranslated: !!tr?.description }
    },
    /** Oda seçeneği: yalnızca stüdyonun adı çevrilir. */
    rooms: (v: string) => (v === '1+0' ? t.filter.studio : v),
  }
}
