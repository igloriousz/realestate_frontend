// Sitenin sabit metinleri (Türkçe). Diğer diller bu dosyanın biçimini (Dict) birebir izler:
// buraya eklenen her anahtar en.ts, de.ts ve ar.ts'de de doldurulmak zorundadır, yoksa derleme hata verir.
export type TypeKey = 'satilik' | 'kiralik' | 'gunluk'
export type CategoryKey = 'konut' | 'isyeri' | 'arsa' | 'villa' | 'proje' | 'diger'

const type: Record<TypeKey, string> = { satilik: 'Satılık', kiralik: 'Kiralık', gunluk: 'Günlük Kiralık' }
const category: Record<CategoryKey, string> = { konut: 'Konut', isyeri: 'İşyeri', arsa: 'Arsa', villa: 'Villa', proje: 'Proje', diger: 'Diğer' }

const tr = {
  meta: {
    homeTitle: 'NewLife Emlak | Hayalinizdeki Evi Birlikte Bulalım',
    description: 'NewLife Emlak: satılık ve kiralık konut, iş yeri ve arsa portföyleri. Size en uygun yaşam alanını birlikte bulalım.',
  },
  nav: {
    home: 'Ana Sayfa', listings: 'Portföyler', about: 'Hakkımızda', services: 'Hizmetler', contact: 'İletişim',
    mainMenu: 'Ana menü', mobileMenu: 'Mobil menü', menu: 'Menü', whatsappWrite: "WhatsApp'tan yazın", language: 'Dil',
  },
  footer: {
    about: 'NewLife Emlak; satılık ve kiralık konut, iş yeri ve arsa portföyleriyle, alım satım sürecinin her adımında şeffaf ve güvenilir danışmanlık sunar.',
    listings: 'Portföyler', contact: 'İletişim', rights: 'Tüm hakları saklıdır.', license: 'Taşınmaz Ticareti Yetki Belgesi No',
    kvkk: 'KVKK Aydınlatma Metni', cookiePolicy: 'Çerez Politikası', cookiePrefs: 'Çerez tercihleri',
  },
  cookie: {
    aria: 'Çerez tercihleri',
    text: 'Sitenin çalışması için gerekli olanlar dışında, ziyaretleri ölçmek ve reklamları değerlendirmek için çerez kullanmak istiyoruz. Kabul etmezseniz bu çerezler yazılmaz.',
    reject: 'Reddet', accept: 'Kabul et',
  },
  type,
  category,
  status: { opsiyonlu: 'Opsiyonlu', satildi: 'Satıldı', kiralandi: 'Kiralandı' } as Record<string, string | undefined>,
  /** "Satılık Konut" gibi tür adı. */
  kind: (t: TypeKey, c: CategoryKey) => `${type[t]} ${category[c]}`,
  price: {
    perMonth: ' / Ay', perNight: ' / Gece',
    under: (v: string) => `${v} altı`, over: (v: string) => `${v} üzeri`, million: (n: number) => `${n} milyon ₺`, millionRange: (a: number, b: number) => `${a} – ${b} milyon ₺`,
  },
  home: {
    title1: 'Hayalinizdeki', title2: 'Evi Birlikte Bulalım',
    text: 'Satılık ve kiralık konut, iş yeri ve arsa portföylerimizi inceleyin, size en uygun yaşam alanını keşfedin.',
    categories: 'Kategoriler', featured: 'Öne Çıkan Portföyler', seeAll: 'Tüm Portföyleri Gör',
    loadError: 'Portföyler şu anda yüklenemiyor. Lütfen biraz sonra tekrar deneyin.', noFeatured: 'Henüz öne çıkan portföy yok.',
    why: 'Neden NewLife Emlak',
    trust: [
      ['Güvenilir Hizmet', 'Şeffaf ve güvenli süreç.'], ['Uzman Ekip', 'Deneyimli danışman kadrosu.'],
      ['Geniş Portföy', 'Her ihtiyaca uygun seçenekler.'], ['Size Özel Destek', 'Her adımda yanınızdayız.'],
    ] as [string, string][],
    contact: 'İletişim', directions: 'Yol tarifi al', mapTitle: (name: string) => `${name} ofis konumu`,
  },
  search: {
    type: 'İlan tipi', location: 'İl / İlçe', choose: 'Seçiniz', allOf: (city: string) => `Tüm ${city}`,
    propertyType: 'Emlak Türü', all: 'Tümü', priceRange: 'Fiyat Aralığı', submit: 'Ara',
  },
  list: {
    heading: (t: TypeKey | '', c: CategoryKey | '') => (t || c ? `${[t && type[t], c && category[c]].filter(Boolean).join(' ')} ${c ? 'Portföyleri' : 'Portföyler'}` : 'Tüm Portföyler'),
    found: (n: number) => `${n} ilan bulundu`, sort: 'Sırala',
    empty: 'Henüz yayında ilan yok.', emptyFiltered: 'Bu kriterlere uygun ilan bulunamadı. Filtreleri gevşetip tekrar deneyin.',
    seeAllLink: 'Tüm portföyleri gör',
    seoDescription: (place: string, kinds: string, n: number) => `${place ? `${place} bölgesinde ` : ''}${kinds || 'satılık ve kiralık'} portföyler: ${n} güncel ilan. Fiyat, konum ve özelliklere göre filtreleyin.`,
  },
  filter: {
    title: 'Filtreler', address: 'Adres', city: 'İl', district: 'İlçe', price: 'Fiyat (₺)', min: 'min', max: 'max',
    minPrice: 'En düşük fiyat', maxPrice: 'En yüksek fiyat', minArea: 'En küçük alan', maxArea: 'En büyük alan',
    features: 'Özellikler', any: 'Farketmez', date: 'İlan Tarihi', keyword: 'Kelime ile Filtrele', keywordAria: 'Kelime',
    keywordPlaceholder: 'Örn. deniz manzaralı', keywordHint: 'İlan başlığı ve açıklamasında aranır.',
    auto: 'Seçtikçe sonuç getir', clear: 'Temizle',
    multi: { oda: 'Oda Sayısı', yas: 'Bina Yaşı', kat: 'Bulunduğu Kat', isitma: 'Isıtma', banyo: 'Banyo Sayısı' } as Record<string, string>,
    yesNo: { balkon: 'Balkon', asansor: 'Asansör', otopark: 'Otopark', esyali: 'Eşyalı', site: 'Site İçerisinde', kredi: 'Krediye Uygun' } as Record<string, string>,
    has: 'Var', hasNot: 'Yok', yes: 'Evet', no: 'Hayır',
    studio: 'Stüdyo (1+0)',
    age: { '0': '0 (Sıfır bina)', '1-5': '1-5 arası', '6-10': '6-10 arası', '11-20': '11-20 arası', '21+': '21 ve üzeri' } as Record<string, string>,
    floor: { zemin: 'Giriş / Zemin / Bahçe', '1-5': '1-5. kat', '6-10': '6-10. kat', '11+': '11. kat ve üzeri' } as Record<string, string>,
    bath: { '4+': '4 ve üzeri' } as Record<string, string>,
    dates: { '1': 'Son 24 saat', '3': 'Son 3 gün içinde', '7': 'Son 7 gün içinde', '15': 'Son 15 gün içinde', '30': 'Son 30 gün içinde' } as Record<string, string>,
    sort: { '': 'Önerilen', newest: 'En yeni ilanlar', price_asc: 'Fiyat: düşükten yükseğe', price_desc: 'Fiyat: yüksekten düşüğe', area_desc: 'm²: büyükten küçüğe' } as Record<string, string>,
  },
  detail: {
    breadcrumb: 'Konum', portfolioNo: 'Portföy No', share: 'Paylaş', shareTitle: 'Bu portföyü paylaş', email: 'E-posta',
    copy: 'Bağlantıyı kopyala', copied: 'Bağlantı kopyalandı', copyFailed: 'Kopyalanamadı',
    zoom: 'Fotoğrafı büyüt', zoomN: (n: number) => `${n}. fotoğrafı büyüt`, seePhotos: (n: number) => `${n} Fotoğrafı Gör`,
    baths: (n: number) => `${n} Banyo`,
    description: 'Portföy Açıklaması',
    /** Başka dillerde: başlık ve açıklamanın Türkçe olduğunu belirten not. Türkçede boş. */
    originalNote: '',
    highlights: 'Öne Çıkan Özellikler', info: 'İlan Bilgileri',
    specs: { type: 'İlan Tipi', category: 'Emlak Türü', age: 'Bina Yaşı', newBuilding: 'Sıfır bina', heating: 'Isıtma', furnished: 'Eşyalı', inSite: 'Site İçerisinde', credit: 'Krediye Uygun', date: 'İlan Tarihi' },
    team: 'Danışman Ekibi', call: 'Telefon Et', whatsapp: "WhatsApp'tan Yaz",
    name: 'Adınız Soyadınız', phone: 'Telefon Numaranız',
    consentLink: 'Aydınlatma metnini', consentRest: ' okudum; bu talep için benimle iletişime geçilmesini kabul ediyorum.',
    leadError: 'Talebiniz iletilemedi. Bilgileri kontrol edip tekrar deneyin.', leadSubmit: 'Bilgi Al',
    leadDone: (agent: string) => `Talebiniz alındı. ${agent} en kısa sürede sizi arayacak.`, ourAgent: 'Danışmanımız',
    connectionError: 'Bağlantı kurulamadı. Lütfen tekrar deneyin.',
    location: 'Konum', mapTitle: (district: string, city: string) => `${district}, ${city} haritası`,
    mapText: (district: string) => `Portföy ${district} bölgesinde yer almaktadır. Haritadaki işaret yaklaşık konumu gösterir; açık adres için danışmanımızla iletişime geçin.`,
    similar: 'Benzer Portföyler', close: 'Kapat', prev: 'Önceki fotoğraf', next: 'Sonraki fotoğraf',
    notFound: 'İlan bulunamadı', notFoundText: 'Bu ilan yayından kaldırılmış olabilir.', contactCta: 'İletişime Geç',
    waText: (title: string, no: string, url: string) => `Merhaba, "${title}" (${no}) ilanı hakkında bilgi almak istiyorum. ${url}`,
  },
  legal: {
    /** Yasal metinler yalnızca Türkçedir; diğer dillerde sayfanın başında bu not gösterilir. Türkçede boş. */
    turkishOnly: '',
  },
}

export type Dict = typeof tr
export default tr
