import { BUSINESS_CONFIG } from './businessConfig';
import type { ServiceSlug } from './servicesData';

/**
 * Service + city pages (/move-out-cleaning-summerville-sc …). Only where there is something real and local
 * to say; facts come from lib/locationsData.ts and lib/servicesData.ts. Prices come from lib/pricing.ts.
 */
export interface ServiceCityData {
  path: string;
  service: ServiceSlug;
  city: string; // locationsData slug
  updated: string;
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  eyebrow: string;
  h1: [string, string];
  lead: string;
  question: string;
  /** 40 to 60 words that answer alone. */
  answer: string;
  /** "move": price table from the move column; "quote": priced after the scope is known. */
  price: 'move' | 'quote';
  priceQuestion: string;
  priceText: string;
  spotsTitle: string;
  spots: { spot: string; why: string; what: string }[];
  whenTitle: string;
  when: string[];
  faqs: { q: string; a: string }[];
  blog: string[];
  /** For a place that is not one of our city pages (a base, a beach town). `city` is then the closest city page. */
  place?: { name: string; where: string; entity: object };
  /** Other city pages that should link here. */
  alsoCities?: string[];
  /** Public pages the local facts come from, shown at the end of the page. */
  sources?: { label: string; href: string }[];
}

const UPDATED = '2026-12-20';

