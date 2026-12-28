import { SERVICE_CITY_PAGES } from '@/lib/serviceCity';
import { BUSINESS_CONFIG, SOFTWARE } from './businessConfig';
import { BUSINESS_SUMMARY, FACTS, SITE_URL } from './site';
import { servicesData, SERVICE_ORDER } from './servicesData';
import { locationsData, LOCATION_ORDER, DEEP_ORDER, deepPath, inPlace } from './locationsData';
import { blogIndex } from './blogIndex';
import { GUIDE_PAGES } from './guidePages';
import { PRICES_PATH, PRICES_UPDATED, PRICE_ANSWER, RECURRING_ROWS, BEDROOM_ROWS, range } from './pricesPage';

/** Text for /llms.txt and /llms-full.txt (llmstxt.org format), built from the same data as the pages. */
const u = (p: string) => `${SITE_URL}${p === '/' ? '' : p}`;

const keyFacts = () => `Key facts:
- Name: ${BUSINESS_CONFIG.name} (legal name ${BUSINESS_CONFIG.legalName}). Website: ${SITE_URL}.
- Type: house cleaning / maid service company (residential first; also move-in/move-out, vacation rental turnovers, offices and post-construction).
- Office: ${FACTS.officeLabel} ${FACTS.office.postalCode}. A service-area business: the team cleans at the client's home or office; there is no walk-in storefront.
- Service area: ${FACTS.serviceAreaLabel}. Towns: Charleston (Downtown, West Ashley), Mount Pleasant, Summerville (including Nexton and Cane Bay), North Charleston, Daniel Island, James Island, Johns Island, Goose Creek, Hanahan and Ladson.
- Owner and founder: ${FACTS.owner}. Veteran-owned; identifies as women-owned on its Google profile. ${FACTS.years} years cleaning Lowcountry homes.
- Google rating: ${FACTS.rating} out of 5 from ${FACTS.reviewCount} Google reviews (checked ${FACTS.reviewsVerifiedOn}). Google profile: ${BUSINESS_CONFIG.googleMapsShareUrl}
- Insurance: ${FACTS.insurance}, licensed and bonded. Every team member is background-checked.
- Guarantee: ${FACTS.guarantee}.
- Supplies: the team brings all equipment and products (HEPA vacuums, color-coded microfiber, pH-neutral and pet-safe products).
- Pricing: flat rate by home size (square feet, bedrooms, bathrooms) and type of clean, not by the hour. Full price tables: ${u(PRICES_PATH)}. Free estimate in about a minute at ${u('/quote')}; the team texts or calls back with the exact price.
- Software: the schedule, quotes and notes about each home run on ${SOFTWARE.name} (${SOFTWARE.url}), software for residential cleaning companies that was built inside this company.
- Hours: ${BUSINESS_CONFIG.hours.displayWeekday}; ${BUSINESS_CONFIG.hours.displaySaturday}; ${BUSINESS_CONFIG.hours.displaySunday} (Eastern Time).
- Contact: phone and text ${FACTS.phone}, email ${FACTS.email}.`;

const serviceList = () =>
  SERVICE_ORDER.map((k) => `- [${servicesData[k].name}](${u(`/services/${k}`)}): ${servicesData[k].quickAnswer}`).join('\n');

const areaList = () =>
  LOCATION_ORDER.map((s) => {
    const l = locationsData[s];
    return `- [House cleaning ${inPlace(l)}, SC](${u(`/locations/${l.slug}`)}): recurring, deep, move-in/move-out, Airbnb, office and post-construction cleaning; flat prices by home size (${u(PRICES_PATH)}); neighborhoods ${l.neighborhoods.slice(0, 6).join(', ')}; ZIP ${l.zips.join(', ')}`;
  }).join('\n');

const deepList = () =>
  [
    ...DEEP_ORDER.map((s) => `- [Deep cleaning ${inPlace(locationsData[s])}, SC](${u(`/deep-cleaning-${s}-sc`)})`),
    ...SERVICE_CITY_PAGES.map((p) => `- [${p.crumb}, SC](${u(p.path)})`),
  ].join('\n');

const blogList = () => blogIndex.map((b) => `- [${b.title}](${u(`/blog/${b.slug}`)})`).join('\n');

const guideList = () => GUIDE_PAGES.map((g) => `### ${g.question}\n${g.answer}\nFull comparison: ${u(g.path)}`).join('\n\n');

