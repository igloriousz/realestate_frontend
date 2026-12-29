import { env } from 'cloudflare:workers'

export type ListingType = 'satilik' | 'kiralik' | 'gunluk'
export type Category = 'konut' | 'isyeri' | 'arsa' | 'villa' | 'proje' | 'diger'

export type Listing = {
  id: number
  slug: string
  title: string
  /** İsteğe bağlı çeviriler; boş dilde Türkçe başlık ve açıklama kullanılır. */
  translations?: Record<string, { title?: string; description?: string }>
  listingType: ListingType
  category: Category
  city: string
  district: string
  price: number
  rooms: string | null
  areaM2: number
  floor: string | null
  feature: string | null
  floorNo: number | null
  buildingAge: number | null
  bathrooms: number | null
  heating: string | null
  balcony: boolean | null
  elevator: boolean | null
  parking: boolean | null
  furnished: boolean | null
  inSite: boolean | null
  creditEligible: boolean | null
  createdAt: string
  /** Sitede yalnızca bu dördü görünür. */
  status: 'yayinda' | 'opsiyonlu' | 'satildi' | 'kiralandi'
  image: string
  featured: boolean
  description: string
  agentId: number | null
  /** Kapak dışındaki galeri fotoğrafları. */
  images: string[]
  highlights: string[]
  lat: number | null
  lng: number | null
}

export type Agent = {
  id: number
  slug: string
  name: string
  title: string
  /** Yalnızca rakam, ülke koduyla: 905xxxxxxxxx */
  phone: string
  photo: string | null
}

export type ListingDetail = Listing & { agent: Agent | null }

export type Location = { city: string; district: string }

/** Backend'in /api/listings parametreleri (backend/src/listings.ts → parseFilter). Boş değerler gönderilmez. */
export type ListingQuery = Record<string, string | undefined>

// Lokalde backend `npm run dev` ile 8787'de çalışır; canlıda Worker binding'i kullanılır.
const DEV_API = 'http://localhost:8787'

/** Backend Worker'ına istek: lokalde HTTP, canlıda binding. */
export function send(path: string, init?: RequestInit) {
  return import.meta.env.DEV ? fetch(DEV_API + path, init) : env.API.fetch(new Request('https://api.internal' + path, init))
}

async function api<T>(path: string): Promise<T> {
  const res = await send(path)
  if (!res.ok) throw new ApiError(res.status, path)
  return res.json() as Promise<T>
}

export class ApiError extends Error {
  constructor(
    public status: number,
    path: string,
  ) {
    super(`API ${status}: ${path}`)
  }
}

export async function getListings(q: ListingQuery = {}): Promise<Listing[]> {
  const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v) as [string, string][])
  const { items } = await api<{ items: Listing[] }>(`/api/listings?${params}`)
  return items
}

export async function getListing(slug: string): Promise<{ item: ListingDetail; similar: Listing[] } | null> {
  try {
    return await api<{ item: ListingDetail; similar: Listing[] }>(`/api/listings/${encodeURIComponent(slug)}`)
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null
    throw e
  }
}

/** "Bilgi Al" formu. Doğrulama backend'de; hata mesajı kullanıcıya gösterilecek biçimde döner. */
export async function postLead(body: { slug: string; name: string; phone: string; consent: boolean }): Promise<{ ok: true } | { ok: false; error: string }> {
  const res = await send('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  if (res.ok) return { ok: true }
  const data = (await res.json().catch(() => null)) as { error?: string } | null
  return { ok: false, error: (res.status < 500 && data?.error) || 'Talebiniz şu anda iletilemedi. Lütfen telefonla ulaşın.' }
}

/** Filtre seçeneklerinin ilan sayıları: facets[filtre][seçenek] = adet. Listede olmayan seçeneğin ilanı yoktur. */
export type Facets = Record<string, Record<string, number>>

export async function getFacets(q: ListingQuery = {}): Promise<Facets> {
  const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v) as [string, string][])
  const { facets } = await api<{ facets: Facets }>(`/api/facets?${params}`)
  return facets
}

export async function getLocations(): Promise<Location[]> {
  const { items } = await api<{ items: Location[] }>('/api/locations')
  return items
}

/** Hata olursa sayfayı düşürmek yerine boş sonuç + hata bayrağı döner. */
export async function safe<T>(p: Promise<T>, fallback: T): Promise<{ data: T; failed: boolean }> {
  try {
    return { data: await p, failed: false }
  } catch (e) {
    console.error(e)
    return { data: fallback, failed: true }
  }
}

/** Ofisin herkese açık bilgileri (panelde Ayarlar'dan girilir). */
export type SiteInfo = { siteName: string; logo: string; logoLight: string; favicon: string; heroImage: string; brandColor: string; listingPrefix: string; companyTitle: string; licenseNo: string; phone: string; email: string; address: string; googleVerification: string; mapLocation: string; tagId: string }
export const SITE_FALLBACK: SiteInfo = { siteName: 'Emlak Ofisi', logo: '', logoLight: '', favicon: '', heroImage: '', brandColor: '#e30a0a', listingPrefix: 'PF', companyTitle: 'Emlak Ofisi', licenseNo: '', phone: '', email: '', address: '', googleVerification: '', mapLocation: '', tagId: '' }

export async function getSite(): Promise<SiteInfo> {
  try {
    return (await api<{ site: SiteInfo }>('/api/site')).site
  } catch (e) {
    console.error(e)
    return SITE_FALLBACK
  }
}

/** Site haritası için yayındaki ilanların adresleri. */
export async function getSitemapListings(): Promise<{ slug: string; updatedAt: string }[]> {
  return (await api<{ items: { slug: string; updatedAt: string }[] }>('/api/sitemap')).items
}
