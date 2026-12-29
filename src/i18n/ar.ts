import type { CategoryKey, Dict, TypeKey } from './tr'

const type: Record<TypeKey, string> = { satilik: 'للبيع', kiralik: 'للإيجار', gunluk: 'إيجار يومي' }
const category: Record<CategoryKey, string> = { konut: 'سكني', isyeri: 'تجاري', arsa: 'أرض', villa: 'فيلا', proje: 'مشروع', diger: 'أخرى' }
const plural: Record<CategoryKey, string> = { konut: 'عقارات سكنية', isyeri: 'عقارات تجارية', arsa: 'أراضٍ', villa: 'فلل', proje: 'مشاريع', diger: 'عقارات أخرى' }
const kindName: Record<CategoryKey, string> = { konut: 'عقار سكني', isyeri: 'عقار تجاري', arsa: 'أرض', villa: 'فيلا', proje: 'مشروع', diger: 'عقار' }

const ar: Dict = {
  meta: {
    homeTitle: 'NewLife Emlak | لنجد معاً منزل أحلامك',
    description: 'NewLife Emlak: عقارات سكنية وتجارية وأراضٍ للبيع والإيجار. لنجد معاً المكان الأنسب لك.',
  },
  nav: {
    home: 'الرئيسية', listings: 'العقارات', about: 'من نحن', services: 'خدماتنا', contact: 'اتصل بنا',
    mainMenu: 'القائمة الرئيسية', mobileMenu: 'قائمة الجوال', menu: 'القائمة', whatsappWrite: 'راسلنا على واتساب', language: 'اللغة',
  },
  footer: {
    about: 'تقدّم NewLife Emlak استشارات شفافة وموثوقة في كل خطوة من عملية البيع والشراء والإيجار، عبر عقارات سكنية وتجارية وأراضٍ.',
    listings: 'العقارات', contact: 'اتصل بنا', rights: 'جميع الحقوق محفوظة.', license: 'رقم ترخيص تجارة العقارات',
    kvkk: 'إشعار حماية البيانات (KVKK)', cookiePolicy: 'سياسة ملفات تعريف الارتباط', cookiePrefs: 'إعدادات ملفات تعريف الارتباط',
  },
  cookie: {
    aria: 'إعدادات ملفات تعريف الارتباط',
    text: 'إضافةً إلى الملفات اللازمة لعمل الموقع، نودّ استخدام ملفات تعريف الارتباط لقياس الزيارات وتقييم إعلاناتنا. إذا رفضت فلن تُحفظ هذه الملفات.',
    reject: 'رفض', accept: 'قبول',
  },
  type,
  category,
  status: { opsiyonlu: 'محجوز', satildi: 'تم البيع', kiralandi: 'تم التأجير' },
  kind: (t, c) => `${kindName[c]} ${type[t]}`,
  price: {
    perMonth: ' / شهرياً', perNight: ' / لليلة',
    under: (v) => `أقل من ${v}`, over: (v) => `أكثر من ${v}`, million: (n) => `${n} مليون ₺`, millionRange: (a, b) => `${a} – ${b} مليون ₺`,
  },
  home: {
    title1: 'لنجد معاً', title2: 'منزل أحلامك',
    text: 'تصفّح عقاراتنا السكنية والتجارية والأراضي المعروضة للبيع والإيجار، واكتشف المكان الأنسب لك.',
    categories: 'الفئات', featured: 'عقارات مميزة', seeAll: 'عرض جميع العقارات',
    loadError: 'تعذّر تحميل العقارات حالياً. يُرجى المحاولة بعد قليل.', noFeatured: 'لا توجد عقارات مميزة بعد.',
    why: 'لماذا NewLife Emlak',
    trust: [
      ['خدمة موثوقة', 'إجراءات شفافة وآمنة.'], ['فريق خبير', 'مستشارون ذوو خبرة.'],
      ['خيارات واسعة', 'عقارات تناسب كل حاجة.'], ['دعم شخصي', 'معك في كل خطوة.'],
    ],
    contact: 'اتصل بنا', directions: 'احصل على الاتجاهات', mapTitle: (name) => `موقع مكتب ${name}`,
  },
  search: {
    type: 'نوع العرض', location: 'المدينة / المنطقة', choose: 'اختر', allOf: (city) => `كل ${city}`,
    propertyType: 'نوع العقار', all: 'الكل', priceRange: 'نطاق السعر', submit: 'بحث',
  },
  list: {
    heading: (t, c) => (t || c ? `${c ? plural[c] : 'عقارات'}${t ? ` ${type[t]}` : ''}` : 'جميع العقارات'),
    found: (n) => `تم العثور على ${n} إعلان`, sort: 'ترتيب',
    empty: 'لا توجد إعلانات منشورة بعد.', emptyFiltered: 'لا توجد إعلانات مطابقة لهذه المعايير. خفّف الفلاتر وحاول مجدداً.',
    seeAllLink: 'عرض جميع العقارات',
    seoDescription: (place, kinds, n) => `${kinds || 'عقارات للبيع والإيجار'}${place ? ` في ${place}` : ''}: ${n} إعلان حالي. تصفية حسب السعر والموقع والمواصفات.`,
  },
  filter: {
    title: 'الفلاتر', address: 'الموقع', city: 'المدينة', district: 'المنطقة', price: 'السعر (₺)', min: 'من', max: 'إلى',
    minPrice: 'أدنى سعر', maxPrice: 'أعلى سعر', minArea: 'أصغر مساحة', maxArea: 'أكبر مساحة',
    features: 'المواصفات', any: 'لا يهم', date: 'تاريخ الإعلان', keyword: 'تصفية بكلمة', keywordAria: 'كلمة',
    keywordPlaceholder: 'مثال: إطلالة بحرية', keywordHint: 'يتم البحث في عنوان الإعلان ووصفه (بالتركية).',
    auto: 'تحديث النتائج عند الاختيار', clear: 'مسح',
    multi: { oda: 'عدد الغرف', yas: 'عمر البناء', kat: 'الطابق', isitma: 'التدفئة', banyo: 'عدد الحمامات' },
    yesNo: { balkon: 'شرفة', asansor: 'مصعد', otopark: 'موقف سيارات', esyali: 'مفروش', site: 'ضمن مجمّع سكني', kredi: 'مؤهل للتمويل العقاري' },
    has: 'يوجد', hasNot: 'لا يوجد', yes: 'نعم', no: 'لا',
    studio: 'استوديو (1+0)',
    age: { '0': '0 (بناء جديد)', '1-5': '1-5 سنوات', '6-10': '6-10 سنوات', '11-20': '11-20 سنة', '21+': '21 سنة فأكثر' },
    floor: { zemin: 'أرضي / حديقة', '1-5': 'الطوابق 1-5', '6-10': 'الطوابق 6-10', '11+': 'الطابق 11 فما فوق' },
    bath: { '4+': '4 فأكثر' },
    dates: { '1': 'آخر 24 ساعة', '3': 'آخر 3 أيام', '7': 'آخر 7 أيام', '15': 'آخر 15 يوماً', '30': 'آخر 30 يوماً' },
    sort: { '': 'المقترح', newest: 'الأحدث', price_asc: 'السعر: من الأقل إلى الأعلى', price_desc: 'السعر: من الأعلى إلى الأقل', area_desc: 'المساحة: من الأكبر إلى الأصغر' },
  },
  detail: {
    breadcrumb: 'الموقع', portfolioNo: 'رقم العقار', share: 'مشاركة', shareTitle: 'شارك هذا العقار', email: 'البريد الإلكتروني',
    copy: 'نسخ الرابط', copied: 'تم نسخ الرابط', copyFailed: 'تعذّر النسخ',
    zoom: 'تكبير الصورة', zoomN: (n) => `تكبير الصورة ${n}`, seePhotos: (n) => `عرض ${n} صور`,
    baths: (n) => `${n} حمام`,
    description: 'وصف العقار',
    originalNote: 'العنوان والوصف معروضان باللغة الأصلية (التركية). يسعد مستشارونا بمساعدتك.',
    highlights: 'أبرز المزايا', info: 'تفاصيل الإعلان',
    specs: { type: 'نوع العرض', category: 'نوع العقار', age: 'عمر البناء', newBuilding: 'بناء جديد', heating: 'التدفئة', furnished: 'مفروش', inSite: 'ضمن مجمّع سكني', credit: 'مؤهل للتمويل العقاري', date: 'تاريخ الإعلان' },
    team: 'فريق المستشارين', call: 'اتصال', whatsapp: 'راسلنا على واتساب',
    name: 'الاسم الكامل', phone: 'رقم الهاتف',
    consentLink: 'قرأت إشعار حماية البيانات', consentRest: ' وأوافق على التواصل معي بخصوص هذا الطلب.',
    leadError: 'تعذّر إرسال طلبك. يُرجى التحقق من البيانات والمحاولة مجدداً.', leadSubmit: 'اطلب معلومات',
    leadDone: (agent) => `تم استلام طلبك. سيتصل بك ${agent} في أقرب وقت.`, ourAgent: 'مستشارنا',
    connectionError: 'تعذّر الاتصال. يُرجى المحاولة مجدداً.',
    location: 'الموقع', mapTitle: (district, city) => `خريطة ${district}، ${city}`,
    mapText: (district) => `يقع العقار في منطقة ${district}. تُظهر العلامة الموقع التقريبي؛ للحصول على العنوان الدقيق تواصل مع مستشارنا.`,
    similar: 'عقارات مشابهة', close: 'إغلاق', prev: 'الصورة السابقة', next: 'الصورة التالية',
    notFound: 'الإعلان غير موجود', notFoundText: 'ربما تمت إزالة هذا الإعلان.', contactCta: 'تواصل معنا',
    waText: (title, no, url) => `مرحباً، أودّ الحصول على معلومات عن الإعلان "${title}" (${no}). ${url}`,
  },
  legal: {
    turkishOnly: 'هذا النص القانوني متاح باللغة التركية فقط. إذا كانت لديك أي أسئلة، يُرجى التواصل معنا.',
  },
}

export default ar
