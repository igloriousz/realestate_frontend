import type { Listing } from './api'
import { send } from './api'

export const SESSION_COOKIE = 'nl_oturum'

export type Role = 'superadmin' | 'admin'
export type Status = 'taslak' | 'onay_bekliyor' | 'yayinda' | 'opsiyonlu' | 'satildi' | 'kiralandi' | 'pasif' | 'arsiv'

export type AdminUser = {
  id: number
  name: string
  title: string
  phone: string
  photo: string | null
  email: string | null
  role: Role
  active: boolean
  canLogin: boolean
  listingCount?: number
}

export type AdminListing = Omit<Listing, 'status'> & {
  status: Status; address: string; internalNote: string; publishedAt: string | null; closedAt: string | null; updatedAt: string
  ownerId: number | null
  contractStart: string | null; contractEnd: string | null; contractExclusive: boolean | null; contractDoc: string | null
  deedBlock: string; deedParcel: string; deedUnit: string; propertyNo: string; deedStatus: string | null
  eidsVerified: boolean; eidsDate: string | null
  minPrice: number | null; commissionRate: number | null
  keyHolder: string; tenantOccupied: boolean | null; showingNote: string; optionUntil: string | null
  closePrice: number | null; closeDate: string | null; closeBuyer: string; closeCommission: number | null; closeDoc: string | null; closeSecurePayment: boolean | null
}

export type LeadStatus = 'yeni' | 'arandi' | 'gosterim' | 'teklif' | 'kazanildi' | 'kaybedildi'
export type Lead = {
  id: number; name: string; phone: string; status: LeadStatus; source: 'site' | 'elle'; nextActionAt: string | null; lostReason: string
  listingId: number | null; listingTitle?: string | null; agentId: number | null; agentName?: string | null; createdAt: string; updatedAt: string
}
export type Showing = { id: number; listingId: number; listingTitle: string; leadId: number | null; customerName: string; shownAt: string; result: string; hasDoc: boolean; agentName: string | null }
export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  yeni: 'Yeni', arandi: 'Arandı', gosterim: 'Gösterim planlandı', teklif: 'Teklif aşamasında', kazanildi: 'Kazanıldı', kaybedildi: 'Kaybedildi',
}
export const LEAD_STATUS_STYLE: Record<LeadStatus, string> = {
  yeni: 'bg-amber-100 text-amber-800', arandi: 'bg-sky-100 text-sky-800', gosterim: 'bg-violet-100 text-violet-800',
  teklif: 'bg-brand-500/20 text-brand-700', kazanildi: 'bg-emerald-100 text-emerald-800', kaybedildi: 'bg-slate-200 text-slate-600',
}
export type Owner = { id: number; name: string; phone: string; email: string; note: string; agentId: number | null; agentName?: string | null; listingCount?: number }
export type Settings = { siteName: string; logo: string; logoLight: string; favicon: string; heroImage: string; brandColor: string; listingPrefix: string; companyTitle: string; licenseNo: string; phone: string; email: string; address: string; defaultCommission: string; watermarkText: string; watermarkOpacity: string; googleVerification: string; mapLocation: string; tagId: string }
export const DEED_STATUSES = ['Kat Mülkiyetli', 'Kat İrtifaklı', 'Hisseli Tapu', 'Müstakil Tapulu', 'Arsa Tapulu', 'Kooperatif Hisseli Tapu']
export type ListingDetail = {
  listing: AdminListing
  statusLabel: string
  checklist: { key: string; label: string; ok: boolean }[]
  transitions: { to: Status; label: string; needsNote: boolean; blocked: string | null }[]
  events?: { id: number; type: string; fromValue: string | null; toValue: string | null; note: string; createdAt: string; userName: string | null }[]
}