export const MOVE_OUT_SUMMERVILLE: ServiceCityData = {
  path: '/move-out-cleaning-summerville-sc',
  service: 'move-in-move-out-cleaning',
  city: 'summerville',
  updated: UPDATED,
  metaTitle: 'Move-Out & Move-In Cleaning in Summerville, SC | Star Cleaning',
  metaDescription:
    'Move-out and move-in cleaning in Summerville, SC, from Nexton and Cane Bay to Historic Downtown: inside cabinets, fridge and oven, baseboards and baths. Flat price by home size.',
  crumb: 'Move-out cleaning in Summerville',
  eyebrow: 'Move-out & move-in · Summerville, SC',
  h1: ['Move-out cleaning', 'in Summerville, SC.'],
  lead: 'Empty-home cleaning for renters, sellers and new owners in Summerville, from Nexton and Cane Bay to Historic Downtown. Inside every cabinet, the fridge and the oven, with a free re-clean if anything is missed.',
  question: 'Who does move-out cleaning in Summerville, SC?',
  answer: `Star Cleaning SC, a veteran-owned company with its office in Nexton, cleans empty homes across Summerville for renters, sellers and new owners. A move-out or move-in clean covers inside every cabinet and drawer, the fridge, freezer and oven, bathrooms, baseboards, sills and interior windows. The price is flat, set by home size and bed/bath count. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
  price: 'move',
  priceQuestion: 'How much does move-out cleaning cost in Summerville?',
  priceText: 'A flat price set by the size of the home and the number of bedrooms and bathrooms, the same as in the rest of our service area. Military families get 10% off. A garage can be added for $50.',
  spotsTitle: 'What does a Summerville move-out clean focus on?',
  spots: [
    { spot: 'Inside cabinets, fridge and oven', why: 'Kitchens, bathrooms and baseboards are where move-out inspections focus.', what: 'Inside and outside every cabinet and drawer; fridge, freezer and oven degreased.' },
    { spot: 'Window sills, blinds and tracks', why: 'Pine and azalea pollen coats Summerville sills and vents every spring.', what: 'Sills, tracks and blinds wiped clean, vents dusted.' },
    { spot: 'Cabinets, floors and vent covers in new builds', why: 'Moving into Nexton, Cane Bay or Carnes Crossroads? Fine construction dust settles for months.', what: 'Construction dust cleared before your things go in.' },
    { spot: 'Showers, tubs and grout', why: 'Soap scum and hard water are what a landlord or buyer notices first.', what: 'Intensive scrubbing of showers, tubs and grout; chrome polished.' },
  ],
  whenTitle: 'When should you book a move-out clean in Summerville?',
  when: [
    'After the movers leave and before the final walk-through, with power and hot water still on.',
    'Before listing photos or the closing, if you are selling.',
    'Before you move into a new build in Nexton, Cane Bay or Carnes Crossroads.',
    'One to two weeks ahead, especially at the end of the month.',
  ],
  faqs: [
    { q: 'Do you do move-out cleaning in Nexton and Cane Bay?', a: 'Yes. Our office is in Nexton, and we clean empty homes across Summerville, including Nexton, Cane Bay Plantation, Carnes Crossroads, The Ponds and Historic Downtown.' },
    { q: 'Do you offer a military discount on move-out cleaning?', a: 'Yes. Military families get 10% off. We are veteran-owned and fit move-out cleans to your moving dates.' },
    { q: 'Do you guarantee I will get my security deposit back?', a: 'We cannot control a landlord’s decisions about damage or lease terms, but we guarantee our cleaning: if a cleaning issue is pointed out within 24 hours, we come back and fix it free.' },
    { q: 'Do I need to leave the electricity and water on?', a: 'Yes. We need power and running hot water to run the vacuums, clean the appliances and mop the floors.' },
  ],
  blog: ['move-out-cleaning-cost-summerville-sc', 'move-out-cleaning-checklist-security-deposit-charleston-sc', 'how-to-clean-before-moving-in-checklist-charleston-sc'],
};

export const MOVE_OUT_MOUNT_PLEASANT: ServiceCityData = {
  path: '/move-out-cleaning-mount-pleasant-sc',
  service: 'move-in-move-out-cleaning',
  city: 'mount-pleasant',
  updated: '2026-12-27',
  metaTitle: 'Move-Out & Move-In Cleaning in Mount Pleasant, SC | Star Cleaning',
  metaDescription:
    'Move-out and move-in cleaning in Mount Pleasant, SC, from the Old Village to Carolina Park. Inside cabinets, fridge and oven. Flat price by home size.',
  crumb: 'Move-out cleaning in Mount Pleasant',
  eyebrow: 'Move-out & move-in · Mount Pleasant, SC',
  h1: ['Move-out cleaning', 'in Mount Pleasant, SC.'],
  lead: 'Empty-home cleaning for renters, sellers and new owners, from Old Village cottages to new builds in Carolina Park. Inside every cabinet, the fridge and the oven, with a free re-clean if anything is missed.',
  question: 'Who does move-out cleaning in Mount Pleasant, SC?',
  answer: `Star Cleaning SC, a veteran-owned company based in Summerville, cleans empty homes across Mount Pleasant for renters, sellers and new owners. A move-out or move-in clean covers inside every cabinet and drawer, the fridge, freezer and oven, bathrooms, baseboards, sills and interior windows. The price is flat, set by home size and bed/bath count. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
  price: 'move',
  priceQuestion: 'How much does move-out cleaning cost in Mount Pleasant?',
  priceText: 'A flat price set by the size of the home and the number of bedrooms and bathrooms. Mount Pleasant costs the same as the rest of our service area. The inside of the fridge, oven and cabinets is included. Military families get 10% off, and a garage can be added for $50.',
  spotsTitle: 'What does a Mount Pleasant move-out clean focus on?',
  spots: [
    { spot: 'Closets, grout and window sills', why: 'Near Shem Creek and the marsh, humidity feeds mildew in closed, empty rooms.', what: 'Mildew scrubbed from grout; closets and sills wiped and left dry.' },
    { spot: 'Original floors and fixtures', why: 'Old Village homes have older hardwood and vintage fixtures that harsh products damage.', what: 'pH-neutral products and hand-cleaning.' },
    { spot: 'Cabinets, vents and trim in newer homes', why: 'In Park West, Carolina Park and Dunes West, construction dust stays for months.', what: 'Dust cleared from cabinets, vent covers and trim before your things go in.' },
    { spot: 'Oven, fridge and freezer', why: 'A buyer or landlord opens them at the walk-through.', what: 'Degreased and scrubbed inside.' },
  ],
  whenTitle: 'When should you book a move-out clean in Mount Pleasant?',
  when: [
    'After the movers leave and before the final walk-through, with power and hot water still on.',
    'Before the listing photos or before the closing, if you are selling.',
    'If the home will sit empty, close to the hand-over date: a closed house near the marsh gets musty.',
    'One to two weeks ahead, especially at the end of the month.',
  ],
  faqs: [
    { q: 'Which parts of Mount Pleasant do you cover for move-out cleaning?', a: 'All of it, ZIP 29464 and 29466, including the Old Village, Snee Farm, Belle Hall, Park West, Carolina Park, Dunes West and RiverTowne.' },
    { q: 'Can you clean before we move into a new build in Carolina Park or Park West?', a: 'Yes. If the builder has just finished, ask us about post-construction cleaning. If the home was already cleaned once and only fine dust is left, a move-in clean is usually enough.' },
    { q: 'Can my real estate agent book the clean and let you in?', a: 'Yes. You do not need to be there. An agent, a code or a lockbox works. Tell us who should get the confirmation.' },
    { q: 'Do you guarantee I will get my security deposit back?', a: 'We cannot control a landlord’s decisions about damage or lease terms, but we guarantee our cleaning: if a cleaning issue is pointed out within 24 hours, we come back and fix it free.' },
  ],
  blog: ['move-out-cleaning-checklist-security-deposit-charleston-sc', 'how-to-clean-house-before-selling-checklist-charleston-sc', 'how-to-clean-before-moving-in-checklist-charleston-sc'],
};

