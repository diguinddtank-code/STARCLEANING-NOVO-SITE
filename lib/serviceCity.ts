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

export const SERVICE_CITY_PAGES: ServiceCityData[] = [MOVE_OUT_SUMMERVILLE, POST_CONSTRUCTION_SUMMERVILLE];

/** The service + city page for a service in a town, if there is one. */
export const serviceCityPath = (service: string, city: string) =>
  SERVICE_CITY_PAGES.find((p) => p.service === service && p.city === city)?.path;
