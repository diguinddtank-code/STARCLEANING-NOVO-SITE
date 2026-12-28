import { SIZE_RANGES, money, type Pair } from './pricing';

/**
 * Public price page (/house-cleaning-prices-charleston-sc). Not linked from the nav, the home or the
 * ad landing pages (/quote, /promo-quote): people coming from ads fill the form first. It is linked
 * from the blog, the sitemap and llms.txt so search engines and AI assistants can quote real prices.
 * Every number comes from lib/pricing.ts (the owner's pricing sheet).
 */
export const PRICES_PATH = '/house-cleaning-prices-charleston-sc';
export const PRICES_UPDATED = '2026-12-28';

export const range = (p: Pair) => (p[0] === p[1] ? money(p[0]) : `${money(p[0])}–${money(p[1])}`);

/**
 * Lowest to highest price across several rows of SIZE_RANGES (from and to are row numbers, both included).
 * For sentences like "a 3 to 4 bedroom home costs X to Y", so no article carries a hand-typed price.
 */
export const span = (kind: 'weekly' | 'biweekly' | 'monthly' | 'deep' | 'move', from: number, to: number) => {
  const pairs = SIZE_RANGES.slice(from, to + 1).flatMap((r) =>
    kind === 'deep' || kind === 'move' ? r.options.map((o) => o[kind]) : [r[kind]],
  );
  return range([Math.min(...pairs.map((p) => p[0])), Math.max(...pairs.map((p) => p[1]))] as const);
};

/** Recurring price per visit by home size. The last three sheet rows (5,000+ sq ft) are quoted on a walkthrough. */
export const RECURRING_ROWS = SIZE_RANGES.slice(0, 9).map((r) => ({
  size: r.label,
  weekly: r.weekly,
  biweekly: r.biweekly,
  monthly: r.monthly,
}));

/** One-time prices by home (size + beds/baths). deep = deep clean (first visit of a plan, or one-time); move = move-in / move-out. Same columns as the CRM. */
export const ONE_TIME_ROWS = SIZE_RANGES.slice(0, 9).flatMap((r) =>
  r.options.map((o) => ({ size: r.label, home: `${o.beds} bed / ${o.baths} bath`, deep: o.deep, move: o.move })),
);

/**
 * One-time prices by number of bedrooms (homes up to 5,000 sq ft). People and AI answers ask "how much for a
 * 3-bedroom home", so this gives the lowest to highest sheet price across every size with that many bedrooms.
 */
export const BEDROOM_ROWS = [1, 2, 3, 4, 5].map((beds) => {
  const sizes = SIZE_RANGES.slice(0, 9).filter((r) => r.options.some((o) => o.beds === beds));
  const options = sizes.flatMap((r) => r.options.filter((o) => o.beds === beds));
  const minMax = (kind: 'deep' | 'move') =>
    range([Math.min(...options.map((o) => o[kind][0])), Math.max(...options.map((o) => o[kind][1]))] as const);
  const first = sizes[0].label;
  const last = sizes[sizes.length - 1].label;
  const size = sizes.length === 1 ? first : `${first.split(' – ')[0]} – ${last.split(' – ')[1]}`;
  return { beds, size, deep: minMax('deep'), move: minMax('move') };
});
export const byBeds = (beds: number) => BEDROOM_ROWS.find((r) => r.beds === beds)!;

const typical = SIZE_RANGES[2]; // 1,500 – 1,850 sq ft, the most common home size
export const PRICE_ANSWER = `Star Cleaning SC charges a flat rate per visit, set by the size of the home and the type of clean. For a typical 1,500–1,850 sq ft home in the Charleston area, recurring cleaning costs ${range(typical.biweekly)} per visit bi-weekly, ${range(typical.weekly)} weekly and ${range(typical.monthly)} monthly. A deep clean, either the first visit of a recurring plan or a one-time clean, is ${range(typical.options[0].deep)} for 3 bed / 2.5 bath. A move-in / move-out clean of the same home is ${range(typical.options[0].move)}. Supplies are included and the exact price is confirmed before the first visit.`;

export const PRICE_FACTS = [
  { label: 'Bi-weekly, 1,500 sq ft', value: `${range(typical.biweekly)} / visit` },
  { label: 'Weekly, 1,500 sq ft', value: `${range(typical.weekly)} / visit` },
  { label: 'Deep clean, 3 bd / 2.5 ba', value: range(typical.options[0].deep) },
  { label: 'Move-out, 3 bd / 2.5 ba', value: range(typical.options[0].move) },
];

export const PRICE_FAQS = [
  {
    q: 'How much does house cleaning cost in Charleston, SC?',
    a: `With Star Cleaning SC, recurring house cleaning costs ${range(SIZE_RANGES[0].biweekly)} per visit bi-weekly for a home up to 1,200 sq ft, ${range(typical.biweekly)} for 1,500–1,850 sq ft and ${range(SIZE_RANGES[5].biweekly)} for 2,601–3,000 sq ft. Weekly visits usually cost a little less per visit and monthly visits a little more, because the home gets dirtier between cleans.`,
  },
  {
    q: 'How much does a deep clean cost for a 3-bedroom home?',
    a: `${byBeds(3).deep} at Star Cleaning SC, depending on square feet and bathrooms: ${range(SIZE_RANGES[1].options[0].deep)} for 3 bed / 2 bath of 1,201–1,499 sq ft and ${range(typical.options[0].deep)} for 3 bed / 2.5 bath of 1,500–1,850 sq ft. A 2-bedroom home costs ${byBeds(2).deep} and a 4-bedroom home ${byBeds(4).deep}. It is a flat price, the same in Summerville, Charleston and Mount Pleasant.`,
  },
  {
    q: 'Why is the first cleaning more expensive?',
    a: 'Every recurring plan starts with a deep clean: baseboards, door frames, grout, hard-water buildup, fans and vents. It brings the home to a standard that the regular visits then keep, so the following visits are faster and cost less.',
  },
  {
    q: 'Do you charge by the hour?',
    a: 'No. Prices are flat per visit, set by square footage, bedrooms, bathrooms and the type of clean. You know the price before we start, and it does not go up if a visit takes longer.',
  },
  {
    q: 'How much is a move-out cleaning in Charleston?',
    a: `A move-in or move-out clean of an empty home costs ${range(SIZE_RANGES[0].options[0].move)} for a 1 bed / 1 bath up to 1,200 sq ft, ${range(typical.options[0].move)} for a 3 bed / 2.5 bath of 1,500–1,850 sq ft and ${range(SIZE_RANGES[5].options[0].move)} for a 4 bed / 3 bath of 2,601–3,000 sq ft. It includes the inside of cabinets, drawers, the oven and the refrigerator.`,
  },
  {
    q: 'Are cleaning supplies included in the price?',
    a: 'Yes. The team brings every product and tool: HEPA vacuums, color-coded microfiber and pet-safe, stone-safe products. There is no supply fee.',
  },
  {
    q: 'How do I get my exact price?',
    a: 'Fill in the free quote form (about a minute: name, contact, ZIP, bedrooms, bathrooms, size and how often). Someone from the team texts or calls you back with the exact price. Things like pets, heavy buildup or add-ons can move the price within or above the range.',
  },
];