export const ROLE_LABEL: Record<Role, string> = { superadmin: 'Süper yönetici', admin: 'Danışman' }
export const STATUS_LABEL: Record<Status, string> = {
  taslak: 'Taslak', onay_bekliyor: 'Onay bekliyor', yayinda: 'Yayında', opsiyonlu: 'Opsiyonlu',
  satildi: 'Satıldı', kiralandi: 'Kiralandı', pasif: 'Pasif', arsiv: 'Arşiv',
}
export const STATUS_STYLE: Record<Status, string> = {
  taslak: 'bg-slate-100 text-slate-700', onay_bekliyor: 'bg-amber-100 text-amber-800', yayinda: 'bg-emerald-100 text-emerald-800',
  opsiyonlu: 'bg-sky-100 text-sky-800', satildi: 'bg-navy-900 text-white', kiralandi: 'bg-navy-900 text-white',
  pasif: 'bg-orange-100 text-orange-800', arsiv: 'bg-slate-200 text-slate-600',
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; error: string }

/** Yönetim API'sine oturum belirteciyle istek. Hata mesajı kullanıcıya gösterilecek biçimde döner. */
export async function adminApi<T>(token: string | undefined, path: string, init: { method?: string; json?: unknown; body?: FormData } = {}): Promise<ApiResult<T>> {
  const headers: Record<string, string> = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (init.json !== undefined) headers['content-type'] = 'application/json'
  try {
    const res = await send(`/api/admin${path}`, { method: init.method ?? (init.json !== undefined || init.body ? 'POST' : 'GET'), headers, body: init.json !== undefined ? JSON.stringify(init.json) : init.body })
    const data = (await res.json().catch(() => null)) as (T & { error?: string }) | null
    if (res.ok && data) return { ok: true, data }
    return { ok: false, status: res.status, error: data?.error ?? 'İşlem tamamlanamadı.' }
  } catch (e) {
    console.error(e)
    return { ok: false, status: 502, error: 'Sunucuya ulaşılamadı. Biraz sonra tekrar deneyin.' }
  }
}

// Ortak görünüm sınıfları
export const ui = {
  input: 'h-11 w-full rounded-lg border border-line bg-white px-3 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-brand-500 disabled:bg-surface disabled:text-muted',
  textarea: 'w-full rounded-lg border border-line bg-white px-3 py-2.5 text-[15px] leading-relaxed outline-none transition-colors placeholder:text-muted/70 focus:border-brand-500',
  label: 'mb-1.5 block text-sm font-semibold',
  hint: 'mt-1.5 text-[13px] leading-snug text-muted',
  btn: 'inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50',
  btnGhost: 'inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold transition-colors hover:border-navy-700/40 disabled:cursor-not-allowed disabled:opacity-50',
  btnDanger: 'inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50',
  card: 'rounded-xl border border-line bg-white',
  /** Açılır "+ ekle" başlığı: düğme gibi görünür ki tıklanacağı belli olsun. */
  addSummary: 'flex cursor-pointer list-none items-center gap-2.5 px-4 py-4 text-[15px] font-semibold text-navy-900 sm:px-5 [&::-webkit-details-marker]:hidden',
}

/** Yönlendirmeyle taşınan kısa bildirimler (?m=...). */
export const FLASH: Record<string, string> = {
  kaydedildi: 'Değişiklikler kaydedildi.',
  olusturuldu: 'Portföy kaydedildi. Şimdi aşağıdaki "Fotoğraf ekle" düğmesiyle fotoğrafları yükleyin.',
  zatenvar: 'Bu portföy az önce kaydedilmişti; ikinci bir kopya açılmadı, aynı kayıt güncellendi. Fotoğrafları buradan ekleyebilirsiniz.',
  asama: 'Portföyün aşaması güncellendi.',
  silindi: 'Taslak silindi.',
  personel: 'Kişi kaydedildi.',
  malsahibi: 'Mal sahibi kaydedildi.',
  ayarlar: 'Ayarlar kaydedildi.',
  talep: 'Talep kaydedildi.',
  not: 'Not eklendi.',
  gosterim: 'Gösterim kaydedildi.',
  gosterimsil: 'Gösterim kaydı silindi.',
  kapanis: 'Kapanış bilgileri kaydedildi.',
  randevu: 'Randevu kaydedildi.',
  randevuyapildi: 'Randevu yapıldı olarak işaretlendi.',
  randevugosterim: 'Randevu yapıldı; gösterim kaydı da oluşturuldu.',
  randevuiptal: 'Randevu iptal edildi.',
  randevuacildi: 'Randevu yeniden planlandı.',
  randevusil: 'Randevu silindi.',
  cikis: 'Oturum kapatıldı.',
}