export const POST_CONSTRUCTION_SUMMERVILLE: ServiceCityData = {
  path: '/post-construction-cleaning-summerville-sc',
  service: 'post-construction-cleaning',
  city: 'summerville',
  updated: UPDATED,
  metaTitle: 'Post-Construction Cleaning in Summerville, SC | Star Cleaning',
  metaDescription:
    'New-build and renovation cleaning in Summerville, SC: Nexton, Cane Bay and Carnes Crossroads. Drywall dust, stickers and overspray cleared in three phases before move-in.',
  crumb: 'Post-construction cleaning in Summerville',
  eyebrow: 'New builds & renovations · Summerville, SC',
  h1: ['Post-construction cleaning', 'in Summerville, SC.'],
  lead: 'New builds in Nexton, Cane Bay and Carnes Crossroads, and renovations across town: the fine dust, stickers and overspray cleared in three phases, so you can move in the moment the work is done.',
  question: 'Who does post-construction cleaning in Summerville, SC?',
  answer: `Star Cleaning SC, a veteran-owned company with its office in Nexton, cleans new builds and renovations across Summerville, including Nexton, Cane Bay and Carnes Crossroads. We work in three phases: rough clean, prep clean with HEPA vacuuming and inside cabinets, and a final detail with a walk-through. It is priced after we know the size and scope. Call ${BUSINESS_CONFIG.phone} or get a quote online.`,
  price: 'quote',
  priceQuestion: 'How is post-construction cleaning priced in Summerville?',
  priceText: 'By the size of the home or space and the amount of dust and residue, which we confirm before we start. A small remodel can take a few hours; a new home can take a full day or several phases over a few days. You get the price and the timeline before we begin.',
  spotsTitle: 'What does a Summerville new-build clean focus on?',
  spots: [
    { spot: 'Inside new cabinets and drawers', why: 'Drywall dust is finer than flour and settles inside everything.', what: 'Every cabinet and drawer vacuumed and wiped inside.' },
    { spot: 'Vent covers, sills and baseboards', why: 'Building nearby keeps fine dust settling in Nexton, Cane Bay and Carnes Crossroads homes for months.', what: 'Vent covers, sills, baseboards and trim wiped; HEPA vacuuming in every room.' },
    { spot: 'Windows and new appliances', why: 'Builders leave stickers and film behind.', what: 'Stickers removed, glass and tracks cleaned.' },
    { spot: 'New hardwood, tile and stone', why: 'New finishes scratch, dull or etch with the wrong product.', what: 'pH-neutral, finish-safe products only.' },
  ],
  whenTitle: 'When should you book it?',
  when: [
    'After every trade has finished: cleaning while work continues means new dust settles right back.',
    'Before you move into a new build, or before the closing or listing photos.',
    'After a remodel of a kitchen, bath or an older downtown home.',
  ],
  faqs: [
    { q: 'Do you clean new builds in Nexton, Cane Bay and Carnes Crossroads?', a: 'Yes. We clear fine drywall and construction dust from cabinets, floors, vent covers and sills before families move in.' },
    { q: 'Do you work with builders and contractors in Summerville?', a: 'Yes. We do final cleans for general contractors and builders, for closings, model homes and listing photos.' },
    { q: 'Do you remove large construction debris?', a: 'No. We do not haul heavy materials, large debris or hazardous waste. We do the detailed cleaning once the heavy debris is gone.' },
    { q: 'Do you clean inside HVAC ducts?', a: 'We clean vent covers and the areas around them. For the ductwork itself, we recommend a duct-cleaning company.' },
  ],
  blog: ['how-to-clean-house-after-construction-checklist-charleston-sc', 'how-to-clean-hardwood-floors-charleston-sc-heart-pine', 'pollen-season-cleaning-charleston-sc'],
};

