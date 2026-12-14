import { BUSINESS_CONFIG } from './businessConfig';
import { servicesData, SERVICE_ORDER } from './servicesData';
import { locationsData, LOCATION_ORDER } from './locationsData';

/** Site-wide facts and SEO helpers. Every claim here is on the Google profile or in llms.txt. */
export const SITE_URL = 'https://www.starcleaningsc.com';
/** Last real content rewrite of the service, area and deep-cleaning pages. Shown on the pages and sent in the sitemap. */
export const PAGES_UPDATED = '2026-11-12';
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const FACTS = {
  years: 18,
  rating: BUSINESS_CONFIG.ratingValue,
  reviewCount: BUSINESS_CONFIG.reviewCount,
  reviewCountDisplay: BUSINESS_CONFIG.reviewCountDisplay,
  insurance: '$2M general liability',
  guarantee: 'Free re-clean within 24 hours if anything is missed',
  phone: BUSINESS_CONFIG.phone,
  phoneRaw: BUSINESS_CONFIG.phoneRaw,
  hours: BUSINESS_CONFIG.hours.scheduleText,
  owner: 'Mariana',
  base: 'Summerville, SC',
  office: BUSINESS_CONFIG.office,
  officeLabel: `${BUSINESS_CONFIG.office.neighborhood}, ${BUSINESS_CONFIG.office.locality}, SC`,
  serviceAreaLabel: 'the Charleston, SC metro (Charleston, Berkeley and Dorchester counties)',
  foundingYear: 2008,
  email: BUSINESS_CONFIG.email,
  profiles: BUSINESS_CONFIG.profiles,
  reviewsVerifiedOn: BUSINESS_CONFIG.reviewsVerifiedOn,
};

/** One-paragraph description used by the schema and llms.txt. Keep it in line with the Google profile. */
export const BUSINESS_SUMMARY = `Star Cleaning SC (Star Cleaning LLC) is a veteran-owned house cleaning company with its office in ${BUSINESS_CONFIG.office.neighborhood}, ${BUSINESS_CONFIG.office.locality}, serving the Charleston, SC metro: Charleston, Mount Pleasant, Summerville, North Charleston, Daniel Island, James Island, Johns Island, West Ashley, Goose Creek, Hanahan and Ladson. Founded and run by Mariana, it has cleaned Lowcountry homes for ${FACTS.years} years and is rated ${BUSINESS_CONFIG.ratingValue} stars from ${BUSINESS_CONFIG.reviewCount} Google reviews.`;

/** Extra towns in the service area that have no page of their own yet. */
const EXTRA_AREAS = [
  { name: 'West Ashley', postalCode: '29407', wiki: 'West_Ashley' },
  { name: 'Goose Creek', postalCode: '29445', wiki: 'Goose_Creek,_South_Carolina' },
  { name: 'Hanahan', postalCode: '29410', wiki: 'Hanahan,_South_Carolina' },
];

/** The site-wide LocalBusiness node. Pages point to it by BUSINESS_ID. */
export function localBusinessSchema() {
  const areas = [
    ...LOCATION_ORDER.map((slug) => {
      const l = locationsData[slug];
      return { '@type': 'City', name: `${l.name}, SC`, postalCode: l.zips[0], url: abs(`/locations/${l.slug}`) };
    }),
    ...EXTRA_AREAS.map((a) => ({ '@type': 'Place', name: `${a.name}, SC`, postalCode: a.postalCode, sameAs: `https://en.wikipedia.org/wiki/${a.wiki}` })),
  ];
  return {
    // schema.org has no cleaning-specific type; HomeAndConstructionBusiness is "services around the home"
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': BUSINESS_ID,
    name: BUSINESS_CONFIG.name,
    legalName: BUSINESS_CONFIG.legalName,
    alternateName: ['Star Cleaning', 'Star Cleaning LLC'],
    url: SITE_URL,
    logo: abs('/images/logo-mark.png'),
    image: [abs('/images/logo-mark.png'), abs('/images/owner-photo.jpg')],
    description: BUSINESS_SUMMARY,
    slogan: 'Get your weekends back.',
    telephone: BUSINESS_CONFIG.phoneRaw,
    email: BUSINESS_CONFIG.email,
    hasMap: BUSINESS_CONFIG.googleMapsShareUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS_CONFIG.office.locality,
      addressRegion: BUSINESS_CONFIG.office.region,
      postalCode: BUSINESS_CONFIG.office.postalCode,
      addressCountry: BUSINESS_CONFIG.office.country,
    },
    areaServed: areas,
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: { '@type': 'GeoCoordinates', latitude: 32.7765, longitude: -79.9311 },
      geoRadius: '48280',
    },
    founder: { '@type': 'Person', '@id': `${SITE_URL}/about-us#owner`, name: 'Mariana', jobTitle: 'Owner & Founder' },
    foundingDate: String(FACTS.foundingYear),
    priceRange: '$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Credit Card, Debit Card, Online Invoice, Apple Pay, Google Pay',
    openingHoursSpecification: BUSINESS_CONFIG.schemaOpeningHours,
    knowsAbout: [
      'House cleaning',
      'Recurring maid service',
      'Deep house cleaning',
      'Move-in and move-out cleaning',
      'Vacation rental and Airbnb turnover cleaning',
      'Office cleaning',
      'Post-construction cleaning',
      'Hard water stain removal',
      'Historic Charleston home care',
      'Pet-friendly house cleaning',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cleaning services',
      itemListElement: SERVICE_ORDER.map((k) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': `${abs(`/services/${k}`)}#service`,
          name: servicesData[k].name,
          serviceType: servicesData[k].serviceType,
          url: abs(`/services/${k}`),
        },
      })),
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS_CONFIG.ratingValue,
      bestRating: BUSINESS_CONFIG.bestRating,
      reviewCount: BUSINESS_CONFIG.reviewCount,
    },
    sameAs: BUSINESS_CONFIG.profiles,
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: BUSINESS_CONFIG.name,
    alternateName: BUSINESS_CONFIG.legalName,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '' : path}`);

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function webPageSchema(opts: { path: string; name: string; description: string; image?: string; about?: object[] }) {
  return {
    '@type': 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image) } } : {}),
    ...(opts.about ? { about: opts.about } : {}),
    dateModified: PAGES_UPDATED,
    author: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export const cityEntity = (name: string) => ({
  '@type': 'City',
  name: `${name}, SC`,
  sameAs: `https://en.wikipedia.org/wiki/${name.replace(/ /g, '_')},_South_Carolina`,
});

export const jsonLd = (graph: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