/** 2026-12-29 → 29 Ara 2026 */
export const formatDay = (d: string | null) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : '')

// Sunucu (Workers) UTC çalışır; panelde tüm tarih ve saatler Türkiye saatiyle gösterilir.
const TZ = 'Europe/Istanbul'
/** 29 Ara 2026 14:30 */
export const formatDateTime = (s: string) => new Date(s).toLocaleString('tr-TR', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
/** 29 Ara 2026 */
export const formatDate = (s: string) => new Date(s).toLocaleDateString('tr-TR', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric' })
/** Bugün, YYYY-AA-GG (Türkiye saatiyle). */
export const todayTr = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 10)
/** datetime-local alanının değeri (Türkiye saati) → saat dilimli ISO. */
export const localToIso = (v: unknown) => (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(String(v)) ? `${v}:00+03:00` : '')

// --- Ajanda ---
export type AppointmentType = 'sunum' | 'tapu' | 'arama' | 'toplanti' | 'diger'
export type AppointmentStatus = 'planli' | 'yapildi' | 'iptal'
export type Appointment = {
  id: number; agentId: number; agentName: string; listingId: number | null; listingTitle: string | null; leadId: number | null; leadName: string | null; leadPhone: string | null
  type: AppointmentType; title: string; customerName: string; location: string; note: string; startsAt: string; remindMinutes: number[]; status: AppointmentStatus; showingId: number | null
}
export const APPOINTMENT_TYPE_LABEL: Record<AppointmentType, string> = { sunum: 'Portföy sunumu', tapu: 'Tapu randevusu', arama: 'Arama', toplanti: 'Toplantı', diger: 'Diğer' }
export const APPOINTMENT_STATUS_LABEL: Record<AppointmentStatus, string> = { planli: 'Planlı', yapildi: 'Yapıldı', iptal: 'İptal' }
export const REMIND_LABEL: [number, string][] = [[2880, '2 gün önce'], [1440, '1 gün önce'], [180, '3 saat önce'], [60, '1 saat önce'], [15, '15 dk önce'], [0, 'Tam saatinde']]
/** 14:30 */
export const formatTime = (s: string) => new Date(s).toLocaleTimeString('tr-TR', { timeZone: TZ, hour: '2-digit', minute: '2-digit' })
/** Türkiye saatiyle gün anahtarı, YYYY-AA-GG */
export const dayKey = (s: string | number) => new Date(new Date(s).getTime() + 3 * 3_600_000).toISOString().slice(0, 10)
/** ISO → datetime-local değeri (Türkiye saati) */
export const isoToLocal = (s: string) => new Date(new Date(s).getTime() + 3 * 3_600_000).toISOString().slice(0, 16)
/** 31 Ara Perşembe */
export const formatDayLong = (d: string) => new Date(`${d}T12:00:00+03:00`).toLocaleDateString('tr-TR', { timeZone: TZ, day: 'numeric', month: 'long', weekday: 'long' })

/** Kayıtlı numarayı (905305672473) alışılmış yazımla gösterir: 0530 567 24 73 */
export const phoneInput = (digits: unknown) => {
  const m = String(digits ?? '').match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/)
  return m ? `0${m[1]} ${m[2]} ${m[3]} ${m[4]}` : String(digits ?? '')
}
