import type { Category, Listing, ListingType } from './api'

export const TYPE_LABEL: Record<ListingType, string> = {
  satilik: 'Satılık',
  kiralik: 'Kiralık',
  gunluk: 'Günlük Kiralık',
}

export const CATEGORY_LABEL: Record<Category, string> = {
  konut: 'Konut',
  isyeri: 'İşyeri',
  arsa: 'Arsa',
  villa: 'Villa',
  proje: 'Proje',
  diger: 'Diğer',
}

const nf = new Intl.NumberFormat('tr-TR')
export const formatNumber = (n: number) => nf.format(n)

export function formatPrice(l: Pick<Listing, 'price' | 'listingType'>) {
  const suffix = l.listingType === 'kiralik' ? ' / Ay' : l.listingType === 'gunluk' ? ' / Gece' : ''
  return `₺${nf.format(l.price)}${suffix}`
}

/** Fiyat aralığı seçenekleri: değer "min-max" (max boşsa üst sınır yok). */
export const PRICE_RANGES: Record<ListingType, { value: string; label: string }[]> = {
  satilik: [
    { value: '0-5000000', label: '5 milyon ₺ altı' },
    { value: '5000000-10000000', label: '5 – 10 milyon ₺' },
    { value: '10000000-20000000', label: '10 – 20 milyon ₺' },
    { value: '20000000-', label: '20 milyon ₺ üzeri' },
  ],
  kiralik: [
    { value: '0-30000', label: '30.000 ₺ altı' },
    { value: '30000-60000', label: '30.000 – 60.000 ₺' },
    { value: '60000-100000', label: '60.000 – 100.000 ₺' },
    { value: '100000-', label: '100.000 ₺ üzeri' },
  ],
  gunluk: [
    { value: '0-5000', label: '5.000 ₺ altı' },
    { value: '5000-10000', label: '5.000 – 10.000 ₺' },
    { value: '10000-', label: '10.000 ₺ üzeri' },
  ],
}

/** Portföy numarası: önek Ayarlar'dan gelir (NL → NL-1001). */
export const portfolioNo = (id: number, prefix = 'PF') => `${prefix}-${1000 + id}`

/** 905550000001 → +90 555 000 00 01 */
export function formatPhone(digits: string) {
  const m = digits.match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/)
  return m ? `+90 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : `+${digits}`
}

/** Yayındaki ilan dışındaki durumlar için kart ve detay rozeti. */
export const STATUS_BADGE: Record<string, string | undefined> = { opsiyonlu: 'Opsiyonlu', satildi: 'Satıldı', kiralandi: 'Kiralandı' }