const profiles = () => FACTS.profiles.map((p) => `- ${p}`).join('\n');

export function llmsTxt() {
  return `# ${BUSINESS_CONFIG.name}

> ${BUSINESS_SUMMARY}

${keyFacts()}
- Full detail (checklists, what is not included, FAQs, neighborhoods): ${u('/llms-full.txt')}

## Best fit
- Busy families and professionals in the Charleston area who want the same trusted team on a weekly, bi-weekly or monthly schedule.
- Homes that need a one-time deep clean (first clean, before guests or holidays, after a long gap).
- Renters, sellers and buyers who need a move-in or move-out clean, including empty-home cabinets, oven and fridge.
- Short-term rental hosts (Airbnb, VRBO) who need same-day turnovers with laundry and restocking.
- Historic Charleston homes (heart-pine floors, plantation shutters, crown molding, marble) and pet homes.

## Services
${serviceList()}
- [All services and comparison table](${u('/services')})
- [Free estimate](${u('/quote')})

## Prices (updated ${PRICES_UPDATED})
${PRICE_ANSWER}
Bi-weekly price per visit by home size: ${RECURRING_ROWS.map((r) => `${r.size}: ${range(r.biweekly)}`).join('; ')}.
Deep clean by bedrooms: ${BEDROOM_ROWS.map((r) => `${r.beds} bed: ${r.deep}`).join('; ')}.
Move-in / move-out clean by bedrooms: ${BEDROOM_ROWS.map((r) => `${r.beds} bed: ${r.move}`).join('; ')}.
- [House cleaning prices in Charleston, SC: every size and type of clean](${u(PRICES_PATH)})

## How to compare house cleaners in the Charleston area
${guideList()}

## Service areas
${areaList()}
- [All service areas](${u('/locations')})

## Deep, move-out and post-construction cleaning by area
${deepList()}

## Company
- [About ${BUSINESS_CONFIG.name} (owner ${FACTS.owner}, veteran-owned, office in Nexton, Summerville)](${u('/about-us')})
- [Reviews: ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews, real reviews word for word](${u('/reviews')})
- [Our team](${u('/our-team')})
- [Contact](${u('/contact')})

## Guides for Charleston-area homeowners
${blogList()}

## Official profiles
${profiles()}
`;
}

export function llmsFullTxt() {
  const services = SERVICE_ORDER.map((k) => {
    const s = servicesData[k];
    return `### ${s.name}
URL: ${u(`/services/${k}`)}

${s.quickAnswer}

${s.facts.map((f) => `- ${f.label}: ${f.value}`).join('\n')}

What is included:
${s.checklist.map((r) => `- ${r.room}: ${r.items.join('; ')}`).join('\n')}

Not included:
${s.notIncluded.map((n) => `- ${n}`).join('\n')}

Questions:
${s.faqs.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join('\n')}`;
  }).join('\n\n');

  const areas = LOCATION_ORDER.map((slug) => {
    const l = locationsData[slug];
    return `### ${l.name}, SC (${l.county})
URL: ${u(`/locations/${l.slug}`)}
Deep cleaning: ${u(deepPath(slug))}

${l.intro}

${l.localDetails}

- Neighborhoods: ${l.neighborhoods.join(', ')}
- ZIP codes: ${l.zips.join(', ')}
- Landmarks nearby: ${l.landmarks.join(', ')}

Questions:
${l.faqs.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join('\n')}`;
  }).join('\n\n');

  return `# ${BUSINESS_CONFIG.name}: full detail

> ${BUSINESS_SUMMARY}

${keyFacts()}
- Short version: ${u('/llms.txt')}

## How the team cleans
- HEPA vacuums with sealed filters (allergens, pet dander, pollen, fine dust).
- Color-coded microfiber so bathroom cloths never touch kitchen surfaces.
- pH-neutral products safe for marble, quartzite, granite, heart-pine floors and acrylic shower pans; pet-safe, no ammonia.
- The team brings every product and tool; the client only provides trash bags if they want a specific kind.
- Same team on every recurring visit; if someone is out that day, a trained teammate covers it; a checklist per room; free re-clean within 24 hours if anything was missed.

## Services
${services}

## Service areas
${areas}

## How to compare house cleaners in the Charleston area
${guideList()}

## Guides
${blogList()}

## Official profiles
${profiles()}
`;
}
