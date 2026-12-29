import type { CategoryKey, Dict, TypeKey } from './tr'

const type: Record<TypeKey, string> = { satilik: 'Zum Kauf', kiralik: 'Zur Miete', gunluk: 'Ferienmiete' }
const category: Record<CategoryKey, string> = { konut: 'Wohnimmobilie', isyeri: 'Gewerbe', arsa: 'Grundstück', villa: 'Villa', proje: 'Projekt', diger: 'Sonstiges' }
const plural: Record<CategoryKey, string> = { konut: 'Wohnimmobilien', isyeri: 'Gewerbeimmobilien', arsa: 'Grundstücke', villa: 'Villen', proje: 'Projekte', diger: 'Sonstige Immobilien' }
const suffix: Record<TypeKey, string> = { satilik: 'zum Kauf', kiralik: 'zur Miete', gunluk: 'zur Tagesmiete' }

const de: Dict = {
  meta: {
    homeTitle: 'NewLife Emlak | Gemeinsam finden wir Ihr Traumhaus',
    description: 'NewLife Emlak: Wohnungen, Gewerbeimmobilien und Grundstücke zum Kauf und zur Miete. Wir finden gemeinsam das passende Zuhause für Sie.',
  },
  nav: {
    home: 'Startseite', listings: 'Immobilien', about: 'Über uns', services: 'Leistungen', contact: 'Kontakt',
    mainMenu: 'Hauptmenü', mobileMenu: 'Mobiles Menü', menu: 'Menü', whatsappWrite: 'Per WhatsApp schreiben', language: 'Sprache',
  },
  footer: {
    about: 'NewLife Emlak begleitet Sie mit Wohn- und Gewerbeimmobilien sowie Grundstücken zum Kauf und zur Miete transparent und zuverlässig durch jeden Schritt.',
    listings: 'Immobilien', contact: 'Kontakt', rights: 'Alle Rechte vorbehalten.', license: 'Immobilienhandels-Lizenznr.',
    kvkk: 'Datenschutzhinweis (KVKK)', cookiePolicy: 'Cookie-Richtlinie', cookiePrefs: 'Cookie-Einstellungen',
  },
  cookie: {
    aria: 'Cookie-Einstellungen',
    text: 'Neben den für den Betrieb der Seite nötigen Cookies möchten wir Cookies einsetzen, um Besuche zu messen und unsere Anzeigen auszuwerten. Wenn Sie ablehnen, werden diese Cookies nicht gesetzt.',
    reject: 'Ablehnen', accept: 'Akzeptieren',
  },
  type,
  category,
  status: { opsiyonlu: 'Reserviert', satildi: 'Verkauft', kiralandi: 'Vermietet' },
  kind: (t, c) => `${category[c]} ${suffix[t]}`,
  price: {
    perMonth: ' / Monat', perNight: ' / Nacht',
    under: (v) => `Unter ${v}`, over: (v) => `Über ${v}`, million: (n) => `${n} Mio. ₺`, millionRange: (a, b) => `${a} – ${b} Mio. ₺`,
  },
  home: {
    title1: 'Gemeinsam finden wir', title2: 'Ihr Traumhaus',
    text: 'Entdecken Sie unsere Wohn- und Gewerbeimmobilien sowie Grundstücke zum Kauf und zur Miete und finden Sie das Zuhause, das zu Ihnen passt.',
    categories: 'Kategorien', featured: 'Ausgewählte Immobilien', seeAll: 'Alle Immobilien ansehen',
    loadError: 'Die Immobilien können derzeit nicht geladen werden. Bitte versuchen Sie es in Kürze erneut.', noFeatured: 'Noch keine ausgewählten Immobilien.',
    why: 'Warum NewLife Emlak',
    trust: [
      ['Zuverlässiger Service', 'Transparenter und sicherer Ablauf.'], ['Erfahrenes Team', 'Kompetente Berater.'],
      ['Großes Angebot', 'Optionen für jeden Bedarf.'], ['Persönliche Betreuung', 'Bei jedem Schritt an Ihrer Seite.'],
    ],
    contact: 'Kontakt', directions: 'Route planen', mapTitle: (name) => `Standort des Büros von ${name}`,
  },
  search: {
    type: 'Angebotsart', location: 'Stadt / Bezirk', choose: 'Auswählen', allOf: (city) => `Ganz ${city}`,
    propertyType: 'Immobilienart', all: 'Alle', priceRange: 'Preisspanne', submit: 'Suchen',
  },
  list: {
    heading: (t, c) => (t || c ? `${c ? plural[c] : 'Immobilien'}${t ? ` ${suffix[t]}` : ''}` : 'Alle Immobilien'),
    found: (n) => (n === 1 ? '1 Angebot gefunden' : `${n} Angebote gefunden`), sort: 'Sortieren',
    empty: 'Es sind noch keine Angebote veröffentlicht.', emptyFiltered: 'Keine Angebote zu diesen Kriterien. Lockern Sie die Filter und versuchen Sie es erneut.',
    seeAllLink: 'Alle Immobilien ansehen',
    seoDescription: (place, kinds, n) => `${kinds || 'Immobilien zum Kauf und zur Miete'}${place ? ` in ${place}` : ''}: ${n} aktuelle Angebote. Nach Preis, Lage und Ausstattung filtern.`,
  },
  filter: {
    title: 'Filter', address: 'Lage', city: 'Stadt', district: 'Bezirk', price: 'Preis (₺)', min: 'min', max: 'max',
    minPrice: 'Niedrigster Preis', maxPrice: 'Höchster Preis', minArea: 'Kleinste Fläche', maxArea: 'Größte Fläche',
    features: 'Ausstattung', any: 'Egal', date: 'Einstelldatum', keyword: 'Nach Stichwort filtern', keywordAria: 'Stichwort',
    keywordPlaceholder: 'z. B. Meerblick', keywordHint: 'Gesucht wird in Titel und Beschreibung (auf Türkisch).',
    auto: 'Ergebnisse beim Auswählen aktualisieren', clear: 'Zurücksetzen',
    multi: { oda: 'Zimmer', yas: 'Gebäudealter', kat: 'Etage', isitma: 'Heizung', banyo: 'Badezimmer' },
    yesNo: { balkon: 'Balkon', asansor: 'Aufzug', otopark: 'Parkplatz', esyali: 'Möbliert', site: 'In Wohnanlage', kredi: 'Finanzierbar' },
    has: 'Ja', hasNot: 'Nein', yes: 'Ja', no: 'Nein',
    studio: 'Studio (1+0)',
    age: { '0': '0 (Neubau)', '1-5': '1-5 Jahre', '6-10': '6-10 Jahre', '11-20': '11-20 Jahre', '21+': '21 und älter' },
    floor: { zemin: 'Erdgeschoss / Garten', '1-5': '1.-5. Etage', '6-10': '6.-10. Etage', '11+': 'Ab 11. Etage' },
    bath: { '4+': '4 und mehr' },
    dates: { '1': 'Letzte 24 Stunden', '3': 'Letzte 3 Tage', '7': 'Letzte 7 Tage', '15': 'Letzte 15 Tage', '30': 'Letzte 30 Tage' },
    sort: { '': 'Empfohlen', newest: 'Neueste Angebote', price_asc: 'Preis: aufsteigend', price_desc: 'Preis: absteigend', area_desc: 'm²: absteigend' },
  },
  detail: {
    breadcrumb: 'Standort', portfolioNo: 'Objekt-Nr.', share: 'Teilen', shareTitle: 'Diese Immobilie teilen', email: 'E-Mail',
    copy: 'Link kopieren', copied: 'Link kopiert', copyFailed: 'Kopieren fehlgeschlagen',
    zoom: 'Foto vergrößern', zoomN: (n) => `Foto ${n} vergrößern`, seePhotos: (n) => `${n} Fotos ansehen`,
    baths: (n) => (n === 1 ? '1 Bad' : `${n} Bäder`),
    description: 'Objektbeschreibung',
    originalNote: 'Titel und Beschreibung werden in der Originalsprache (Türkisch) angezeigt. Unsere Berater helfen Ihnen gerne weiter.',
    highlights: 'Besondere Merkmale', info: 'Objektdaten',
    specs: { type: 'Angebotsart', category: 'Immobilienart', age: 'Gebäudealter', newBuilding: 'Neubau', heating: 'Heizung', furnished: 'Möbliert', inSite: 'In Wohnanlage', credit: 'Finanzierbar', date: 'Einstelldatum' },
    team: 'Beraterteam', call: 'Anrufen', whatsapp: 'Per WhatsApp schreiben',
    name: 'Ihr Vor- und Nachname', phone: 'Ihre Telefonnummer',
    consentLink: 'Ich habe den Datenschutzhinweis', consentRest: ' gelesen und bin damit einverstanden, zu dieser Anfrage kontaktiert zu werden.',
    leadError: 'Ihre Anfrage konnte nicht gesendet werden. Bitte prüfen Sie die Angaben und versuchen Sie es erneut.', leadSubmit: 'Informationen anfordern',
    leadDone: (agent) => `Ihre Anfrage ist eingegangen. ${agent} ruft Sie so bald wie möglich an.`, ourAgent: 'Unser Berater',
    connectionError: 'Verbindung fehlgeschlagen. Bitte versuchen Sie es erneut.',
    location: 'Lage', mapTitle: (district, city) => `Karte von ${district}, ${city}`,
    mapText: (district) => `Die Immobilie befindet sich in ${district}. Die Markierung zeigt die ungefähre Lage; die genaue Adresse erhalten Sie von unserem Berater.`,
    similar: 'Ähnliche Immobilien', close: 'Schließen', prev: 'Vorheriges Foto', next: 'Nächstes Foto',
    notFound: 'Angebot nicht gefunden', notFoundText: 'Dieses Angebot wurde möglicherweise entfernt.', contactCta: 'Kontakt aufnehmen',
    waText: (title, no, url) => `Guten Tag, ich möchte Informationen zum Angebot „${title}“ (${no}). ${url}`,
  },
  legal: {
    turkishOnly: 'Dieser Rechtstext ist nur auf Türkisch verfügbar. Bei Fragen wenden Sie sich bitte an uns.',
  },
}

export default de
