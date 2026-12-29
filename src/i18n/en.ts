import type { CategoryKey, Dict, TypeKey } from './tr'

const type: Record<TypeKey, string> = { satilik: 'For Sale', kiralik: 'For Rent', gunluk: 'Daily Rental' }
const category: Record<CategoryKey, string> = { konut: 'Residential', isyeri: 'Commercial', arsa: 'Land', villa: 'Villa', proje: 'Project', diger: 'Other' }
const plural: Record<CategoryKey, string> = { konut: 'Homes', isyeri: 'Commercial Properties', arsa: 'Land', villa: 'Villas', proje: 'Projects', diger: 'Other Properties' }
const suffix: Record<TypeKey, string> = { satilik: 'for Sale', kiralik: 'for Rent', gunluk: 'for Daily Rent' }

const en: Dict = {
  meta: {
    homeTitle: "NewLife Emlak | Let's Find Your Dream Home Together",
    description: 'NewLife Emlak: homes, commercial properties and land for sale and for rent. Let us find the right place for you.',
  },
  nav: {
    home: 'Home', listings: 'Properties', about: 'About Us', services: 'Services', contact: 'Contact',
    mainMenu: 'Main menu', mobileMenu: 'Mobile menu', menu: 'Menu', whatsappWrite: 'Message us on WhatsApp', language: 'Language',
  },
  footer: {
    about: 'NewLife Emlak offers transparent and reliable advice at every step of buying, selling and renting, with homes, commercial properties and land for sale and for rent.',
    listings: 'Properties', contact: 'Contact', rights: 'All rights reserved.', license: 'Real Estate Trade Licence No',
    kvkk: 'Privacy Notice (KVKK)', cookiePolicy: 'Cookie Policy', cookiePrefs: 'Cookie preferences',
  },
  cookie: {
    aria: 'Cookie preferences',
    text: 'Besides the cookies needed to run the site, we would like to use cookies to measure visits and evaluate our ads. If you decline, these cookies are not set.',
    reject: 'Decline', accept: 'Accept',
  },
  type,
  category,
  status: { opsiyonlu: 'Reserved', satildi: 'Sold', kiralandi: 'Rented' },
  kind: (t, c) => `${category[c]} ${suffix[t]}`,
  price: {
    perMonth: ' / month', perNight: ' / night',
    under: (v) => `Under ${v}`, over: (v) => `Over ${v}`, million: (n) => `₺${n} million`, millionRange: (a, b) => `₺${a} – ${b} million`,
  },
  home: {
    title1: "Let's Find Your", title2: 'Dream Home Together',
    text: 'Browse our homes, commercial properties and land for sale and for rent, and discover the place that suits you best.',
    categories: 'Categories', featured: 'Featured Properties', seeAll: 'See All Properties',
    loadError: 'Properties cannot be loaded right now. Please try again shortly.', noFeatured: 'No featured properties yet.',
    why: 'Why NewLife Emlak',
    trust: [
      ['Reliable Service', 'A transparent and safe process.'], ['Expert Team', 'Experienced consultants.'],
      ['Wide Portfolio', 'Options for every need.'], ['Personal Support', 'With you at every step.'],
    ],
    contact: 'Contact', directions: 'Get directions', mapTitle: (name) => `${name} office location`,
  },
  search: {
    type: 'Listing type', location: 'City / District', choose: 'Select', allOf: (city) => `All of ${city}`,
    propertyType: 'Property Type', all: 'All', priceRange: 'Price Range', submit: 'Search',
  },
  list: {
    heading: (t, c) => (t || c ? `${c ? plural[c] : 'Properties'}${t ? ` ${suffix[t]}` : ''}` : 'All Properties'),
    found: (n) => (n === 1 ? '1 listing found' : `${n} listings found`), sort: 'Sort',
    empty: 'There are no published listings yet.', emptyFiltered: 'No listings match these criteria. Loosen the filters and try again.',
    seeAllLink: 'See all properties',
    seoDescription: (place, kinds, n) => `${kinds || 'Properties for sale and for rent'}${place ? ` in ${place}` : ''}: ${n} current listings. Filter by price, location and features.`,
  },
  filter: {
    title: 'Filters', address: 'Location', city: 'City', district: 'District', price: 'Price (₺)', min: 'min', max: 'max',
    minPrice: 'Lowest price', maxPrice: 'Highest price', minArea: 'Smallest area', maxArea: 'Largest area',
    features: 'Features', any: 'Any', date: 'Listing Date', keyword: 'Filter by Keyword', keywordAria: 'Keyword',
    keywordPlaceholder: 'e.g. sea view', keywordHint: 'Searched in the listing title and description (in Turkish).',
    auto: 'Update results as I select', clear: 'Clear',
    multi: { oda: 'Rooms', yas: 'Building Age', kat: 'Floor', isitma: 'Heating', banyo: 'Bathrooms' },
    yesNo: { balkon: 'Balcony', asansor: 'Lift', otopark: 'Parking', esyali: 'Furnished', site: 'In a Gated Complex', kredi: 'Eligible for Mortgage' },
    has: 'Yes', hasNot: 'No', yes: 'Yes', no: 'No',
    studio: 'Studio (1+0)',
    age: { '0': '0 (New build)', '1-5': '1-5 years', '6-10': '6-10 years', '11-20': '11-20 years', '21+': '21 and over' },
    floor: { zemin: 'Ground / Garden', '1-5': 'Floors 1-5', '6-10': 'Floors 6-10', '11+': 'Floor 11 and above' },
    bath: { '4+': '4 or more' },
    dates: { '1': 'Last 24 hours', '3': 'Last 3 days', '7': 'Last 7 days', '15': 'Last 15 days', '30': 'Last 30 days' },
    sort: { '': 'Recommended', newest: 'Newest listings', price_asc: 'Price: low to high', price_desc: 'Price: high to low', area_desc: 'm²: large to small' },
  },
  detail: {
    breadcrumb: 'Location', portfolioNo: 'Listing No', share: 'Share', shareTitle: 'Share this property', email: 'Email',
    copy: 'Copy link', copied: 'Link copied', copyFailed: 'Could not copy',
    zoom: 'Enlarge photo', zoomN: (n) => `Enlarge photo ${n}`, seePhotos: (n) => `See ${n} Photos`,
    baths: (n) => (n === 1 ? '1 Bathroom' : `${n} Bathrooms`),
    description: 'Property Description',
    originalNote: 'The title and description are shown in the original language (Turkish). Our consultants will be glad to assist you in English.',
    highlights: 'Key Features', info: 'Listing Details',
    specs: { type: 'Listing Type', category: 'Property Type', age: 'Building Age', newBuilding: 'New build', heating: 'Heating', furnished: 'Furnished', inSite: 'In a Gated Complex', credit: 'Eligible for Mortgage', date: 'Listing Date' },
    team: 'Consultant Team', call: 'Call', whatsapp: 'Message on WhatsApp',
    name: 'Your Full Name', phone: 'Your Phone Number',
    consentLink: 'I have read the privacy notice', consentRest: '; I agree to be contacted about this request.',
    leadError: 'Your request could not be sent. Please check the details and try again.', leadSubmit: 'Request Information',
    leadDone: (agent) => `Your request has been received. ${agent} will call you as soon as possible.`, ourAgent: 'Our consultant',
    connectionError: 'Connection failed. Please try again.',
    location: 'Location', mapTitle: (district, city) => `Map of ${district}, ${city}`,
    mapText: (district) => `The property is located in ${district}. The marker shows the approximate location; contact our consultant for the exact address.`,
    similar: 'Similar Properties', close: 'Close', prev: 'Previous photo', next: 'Next photo',
    notFound: 'Listing not found', notFoundText: 'This listing may have been removed.', contactCta: 'Get in Touch',
    waText: (title, no, url) => `Hello, I would like information about the listing "${title}" (${no}). ${url}`,
  },
  legal: {
    turkishOnly: 'This legal text is available in Turkish only. If you have any questions, please contact us.',
  },
}

export default en