// Base name, housing operators and sites checked 2026-12-27 on the .mil pages in `sources`.
export const PCS_JOINT_BASE: ServiceCityData = {
  path: '/pcs-move-out-cleaning-joint-base-charleston-sc',
  service: 'move-in-move-out-cleaning',
  city: 'north-charleston',
  alsoCities: ['goose-creek', 'ladson', 'summerville'],
  updated: '2026-12-27',
  metaTitle: 'PCS Move-Out Cleaning Near Joint Base Charleston | Star Cleaning',
  metaDescription:
    'PCS move-out cleaning near Joint Base Charleston (now Joint Base Lindsey Graham): North Charleston, Goose Creek, Ladson and Summerville. Veteran-owned, 10% off for military families.',
  crumb: 'PCS move-out cleaning near Joint Base Charleston',
  eyebrow: 'PCS moves · Veteran-owned',
  h1: ['PCS move-out cleaning', 'near Joint Base Charleston.'],
  lead: 'Orders come with a date, and the house has to be ready for it. We clean the empty home inside and out of every cabinet, the fridge and the oven, with 10% off for military families.',
  question: 'Who does PCS move-out cleaning near Joint Base Charleston?',
  answer: `Star Cleaning SC, a veteran-owned company based in Summerville, does PCS move-out and move-in cleaning around Joint Base Charleston, renamed Joint Base Lindsey Graham in August 2026. We clean homes in North Charleston, Goose Creek, Ladson and Summerville. The price is flat by home size, and military families get 10% off. Call ${BUSINESS_CONFIG.phone} with your dates.`,
  price: 'move',
  priceQuestion: 'How much does a PCS move-out clean cost?',
  priceText: 'A flat price set by the size of the home and the number of bedrooms and bathrooms, before any discount. Military families get 10% off these prices. The inside of the fridge, oven and cabinets is included; a garage can be added for $50.',
  spotsTitle: 'What gets checked in a PCS move-out?',
  spots: [
    { spot: 'Oven, fridge and freezer', why: 'In an empty kitchen, grease and crumbs are the first thing you see.', what: 'Inside of the oven degreased; fridge and freezer scrubbed inside.' },
    { spot: 'Cabinets, drawers and closets', why: 'Empty shelves show every crumb once the movers are gone.', what: 'Every cabinet and drawer cleaned inside and out.' },
    { spot: 'Showers, tubs and grout', why: 'Soap scum and hard water build up slowly, so you stop seeing them.', what: 'Showers, tubs and grout scrubbed; chrome polished.' },
    { spot: 'Baseboards, sills, fans and vents', why: 'They were behind furniture for the whole tour.', what: 'Hand-wiped baseboards, frames and sills; fans and vents dusted.' },
  ],
  whenTitle: 'When should you book a PCS clean?',
  when: [
    'As soon as you have a date. One to two weeks ahead is ideal, and we do what we can with short-notice orders.',
    'For the day after your household goods are picked up, so the house is empty.',
    'Before the final inspection or walk-through, with power and hot water still on.',
    'If your housing office or landlord does a pre-inspection, send us their list and we clean to it.',
  ],
  faqs: [
    { q: 'Is Joint Base Charleston now called Joint Base Lindsey Graham?', a: 'Yes. The base was renamed Joint Base Lindsey Graham on August 10, 2026. It includes the Air Base in North Charleston and the Naval Weapons Station in Goose Creek, and many people still use the old name.' },
    { q: 'Do you clean homes on base?', a: 'Ask us before you book. Civilians need an authorized sponsor and a pass from the Visitor Control Center to get on base, so we confirm access with you first. Homes off base need nothing special.' },
    { q: 'Who runs family housing on the base?', a: 'Family housing is privatized. According to Air Force Housing, Hunt manages it on the Air Base and Balfour Beatty on the Naval Weapons Station. Each office sets its own move-out rules, so ask for its checklist early.' },
    { q: 'Do you guarantee the house will pass inspection?', a: 'No cleaning company can: the decision belongs to the housing office or landlord. We guarantee our cleaning. If a cleaning issue is pointed out within 24 hours, we come back and fix it free.' },
    { q: 'Can you clean if we have already left the area?', a: 'Yes. You do not need to be there. Leave us a code or a lockbox, keep the power and water on, and the team locks up when it is done.' },
  ],
  blog: ['move-out-cleaning-cost-summerville-sc', 'move-out-cleaning-checklist-security-deposit-charleston-sc', 'how-to-clean-before-moving-in-checklist-charleston-sc'],
  place: {
    name: 'Joint Base Charleston',
    where: 'near Joint Base Charleston',
    entity: {
      '@type': 'Place',
      name: 'Joint Base Charleston',
      alternateName: 'Joint Base Lindsey Graham',
      sameAs: ['https://en.wikipedia.org/wiki/Joint_Base_Charleston', 'https://www.wikidata.org/wiki/Q2902833'],
    },
  },
  sources: [
    { label: 'Air Force: base renamed, August 2026', href: 'https://www.af.mil/News/Article-Display/Article/4569701/hegseth-renames-joint-base-charleston-to-honor-late-sen-lindsey-graham/' },
    { label: 'Air Force Housing: Joint Base Charleston', href: 'https://www.housing.af.mil/Home/Installations/Joint-Base-Charleston/' },
    { label: 'Joint Base Lindsey Graham: official site', href: 'https://www.jbcharleston.jb.mil/' },
  ],
};

