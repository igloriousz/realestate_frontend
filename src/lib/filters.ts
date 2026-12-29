// Filtre panelindeki seçenekler. Aralık anahtarları backend/src/listings.ts içindeki tablolarla aynı olmalı.
type Opt = { value: string; label: string }

export const ROOM_OPTIONS: Opt[] = [
  { value: '1+0', label: 'Stüdyo (1+0)' },
  ...['1+1', '2+1', '2+2', '3+1', '3+2', '4+1', '4+2', '5+1', '5+2', '6+1', '6+2'].map((v) => ({ value: v, label: v })),
]

export const AGE_OPTIONS: Opt[] = [
  { value: '0', label: '0 (Sıfır bina)' },
  { value: '1-5', label: '1-5 arası' },
  { value: '6-10', label: '6-10 arası' },
  { value: '11-20', label: '11-20 arası' },
  { value: '21+', label: '21 ve üzeri' },
]

export const FLOOR_OPTIONS: Opt[] = [
  { value: 'zemin', label: 'Giriş / Zemin / Bahçe' },
  { value: '1-5', label: '1-5. kat' },
  { value: '6-10', label: '6-10. kat' },
  { value: '11+', label: '11. kat ve üzeri' },
]

export const BATH_OPTIONS: Opt[] = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4+', label: '4 ve üzeri' },
]

export const HEATING_OPTIONS: Opt[] = ['Kombi (Doğalgaz)', 'Merkezi', 'Yerden Isıtma', 'Klima', 'Soba'].map((v) => ({ value: v, label: v }))

export const DATE_OPTIONS: Opt[] = [
  { value: '1', label: 'Son 24 saat' },
  { value: '3', label: 'Son 3 gün içinde' },
  { value: '7', label: 'Son 7 gün içinde' },
  { value: '15', label: 'Son 15 gün içinde' },
  { value: '30', label: 'Son 30 gün içinde' },
]

export const SORT_OPTIONS: Opt[] = [
  { value: '', label: 'Önerilen' },
  { value: 'newest', label: 'En yeni ilanlar' },
  { value: 'price_asc', label: 'Fiyat: düşükten yükseğe' },
  { value: 'price_desc', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'area_desc', label: 'm²: büyükten küçüğe' },
]

/** Var/Yok filtreleri: adres çubuğundaki ad → backend parametresi. */
export const YES_NO_FILTERS = [
  { name: 'balkon', api: 'balcony', label: 'Balkon', yes: 'Var', no: 'Yok' },
  { name: 'asansor', api: 'elevator', label: 'Asansör', yes: 'Var', no: 'Yok' },
  { name: 'otopark', api: 'parking', label: 'Otopark', yes: 'Var', no: 'Yok' },
  { name: 'esyali', api: 'furnished', label: 'Eşyalı', yes: 'Evet', no: 'Hayır' },
  { name: 'site', api: 'inSite', label: 'Site İçerisinde', yes: 'Evet', no: 'Hayır' },
  { name: 'kredi', api: 'credit', label: 'Krediye Uygun', yes: 'Evet', no: 'Hayır' },
] as const

/** Çok seçimli filtreler: adres çubuğundaki ad → backend parametresi. */
export const MULTI_FILTERS = [
  { name: 'oda', api: 'rooms', label: 'Oda Sayısı', options: ROOM_OPTIONS, open: true },
  { name: 'yas', api: 'age', label: 'Bina Yaşı', options: AGE_OPTIONS, open: false },
  { name: 'kat', api: 'floor', label: 'Bulunduğu Kat', options: FLOOR_OPTIONS, open: false },
  { name: 'isitma', api: 'heating', label: 'Isıtma', options: HEATING_OPTIONS, open: false },
  { name: 'banyo', api: 'baths', label: 'Banyo Sayısı', options: BATH_OPTIONS, open: false },
] as const

export type FilterValues = {
  tip: string
  kategori: string
  il: string
  ilce: string
  fiyat_min: string
  fiyat_max: string
  m2_min: string
  m2_max: string
  tarih: string
  q: string
  sirala: string
  multi: Record<string, string[]>
  yesNo: Record<string, string>
}

const digits = (v: string | null) => (v ?? '').replace(/\D/g, '').slice(0, 12)

/** Adres çubuğundaki parametreleri okur. Ana sayfadaki formun `konum` ve `fiyat` alanlarını da kabul eder. */
export function readFilters(sp: URLSearchParams): FilterValues {
  const [konumIl = '', konumIlce = ''] = (sp.get('konum') ?? '').split('/')
  const [fMin = '', fMax = ''] = /^\d*-\d*$/.test(sp.get('fiyat') ?? '') ? sp.get('fiyat')!.split('-') : []
  return {
    tip: sp.get('tip') ?? '',
    kategori: sp.get('kategori') ?? '',
    il: sp.get('il') ?? konumIl,
    ilce: sp.get('ilce') ?? konumIlce,
    fiyat_min: digits(sp.get('fiyat_min')) || fMin,
    fiyat_max: digits(sp.get('fiyat_max')) || fMax,
    m2_min: digits(sp.get('m2_min')),
    m2_max: digits(sp.get('m2_max')),
    tarih: sp.get('tarih') ?? '',
    q: (sp.get('q') ?? '').trim(),
    sirala: sp.get('sirala') ?? '',
    multi: Object.fromEntries(MULTI_FILTERS.map((f) => [f.name, sp.getAll(f.name).filter(Boolean)])),
    yesNo: Object.fromEntries(YES_NO_FILTERS.map((f) => [f.name, ['1', '0'].includes(sp.get(f.name) ?? '') ? sp.get(f.name)! : ''])),
  }
}

export function toApiQuery(v: FilterValues): Record<string, string | undefined> {
  return {
    type: v.tip,
    category: v.kategori,
    city: v.il,
    district: v.ilce,
    minPrice: v.fiyat_min,
    maxPrice: v.fiyat_max,
    minArea: v.m2_min,
    maxArea: v.m2_max,
    days: v.tarih,
    q: v.q,
    sort: v.sirala,
    ...Object.fromEntries(MULTI_FILTERS.map((f) => [f.api, v.multi[f.name].join(',')])),
    ...Object.fromEntries(YES_NO_FILTERS.map((f) => [f.api, v.yesNo[f.name]])),
  }
}

/** Sıralama hariç, kaç filtre etkin. */
export function countActive(v: FilterValues) {
  const single = [v.tip, v.kategori, v.il, v.ilce, v.fiyat_min || v.fiyat_max, v.m2_min || v.m2_max, v.tarih, v.q]
  return single.filter(Boolean).length + Object.values(v.multi).filter((a) => a.length).length + Object.values(v.yesNo).filter(Boolean).length
}
