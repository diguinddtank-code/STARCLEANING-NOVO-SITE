import { BUSINESS_CONFIG } from './businessConfig';
import { servicesData, SERVICE_ORDER } from './servicesData';
import { locationsData, LOCATION_ORDER, type LocationData } from './locationsData';
import { SIZE_RANGES } from './pricing';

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

/** One sentence, identical on the site, in the schema, in llms.txt and on every outside profile (re-exported by lib/facts.ts). */
export const BRAND_LINE = `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, serving Charleston, Mount Pleasant, Summerville and the rest of the Charleston area since ${FACTS.foundingYear}.`;

/** One-paragraph description used by the schema and llms.txt. Keep it in line with the Google profile. */
export const BUSINESS_SUMMARY = `${BRAND_LINE} Star Cleaning LLC has its office in ${BUSINESS_CONFIG.office.neighborhood}, ${BUSINESS_CONFIG.office.locality}, and cleans homes in Charleston, Mount Pleasant, Summerville, North Charleston, Daniel Island, James Island, Johns Island, West Ashley, Goose Creek, Hanahan and Ladson. It was founded and is run by Mariana.`;

/** Extra towns in the service area that have no page of their own yet. */
const EXTRA_AREAS = [
  { name: 'West Ashley', type: 'Place', postalCode: '29407', wiki: 'West_Ashley', wikidata: 'Q7984326' },
  { name: 'Goose Creek', type: 'City', postalCode: '29445', wiki: 'Goose_Creek,_South_Carolina', wikidata: 'Q1537768' },
  { name: 'Hanahan', type: 'City', postalCode: '29410', wiki: 'Hanahan,_South_Carolina', wikidata: 'Q2360629' },
];

/** Islands and neighborhoods are Places; towns and cities are Cities. */
const PLACE_SLUGS = ['daniel-island', 'johns-island'];

/**
 * A served town as a schema.org City, named in full ("Summerville, South Carolina") and tied to its
 * Wikipedia page and Wikidata item, so it is not confused with the other Summervilles.
 */
export const cityPlace = (l: LocationData) => ({
  '@type': PLACE_SLUGS.includes(l.slug) ? 'Place' : 'City',
  name: `${l.name}, South Carolina`,
  sameAs: [l.wiki, l.wikidata],
});

/** Published prices as schema.org offers (per visit, USD). Same numbers as the price page. */
const span = (pick: (r: (typeof SIZE_RANGES)[number]) => number[]) => {
  const all = SIZE_RANGES.slice(0, 9).flatMap(pick);
  return [Math.min(...all), Math.max(...all)];
};
export const PRICE_SPANS = {
  'residential-cleaning': span((r) => [...r.weekly, ...r.biweekly, ...r.monthly]),
  'deep-cleaning': span((r) => r.options.flatMap((o) => [...o.deep])),
  'move-in-move-out-cleaning': span((r) => r.options.flatMap((o) => [...o.move])),
} as Record<string, number[]>;
export const priceSpec = (k: string) =>
  PRICE_SPANS[k]
    ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: PRICE_SPANS[k][0], maxPrice: PRICE_SPANS[k][1], priceCurrency: 'USD' } }
    : {};

/** The site-wide LocalBusiness node. Pages point to it by BUSINESS_ID. */
export function localBusinessSchema() {
  const areas = [
    ...LOCATION_ORDER.map((slug) => {
      const l = locationsData[slug];
      return { ...cityPlace(l), url: abs(`/locations/${l.slug}`) };
    }),
    ...EXTRA_AREAS.map((a) => ({
      '@type': a.type,
      name: `${a.name}, South Carolina`,
      sameAs: [`https://en.wikipedia.org/wiki/${a.wiki}`, `https://www.wikidata.org/wiki/${a.wikidata}`],
    })),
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
    hasMap: BUSINESS_CONFIG.googleMapsCidUrl,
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
    paymentAccepted: 'Credit Card, Debit Card, Apple Pay, Google Pay, Link, Venmo, Zelle, Check, Cash',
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
        ...priceSpec(k),
        url: abs(`/services/${k}`),
        itemOffered: {
          '@type': 'Service',
          '@id': `${abs(`/services/${k}`)}#service`,
          name: servicesData[k].name,
          serviceType: servicesData[k].serviceType,
          url: abs(`/services/${k}`),
        },
      })),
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

export function webPageSchema(opts: { path: string; name: string; description: string; image?: string; about?: object[]; updated?: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image) } } : {}),
    ...(opts.about ? { about: opts.about } : {}),
    dateModified: opts.updated ?? PAGES_UPDATED,
    author: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export const cityEntity = (name: string) => {
  const l = Object.values(locationsData).find((x) => x.name === name);
  return l ? cityPlace(l) : { '@type': 'City', name: `${name}, South Carolina` };
};

export const jsonLd = (graph: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
