// Veritabanında Türkçe saklanan hazır değerlerin çevirileri: öne çıkan özellikler, kısa etiketler, ısıtma, kat adları.
// Danışmanın elle yazdığı (bu listede olmayan) değerler çevrilmez, yazıldığı gibi gösterilir.
type Tr = { en: string; de: string; ar: string; ru: string }
const V: Record<string, Tr> = {
  // İç özellikler
  'Ebeveyn banyosu': { en: 'En-suite bathroom', de: 'Bad en suite', ar: 'حمام ملحق بغرفة النوم', ru: 'Санузел при спальне' },
  'Giyinme odası': { en: 'Dressing room', de: 'Ankleidezimmer', ar: 'غرفة ملابس', ru: 'Гардеробная' },
  'Ankastre mutfak': { en: 'Built-in kitchen', de: 'Einbauküche', ar: 'مطبخ مجهّز', ru: 'Встроенная кухня' },
  'Amerikan mutfak': { en: 'Open-plan kitchen', de: 'Offene Küche', ar: 'مطبخ مفتوح', ru: 'Кухня-гостиная' },
  'Açık mutfak': { en: 'Open-plan kitchen', de: 'Offene Küche', ar: 'مطبخ مفتوح', ru: 'Кухня-гостиная' },
  'Kiler': { en: 'Pantry', de: 'Abstellraum', ar: 'غرفة مؤونة', ru: 'Кладовая' },
  'Çelik kapı': { en: 'Steel door', de: 'Stahltür', ar: 'باب فولاذي', ru: 'Стальная дверь' },
  'Isı yalıtımı': { en: 'Thermal insulation', de: 'Wärmedämmung', ar: 'عزل حراري', ru: 'Теплоизоляция' },
  'Çift cam': { en: 'Double glazing', de: 'Doppelverglasung', ar: 'زجاج مزدوج', ru: 'Двойные стеклопакеты' },
  'Klima': { en: 'Air conditioning', de: 'Klimaanlage', ar: 'مكيّف هواء', ru: 'Кондиционер' },
  'Yerden ısıtma': { en: 'Underfloor heating', de: 'Fußbodenheizung', ar: 'تدفئة أرضية', ru: 'Тёплый пол' },
  'Şömine': { en: 'Fireplace', de: 'Kamin', ar: 'مدفأة', ru: 'Камин' },
  'Akıllı ev': { en: 'Smart home', de: 'Smart Home', ar: 'منزل ذكي', ru: 'Умный дом' },
  'Görüntülü diyafon': { en: 'Video intercom', de: 'Video-Gegensprechanlage', ar: 'إنتركوم مرئي', ru: 'Видеодомофон' },
  'Geniş salon': { en: 'Spacious living room', de: 'Großes Wohnzimmer', ar: 'صالة واسعة', ru: 'Просторная гостиная' },
  'Teras': { en: 'Terrace', de: 'Terrasse', ar: 'تراس', ru: 'Терраса' },
  'Fransız balkon': { en: 'French balcony', de: 'Französischer Balkon', ar: 'شرفة فرنسية', ru: 'Французский балкон' },
  'Balkon': { en: 'Balcony', de: 'Balkon', ar: 'شرفة', ru: 'Балкон' },
  'Asansör': { en: 'Lift', de: 'Aufzug', ar: 'مصعد', ru: 'Лифт' },
  // Bina ve site
  'Kapalı otopark': { en: 'Indoor parking', de: 'Tiefgarage', ar: 'موقف سيارات مغلق', ru: 'Крытая парковка' },
  'Açık otopark': { en: 'Outdoor parking', de: 'Außenstellplatz', ar: 'موقف سيارات مفتوح', ru: 'Открытая парковка' },
  'Güvenlik': { en: 'Security', de: 'Sicherheitsdienst', ar: 'حراسة أمنية', ru: 'Охрана' },
  'Kamera sistemi': { en: 'CCTV', de: 'Videoüberwachung', ar: 'كاميرات مراقبة', ru: 'Видеонаблюдение' },
  'Jeneratör': { en: 'Generator', de: 'Generator', ar: 'مولّد كهرباء', ru: 'Генератор' },
  'Yüzme havuzu': { en: 'Swimming pool', de: 'Swimmingpool', ar: 'مسبح', ru: 'Бассейн' },
  'Spor salonu': { en: 'Gym', de: 'Fitnessraum', ar: 'صالة رياضية', ru: 'Тренажёрный зал' },
  'Sauna': { en: 'Sauna', de: 'Sauna', ar: 'ساونا', ru: 'Сауна' },
  'Çocuk parkı': { en: 'Playground', de: 'Spielplatz', ar: 'ملعب أطفال', ru: 'Детская площадка' },
  'Bahçe': { en: 'Garden', de: 'Garten', ar: 'حديقة', ru: 'Сад' },
  'Kapıcı': { en: 'Caretaker', de: 'Hausmeister', ar: 'حارس بناية', ru: 'Консьерж' },
  'Yeni bina': { en: 'New building', de: 'Neubau', ar: 'بناء جديد', ru: 'Новое здание' },
  'Deprem yönetmeliğine uygun': { en: 'Earthquake-code compliant', de: 'Erdbebensicher gebaut', ar: 'مطابق لمعايير الزلازل', ru: 'Соответствует сейсмическим нормам' },
  // Konum ve manzara
  'Deniz manzarası': { en: 'Sea view', de: 'Meerblick', ar: 'إطلالة بحرية', ru: 'Вид на море' },
  'Doğa manzarası': { en: 'Nature view', de: 'Blick ins Grüne', ar: 'إطلالة على الطبيعة', ru: 'Вид на природу' },
  'Şehir manzarası': { en: 'City view', de: 'Stadtblick', ar: 'إطلالة على المدينة', ru: 'Вид на город' },
  'Denize yakın': { en: 'Close to the sea', de: 'Meeresnah', ar: 'قريب من البحر', ru: 'Рядом с морем' },
  'Merkezi konum': { en: 'Central location', de: 'Zentrale Lage', ar: 'موقع مركزي', ru: 'Центральное расположение' },
  'Toplu taşımaya yakın': { en: 'Close to public transport', de: 'Nahe ÖPNV', ar: 'قريب من المواصلات العامة', ru: 'Рядом с общественным транспортом' },
  'Okula yakın': { en: 'Close to schools', de: 'Schulnah', ar: 'قريب من المدارس', ru: 'Рядом со школой' },
  'Hastaneye yakın': { en: 'Close to a hospital', de: 'Krankenhausnah', ar: 'قريب من المستشفى', ru: 'Рядом с больницей' },
  'Markete yakın': { en: 'Close to shops', de: 'Nahe Einkaufsmöglichkeiten', ar: 'قريب من المتاجر', ru: 'Рядом с магазинами' },
  'Ana yola cephe': { en: 'Main road frontage', de: 'An der Hauptstraße', ar: 'واجهة على الشارع الرئيسي', ru: 'Фасад на главную дорогу' },
  'Köşe parsel': { en: 'Corner plot', de: 'Eckgrundstück', ar: 'قطعة زاوية', ru: 'Угловой участок' },
  // Durum
  'Tapusu hazır': { en: 'Title deed ready', de: 'Grundbucheintrag (Tapu) vorhanden', ar: 'سند الملكية جاهز', ru: 'ТАПУ готово' },
  'İskanlı': { en: 'Occupancy permit', de: 'Mit Nutzungsgenehmigung', ar: 'حاصل على رخصة السكن', ru: 'С разрешением на проживание (искан)' },
  'Boş': { en: 'Vacant', de: 'Leerstehend', ar: 'شاغر', ru: 'Свободна' },
  'Takasa uygun': { en: 'Open to exchange', de: 'Tausch möglich', ar: 'قابل للمقايضة', ru: 'Возможен обмен' },
  'Yatırımlık': { en: 'Investment property', de: 'Kapitalanlage', ar: 'مناسب للاستثمار', ru: 'Для инвестиций' },
  'Yeni boyandı': { en: 'Freshly painted', de: 'Frisch gestrichen', ar: 'مدهون حديثاً', ru: 'Свежая покраска' },
  'Bakımlı': { en: 'Well maintained', de: 'Gepflegt', ar: 'بحالة ممتازة', ru: 'В хорошем состоянии' },
  // Kısa etiketler
  'Deniz Manzaralı': { en: 'Sea View', de: 'Meerblick', ar: 'إطلالة بحرية', ru: 'Вид на море' },
  'Dubleks': { en: 'Duplex', de: 'Maisonette', ar: 'دوبلكس', ru: 'Дуплекс' },
  'Bahçeli': { en: 'With Garden', de: 'Mit Garten', ar: 'مع حديقة', ru: 'С садом' },
  'Havuzlu': { en: 'With Pool', de: 'Mit Pool', ar: 'مع مسبح', ru: 'С бассейном' },
  'Müstakil': { en: 'Detached', de: 'Freistehend', ar: 'مستقل', ru: 'Отдельный дом' },
  'Sıfır Bina': { en: 'New Build', de: 'Neubau', ar: 'بناء جديد', ru: 'Новостройка' },
  'İmarlı': { en: 'Zoned for Building', de: 'Bauland', ar: 'مرخّص للبناء', ru: 'Под застройку' },
  'Köşe Parsel': { en: 'Corner Plot', de: 'Eckgrundstück', ar: 'قطعة زاوية', ru: 'Угловой участок' },
  'Cadde Üzeri': { en: 'On the Main Street', de: 'An der Hauptstraße', ar: 'على الشارع الرئيسي', ru: 'На главной улице' },
  'Eşyalı': { en: 'Furnished', de: 'Möbliert', ar: 'مفروش', ru: 'С мебелью' },
  'Site İçinde': { en: 'In a Gated Complex', de: 'In Wohnanlage', ar: 'ضمن مجمّع سكني', ru: 'В жилом комплексе' },
  'Villa': { en: 'Villa', de: 'Villa', ar: 'فيلا', ru: 'Вилла' },
  'Ofis': { en: 'Office', de: 'Büro', ar: 'مكتب', ru: 'Офис' },
  // Isıtma
  'Kombi (Doğalgaz)': { en: 'Gas boiler', de: 'Gastherme', ar: 'سخّان غاز (كومبي)', ru: 'Газовый котёл' },
  'Merkezi': { en: 'Central heating', de: 'Zentralheizung', ar: 'تدفئة مركزية', ru: 'Центральное' },
  'Yerden Isıtma': { en: 'Underfloor heating', de: 'Fußbodenheizung', ar: 'تدفئة أرضية', ru: 'Тёплый пол' },
  'Soba': { en: 'Stove', de: 'Ofen', ar: 'مدفأة', ru: 'Печь' },
  // Kat adları
  'Bodrum Kat': { en: 'Basement', de: 'Untergeschoss', ar: 'طابق سفلي', ru: 'Цокольный этаж' },
  'Giriş Katı': { en: 'Ground floor', de: 'Erdgeschoss', ar: 'الطابق الأرضي', ru: 'Первый этаж' },
  'Yüksek Giriş': { en: 'Raised ground floor', de: 'Hochparterre', ar: 'أرضي مرتفع', ru: 'Высокий первый этаж' },
  'Bahçe Katı': { en: 'Garden floor', de: 'Gartengeschoss', ar: 'طابق الحديقة', ru: 'Садовый этаж' },
  'Çatı Katı': { en: 'Top floor', de: 'Dachgeschoss', ar: 'الطابق العلوي', ru: 'Мансарда' },
  // Danışman unvanları
  'Portföy Sorumlusu': { en: 'Property Consultant', de: 'Immobilienberater', ar: 'مستشار عقاري', ru: 'Консультант по недвижимости' },
  'Yönetici': { en: 'Manager', de: 'Geschäftsführung', ar: 'المدير', ru: 'Руководитель' },
  'Ticari Gayrimenkul Danışmanı': { en: 'Commercial Property Consultant', de: 'Berater für Gewerbeimmobilien', ar: 'مستشار عقارات تجارية', ru: 'Консультант по коммерческой недвижимости' },
}
const FLOOR_N: Tr = { en: 'Floor {n}', de: '{n}. Etage', ar: 'الطابق {n}', ru: '{n} этаж' }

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
