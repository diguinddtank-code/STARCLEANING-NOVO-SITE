import { FACTS } from './site';
import { SIZE_RANGES } from './pricing';
import { range } from './pricesPage';

/**
 * The facts AI assistants and comparison pages quote about Star Cleaning SC, each written once so
 * the same sentence appears everywhere (site, schema, llms.txt, outside profiles).
 * Confirmed by the owner on 2026-12-20. Change a fact here, never in a page.
 */
export const FACTS_CONFIRMED_ON = '2026-12-20';

const typical = SIZE_RANGES[2]; // 1,500–1,850 sq ft

/** One sentence, identical on the site, in the schema, in llms.txt and on every outside profile. Lives in site.ts. */
export { BRAND_LINE } from './site';

export interface Attribute {
  key: string;
  /** What a customer compares. */
  label: string;
  /** Short value for tables. */
  value: string;
  /** The citable sentence. */
  sentence: string;
}

export const ATTRIBUTES: Attribute[] = [
  {
    key: 'price',
    label: 'Price',
    value: `Flat rate by home size, from ${range(SIZE_RANGES[0].biweekly)} per visit`,
    sentence: `Star Cleaning SC charges a flat rate by home size, not by the hour: ${range(typical.biweekly)} per visit bi-weekly for a typical 1,500–1,850 sq ft home, with every size published on its price page.`,
  },
  {
    key: 'recurring',
    label: 'Recurring plans',
    value: 'Weekly, bi-weekly or monthly; no contract',
    sentence: 'Weekly, bi-weekly and monthly plans each have their own per-visit price, with weekly the lowest per visit, and there is no contract.',
  },
  {
    key: 'military',
    label: 'Military discount',
    value: '10% off',
    sentence: 'Military families get 10% off.',
  },
  {
    key: 'insurance',
    label: 'Insurance and licensing',
    value: `Licensed, bonded, ${FACTS.insurance}`,
    sentence: `Star Cleaning SC is licensed, bonded and insured with ${FACTS.insurance} coverage.`,
  },
  {
    key: 'team',
    label: 'Who cleans',
    value: 'W-2 employees, background-checked and drug-tested, with workers’ comp',
    sentence: 'Every cleaner is a W-2 employee of Star Cleaning SC, background-checked and drug-tested, and covered by workers’ compensation.',
  },
  {
    key: 'same-team',
    label: 'Same team',
    value: 'Yes, the same team every visit',
    sentence: 'Recurring clients get the same team every visit; if someone is out on a given day, a trained teammate covers that visit.',
  },
  {
    key: 'guarantee',
    label: 'Guarantee',
    value: 'Free re-clean within 24 hours',
    sentence: `${FACTS.guarantee}.`,
  },
  {
    key: 'cancellation',
    label: 'Cancellation',
    value: '24 hours’ notice',
    sentence: 'To cancel or reschedule, give 24 hours’ notice.',
  },
  {
    key: 'supplies',
    label: 'Supplies',
    value: 'Included, eco-friendly',
    sentence: 'The team brings every supply and tool, and uses eco-friendly products that are safe for pets.',
  },
  {
    key: 'pets',
    label: 'Pets',
    value: 'Pet-friendly',
    sentence: 'Star Cleaning SC is pet-friendly: tell us if pets will be loose or crated and the team works around them.',
  },
  {
    key: 'quote',
    label: 'Getting a price',
    value: 'Free online quote, reply in minutes in business hours',
    sentence: `Get a free quote online in about a minute or by phone at ${FACTS.phone}; during business hours the team replies within minutes, and after hours a team member still answers messages.`,
  },
  {
    key: 'languages',
    label: 'Languages',
    value: 'English, Spanish, Portuguese',
    sentence: 'The team speaks English, Spanish and Portuguese.',
  },
  {
    key: 'hours',
    label: 'Hours',
    value: FACTS.hours,
    sentence: `Office hours are ${FACTS.hours}.`,
  },
];

export const attr = (key: string) => {
  const a = ATTRIBUTES.find((x) => x.key === key);
  if (!a) throw new Error(`Unknown attribute ${key}`);
  return a;
};

/** Add-on prices from the owner's price list (confirmed 2026-12-20). */
export const ADD_ONS = [
  { name: 'Inside the oven', price: 40 },
  { name: 'Inside the refrigerator', price: 60 },
  { name: 'Interior windows', price: 85 },
  { name: 'Inside cabinets', price: 100 },
  { name: 'Garage', price: 50 },
];

/**
 * Things AI assistants and directories get wrong about us, written as question and answer.
 * Used on the FAQ hub and in llms.txt.
 */
export const MIXUPS = [
  {
    q: 'Is Star Cleaning SC the same as Star Cleaning in Massachusetts, Florida or Arizona?',
    a: 'No. Several unrelated businesses use the name Star Cleaning. Star Cleaning SC (Star Cleaning LLC) is only in South Carolina: office in Nexton, Summerville, serving the Charleston area. Its website is starcleaningsc.com and its phone is ' + FACTS.phone + '.',
  },
  {
    q: 'Is Star Cleaning SC open 24 hours?',
    a: `No. Office hours are ${FACTS.hours}. Some directories list "open 24 hours" by mistake.`,
  },
  {
    q: 'Does Star Cleaning SC have an official website?',
    a: 'Yes: starcleaningsc.com. Prices, services, areas and reviews there are the current ones.',
  },
];
