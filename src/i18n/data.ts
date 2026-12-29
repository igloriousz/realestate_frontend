// Veritabanında Türkçe saklanan hazır değerlerin çevirileri: öne çıkan özellikler, kısa etiketler, ısıtma, kat adları.
// Danışmanın elle yazdığı (bu listede olmayan) değerler çevrilmez, yazıldığı gibi gösterilir.
type Tr = { en: string; de: string; ar: string }
const V: Record<string, Tr> = {
  // İç özellikler
  'Ebeveyn banyosu': { en: 'En-suite bathroom', de: 'Bad en suite', ar: 'حمام ملحق بغرفة النوم' },
  'Giyinme odası': { en: 'Dressing room', de: 'Ankleidezimmer', ar: 'غرفة ملابس' },
  'Ankastre mutfak': { en: 'Built-in kitchen', de: 'Einbauküche', ar: 'مطبخ مجهّز' },
  'Amerikan mutfak': { en: 'Open-plan kitchen', de: 'Offene Küche', ar: 'مطبخ مفتوح' },
  'Açık mutfak': { en: 'Open-plan kitchen', de: 'Offene Küche', ar: 'مطبخ مفتوح' },
  'Kiler': { en: 'Pantry', de: 'Abstellraum', ar: 'غرفة مؤونة' },
  'Çelik kapı': { en: 'Steel door', de: 'Stahltür', ar: 'باب فولاذي' },
  'Isı yalıtımı': { en: 'Thermal insulation', de: 'Wärmedämmung', ar: 'عزل حراري' },
  'Çift cam': { en: 'Double glazing', de: 'Doppelverglasung', ar: 'زجاج مزدوج' },
  'Klima': { en: 'Air conditioning', de: 'Klimaanlage', ar: 'مكيّف هواء' },
  'Yerden ısıtma': { en: 'Underfloor heating', de: 'Fußbodenheizung', ar: 'تدفئة أرضية' },
  'Şömine': { en: 'Fireplace', de: 'Kamin', ar: 'مدفأة' },
  'Akıllı ev': { en: 'Smart home', de: 'Smart Home', ar: 'منزل ذكي' },
  'Görüntülü diyafon': { en: 'Video intercom', de: 'Video-Gegensprechanlage', ar: 'إنتركوم مرئي' },
  'Geniş salon': { en: 'Spacious living room', de: 'Großes Wohnzimmer', ar: 'صالة واسعة' },
  'Teras': { en: 'Terrace', de: 'Terrasse', ar: 'تراس' },
  'Fransız balkon': { en: 'French balcony', de: 'Französischer Balkon', ar: 'شرفة فرنسية' },
  'Balkon': { en: 'Balcony', de: 'Balkon', ar: 'شرفة' },
  'Asansör': { en: 'Lift', de: 'Aufzug', ar: 'مصعد' },
  // Bina ve site
  'Kapalı otopark': { en: 'Indoor parking', de: 'Tiefgarage', ar: 'موقف سيارات مغلق' },
  'Açık otopark': { en: 'Outdoor parking', de: 'Außenstellplatz', ar: 'موقف سيارات مفتوح' },
  'Güvenlik': { en: 'Security', de: 'Sicherheitsdienst', ar: 'حراسة أمنية' },
  'Kamera sistemi': { en: 'CCTV', de: 'Videoüberwachung', ar: 'كاميرات مراقبة' },
  'Jeneratör': { en: 'Generator', de: 'Generator', ar: 'مولّد كهرباء' },
  'Yüzme havuzu': { en: 'Swimming pool', de: 'Swimmingpool', ar: 'مسبح' },
  'Spor salonu': { en: 'Gym', de: 'Fitnessraum', ar: 'صالة رياضية' },
  'Sauna': { en: 'Sauna', de: 'Sauna', ar: 'ساونا' },
  'Çocuk parkı': { en: 'Playground', de: 'Spielplatz', ar: 'ملعب أطفال' },
  'Bahçe': { en: 'Garden', de: 'Garten', ar: 'حديقة' },
  'Kapıcı': { en: 'Caretaker', de: 'Hausmeister', ar: 'حارس بناية' },
  'Yeni bina': { en: 'New building', de: 'Neubau', ar: 'بناء جديد' },
  'Deprem yönetmeliğine uygun': { en: 'Earthquake-code compliant', de: 'Erdbebensicher gebaut', ar: 'مطابق لمعايير الزلازل' },
  // Konum ve manzara
  'Deniz manzarası': { en: 'Sea view', de: 'Meerblick', ar: 'إطلالة بحرية' },
  'Doğa manzarası': { en: 'Nature view', de: 'Blick ins Grüne', ar: 'إطلالة على الطبيعة' },
  'Şehir manzarası': { en: 'City view', de: 'Stadtblick', ar: 'إطلالة على المدينة' },
  'Denize yakın': { en: 'Close to the sea', de: 'Meeresnah', ar: 'قريب من البحر' },
  'Merkezi konum': { en: 'Central location', de: 'Zentrale Lage', ar: 'موقع مركزي' },
  'Toplu taşımaya yakın': { en: 'Close to public transport', de: 'Nahe ÖPNV', ar: 'قريب من المواصلات العامة' },
  'Okula yakın': { en: 'Close to schools', de: 'Schulnah', ar: 'قريب من المدارس' },
  'Hastaneye yakın': { en: 'Close to a hospital', de: 'Krankenhausnah', ar: 'قريب من المستشفى' },
  'Markete yakın': { en: 'Close to shops', de: 'Nahe Einkaufsmöglichkeiten', ar: 'قريب من المتاجر' },
  'Ana yola cephe': { en: 'Main road frontage', de: 'An der Hauptstraße', ar: 'واجهة على الشارع الرئيسي' },
  'Köşe parsel': { en: 'Corner plot', de: 'Eckgrundstück', ar: 'قطعة زاوية' },
  // Durum
  'Tapusu hazır': { en: 'Title deed ready', de: 'Grundbucheintrag (Tapu) vorhanden', ar: 'سند الملكية جاهز' },
  'İskanlı': { en: 'Occupancy permit', de: 'Mit Nutzungsgenehmigung', ar: 'حاصل على رخصة السكن' },
  'Boş': { en: 'Vacant', de: 'Leerstehend', ar: 'شاغر' },
  'Takasa uygun': { en: 'Open to exchange', de: 'Tausch möglich', ar: 'قابل للمقايضة' },
  'Yatırımlık': { en: 'Investment property', de: 'Kapitalanlage', ar: 'مناسب للاستثمار' },
  'Yeni boyandı': { en: 'Freshly painted', de: 'Frisch gestrichen', ar: 'مدهون حديثاً' },
  'Bakımlı': { en: 'Well maintained', de: 'Gepflegt', ar: 'بحالة ممتازة' },
  // Kısa etiketler
  'Deniz Manzaralı': { en: 'Sea View', de: 'Meerblick', ar: 'إطلالة بحرية' },
  'Dubleks': { en: 'Duplex', de: 'Maisonette', ar: 'دوبلكس' },
  'Bahçeli': { en: 'With Garden', de: 'Mit Garten', ar: 'مع حديقة' },
  'Havuzlu': { en: 'With Pool', de: 'Mit Pool', ar: 'مع مسبح' },
  'Müstakil': { en: 'Detached', de: 'Freistehend', ar: 'مستقل' },
  'Sıfır Bina': { en: 'New Build', de: 'Neubau', ar: 'بناء جديد' },
  'İmarlı': { en: 'Zoned for Building', de: 'Bauland', ar: 'مرخّص للبناء' },
  'Köşe Parsel': { en: 'Corner Plot', de: 'Eckgrundstück', ar: 'قطعة زاوية' },
  'Cadde Üzeri': { en: 'On the Main Street', de: 'An der Hauptstraße', ar: 'على الشارع الرئيسي' },
  'Eşyalı': { en: 'Furnished', de: 'Möbliert', ar: 'مفروش' },
  'Site İçinde': { en: 'In a Gated Complex', de: 'In Wohnanlage', ar: 'ضمن مجمّع سكني' },
  'Villa': { en: 'Villa', de: 'Villa', ar: 'فيلا' },
  'Ofis': { en: 'Office', de: 'Büro', ar: 'مكتب' },
  // Isıtma
  'Kombi (Doğalgaz)': { en: 'Gas boiler', de: 'Gastherme', ar: 'سخّان غاز (كومبي)' },
  'Merkezi': { en: 'Central heating', de: 'Zentralheizung', ar: 'تدفئة مركزية' },
  'Yerden Isıtma': { en: 'Underfloor heating', de: 'Fußbodenheizung', ar: 'تدفئة أرضية' },
  'Soba': { en: 'Stove', de: 'Ofen', ar: 'مدفأة' },
  // Kat adları
  'Bodrum Kat': { en: 'Basement', de: 'Untergeschoss', ar: 'طابق سفلي' },
  'Giriş Katı': { en: 'Ground floor', de: 'Erdgeschoss', ar: 'الطابق الأرضي' },
  'Yüksek Giriş': { en: 'Raised ground floor', de: 'Hochparterre', ar: 'أرضي مرتفع' },
  'Bahçe Katı': { en: 'Garden floor', de: 'Gartengeschoss', ar: 'طابق الحديقة' },
  'Çatı Katı': { en: 'Top floor', de: 'Dachgeschoss', ar: 'الطابق العلوي' },
  // Danışman unvanları
  'Portföy Sorumlusu': { en: 'Property Consultant', de: 'Immobilienberater', ar: 'مستشار عقاري' },
  'Yönetici': { en: 'Manager', de: 'Geschäftsführung', ar: 'المدير' },
  'Ticari Gayrimenkul Danışmanı': { en: 'Commercial Property Consultant', de: 'Berater für Gewerbeimmobilien', ar: 'مستشار عقارات تجارية' },
}
const FLOOR_N: Tr = { en: 'Floor {n}', de: '{n}. Etage', ar: 'الطابق {n}' }

/** Hazır bir değerin çevirisi; listede yoksa değerin kendisi. */
export function translateValue(locale: string, value: string | null | undefined): string {
  if (!value || locale === 'tr') return value ?? ''
  const key = value.trim()
  const hit = V[key] ?? V[Object.keys(V).find((k) => k.toLocaleLowerCase('tr') === key.toLocaleLowerCase('tr')) ?? '']
  if (hit) return hit[locale as keyof Tr] ?? value
  const floor = key.match(/^(\d{1,2})\. Kat$/)
  if (floor) return (FLOOR_N[locale as keyof Tr] ?? '{n}').replace('{n}', floor[1])
  return value
}