// City rules read 2026-12-27 on the City of Folly Beach pages in `sources`.
export const AIRBNB_FOLLY_BEACH: ServiceCityData = {
  path: '/airbnb-cleaning-folly-beach-sc',
  service: 'vacation-rental-airbnb-cleaning',
  city: 'james-island',
  updated: '2026-12-27',
  metaTitle: 'Airbnb Cleaning in Folly Beach, SC | Star Cleaning',
  metaDescription:
    'Airbnb and vacation rental turnovers in Folly Beach, SC: linens washed, sand out of floors and showers, restocking, trash carts and damage photos between checkout and check-in.',
  crumb: 'Airbnb cleaning in Folly Beach',
  eyebrow: 'Vacation rentals · Folly Beach, SC',
  h1: ['Airbnb cleaning', 'in Folly Beach, SC.'],
  lead: 'Checkout to check-in on a beach island: sand out, linens washed, beds made, supplies restocked and photos of anything a guest broke.',
  question: 'Who does Airbnb turnover cleaning in Folly Beach, SC?',
  answer: `Star Cleaning SC, a veteran-owned company with W-2, background-checked cleaners, turns over Airbnb and vacation rentals in Folly Beach and on James Island. Each turnover covers linens, beds, kitchen, bathrooms, sand on the floors, restocking your supplies, trash and photos of any damage. Same-day turnovers fit an 11 AM checkout and a 4 PM check-in. Call ${BUSINESS_CONFIG.phone} for a price.`,
  price: 'quote',
  priceQuestion: 'How is a Folly Beach turnover priced?',
  priceText: 'Per turnover, agreed before the first one. It depends on bedrooms, bathrooms and beds, whether the linens are washed at the property, and how tight the time between guests is. You supply the linens and consumables; we wash and restock them.',
  spotsTitle: 'What does a beach rental need between guests?',
  spots: [
    { spot: 'Floors, entry and door tracks', why: 'Every guest brings sand back from the beach.', what: 'Vacuumed, then mopped: no hair, no sand.' },
    { spot: 'Showers and glass', why: 'Sand is rinsed off here, and salt air leaves a film.', what: 'Showers and glass scrubbed and wiped dry.' },
    { spot: 'Beds, sheets and towels', why: 'It is the first thing a guest checks.', what: 'Stripped, washed at the property and remade.' },
    { spot: 'Trash and roll carts', why: 'The city collects garbage on Mondays and Thursdays, and carts have hours.', what: 'Bins emptied into the outside carts at every turnover.' },
  ],
  whenTitle: 'What should a Folly Beach host plan for?',
  when: [
    'Trash: the city collects household garbage on Monday and Thursday, before 8 AM. Carts go out from 2 PM the day before and come back in by 8 PM on collection day.',
    'License: every short-term rental needs a city license, renewed by April 30 each year.',
    'Laundry: two or three sets of sheets per bed keep a same-day turnover on time.',
    'Deep clean: book one before the summer season, when there is a gap in the calendar.',
  ],
  faqs: [
    { q: 'Do you do same-day turnovers in Folly Beach?', a: 'Yes. Our teams are used to the window between an 11:00 AM checkout and a 4:00 PM check-in. Send us your calendar and tell us when a same-day turnover is coming.' },
    { q: 'What day is trash pickup in Folly Beach?', a: 'The city lists household garbage on Monday and Thursday, placed before 8:00 AM. Roll carts can go out from 2:00 PM the day before and must be back by 8:00 PM on collection day.' },
    { q: 'Do you wash the linens?', a: 'Yes, at the property with its washer and dryer. If there is no laundry or the turnover is very tight, we can discuss another arrangement.' },
    { q: 'What happens if a guest breaks something?', a: 'Every turnover includes a visual check. If something is broken, stained or missing, we send you photos right away so you can file a claim.' },
    { q: 'Do you also clean rentals on James Island?', a: 'Yes, on James Island, in downtown Charleston and in Mount Pleasant too.' },
  ],
  blog: ['charleston-airbnb-cleaning-guide', 'how-to-get-rid-of-musty-smell-house-charleston-sc', 'how-to-remove-hard-water-stains-shower-glass-grout-charleston-sc'],
  place: {
    name: 'Folly Beach',
    where: 'in Folly Beach',
    entity: {
      '@type': 'City',
      name: 'Folly Beach, South Carolina',
      sameAs: ['https://en.wikipedia.org/wiki/Folly_Beach,_South_Carolina', 'https://www.wikidata.org/wiki/Q1983620'],
    },
  },
  sources: [
    { label: 'City of Folly Beach: trash and recycling', href: 'https://www.cityoffollybeach.com/residents/trash_recycling/index.php' },
    { label: 'City of Folly Beach: short-term rentals', href: 'https://www.cityoffollybeach.com/departments/short-term_rentals.php' },
  ],
};

export const SERVICE_CITY_PAGES: ServiceCityData[] = [MOVE_OUT_SUMMERVILLE, MOVE_OUT_MOUNT_PLEASANT, POST_CONSTRUCTION_SUMMERVILLE, PCS_JOINT_BASE, AIRBNB_FOLLY_BEACH];

/** Pages a city page should link to. */
export const serviceCityPagesFor = (city: string) =>
  SERVICE_CITY_PAGES.filter((p) => p.city === city || p.alsoCities?.includes(city));

/** Pages about a place of their own (a base, a beach town) for a service page to link to. */
export const servicePlacePages = (service: string) => SERVICE_CITY_PAGES.filter((p) => p.service === service && p.place);

/** The service + city page for a service in a town, if there is one. */
export const serviceCityPath = (service: string, city: string) =>
  SERVICE_CITY_PAGES.find((p) => p.service === service && p.city === city && !p.place)?.path;
