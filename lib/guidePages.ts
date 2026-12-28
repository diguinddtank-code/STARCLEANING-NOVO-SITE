import { FACTS } from './site';
import { SIZE_RANGES } from './pricing';
import { byBeds, range } from './pricesPage';

/**
 * Decision pages for "best house cleaning in <city>" and "local company or franchise" searches.
 * Rules for these pages:
 * - We say we are one of the companies and we never rank ourselves (no "#1", no "top 10" list).
 * - Every claim about Star Cleaning SC is already on the site or on the Google profile.
 * - Facts about other companies come from their own public pages, with the link and the date read.
 * - Each city page has its own local content. No new city just by swapping the name.
 */
export const GUIDES_UPDATED = '2026-12-16';

const typical = SIZE_RANGES[2]; // 1,500 - 1,850 sq ft
const TYPICAL_PRICE = `${range(typical.biweekly)} per visit bi-weekly for a 1,500–1,850 sq ft home`;
const DEEP_PRICE = range(typical.options[0].deep);

export interface GuidePageData {
  path: string;
  /** Date this page was last checked, if newer than GUIDES_UPDATED. YYYY-MM-DD. */
  updated?: string;
  city: string;
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: [string, string];
  lead: string;
  image: { src: string; alt: string };
  watermark: string;
  question: string;
  answer: string;
  facts: { label: string; value: string }[];
  table: { eyebrow: string; title: [string, string]; intro: string; caption: string; columns: string[]; rows: string[][]; highlight: number; note: string };
  local: { eyebrow: string; title: [string, string]; items: { title: string; text: string }[] };
  fit: { yes: string[]; no: string[] };
  sources?: { label: string; href: string }[];
  reviewAuthors: string[];
  faqs: { q: string; a: string }[];
  links: { heading: string; links: { label: string; href: string }[] }[];
  blog: string[];
}

const ratingFact = { label: 'Google rating', value: `${FACTS.rating} from ${FACTS.reviewCount} reviews` };

export const BEST_CHARLESTON: GuidePageData = {
  path: '/best-house-cleaning-charleston-sc',
  city: 'Charleston',
  crumb: 'Best house cleaning in Charleston',
  metaTitle: 'Best House Cleaning in Charleston, SC: How to Compare (2026)',
  metaDescription: `Find the best house cleaning company in Charleston, SC: eight things to compare, and how Star Cleaning SC (${FACTS.rating} stars on Google) answers each.`,
  eyebrow: 'Charleston guide · December 2026',
  h1: ['Best house cleaning in Charleston, SC:', 'how to compare.'],
  lead: 'Directories show long lists, and every company says it is the best. Here are the eight things that tell them apart, with our own answer to each one.',
  image: { src: '/images/clean-living-room.jpg', alt: 'Bright, tidy living room after a professional house cleaning' },
  watermark: 'Charleston',
  question: 'What is the best house cleaning company in Charleston, SC?',
  answer: `There is no official ranking, so compare recent Google reviews, insurance, background checks, how the price is set and what happens if something is missed. Star Cleaning SC is a strong choice if you want a local, veteran-owned company: ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews, ${FACTS.years} years in the Lowcountry, ${FACTS.insurance} insurance, flat-rate prices and a free re-clean within 24 hours.`,
  facts: [ratingFact, { label: 'Experience', value: `${FACTS.years} years` }, { label: 'Insurance', value: FACTS.insurance }, { label: 'Guarantee', value: 'Free re-clean in 24h' }],
  table: {
    eyebrow: 'Side by side',
    title: ['Eight things', 'worth comparing.'],
    intro: 'Ask two or three companies the same questions. The last column is our answer, so you can start with us.',
    caption: 'Eight things to compare when hiring a house cleaning company in Charleston, SC, with the answers of Star Cleaning SC',
    columns: ['What to compare', 'What a good answer sounds like', 'Star Cleaning SC'],
    highlight: 2,
    rows: [
      ['Google reviews', 'A high rating with dozens of reviews, some from the last two months, and replies from the owner.', `${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews, with replies from us.`],
      ['Insurance', 'A dollar amount, and a certificate they can send you.', `${FACTS.insurance}, licensed and bonded.`],
      ['Who comes to your home', 'Every cleaner is background-checked before the first job.', 'Every team member is background-checked.'],
      ['Same people each visit', 'Recurring clients keep a regular team, with notes for anyone who steps in.', 'The same team every visit. If someone is out, a trained teammate covers, with the notes about your home saved.'],
      ['How the price is set', 'One price agreed before the visit. With hourly rates, ask for a cap.', `Flat rate by home size. Example: ${TYPICAL_PRICE}.`],
      ['Checklist', 'A written, room-by-room list that also says what is not included.', 'A checklist for every room and type of clean, published on our service pages.'],
      ['If something is missed', 'They come back for free within a set time.', 'Tell us within 24 hours and we re-clean it for free.'],
      ['Who answers the phone', 'Someone local who can solve a problem.', `Our own team, with an office in ${FACTS.officeLabel}. ${FACTS.hours}.`],
    ],
    note: 'We wrote this guide and we are one of the companies you can hire, so check what we say.',
  },
  local: {
    eyebrow: 'Only in Charleston',
    title: ['What a cleaner should know', 'about a Charleston home.'],
    items: [
      { title: 'Historic surfaces', text: 'Heart-pine floors, original plaster and antique brass do not forgive harsh products. Ask what they use on each one. We use pH-neutral, non-abrasive products and wipe trim by hand.' },
      { title: 'Salt air and humidity', text: 'Mildew shows up first in grout, exhaust vents and window sills. Ask if those are on the checklist or cost extra. They are on ours.' },
      { title: 'Getting to your door', text: 'Street permits, narrow alleys, gates and lockboxes take time. A company used to the peninsula asks about them before the first visit.' },
      { title: 'Life in West Ashley', text: 'Family homes in Avondale or Carolina Bay often need a steady bi-weekly plan more than special products. The right plan matters more than a long list of services.' },
    ],
  },
  fit: {
    yes: [
      'You want a local company run by its owner, Mariana.',
      'You want a fixed price before the visit and a weekly, bi-weekly or monthly plan.',
      'Your home has delicate surfaces, kids or pets.',
      'You need one deep clean, a move-out clean or an Airbnb turnover.',
    ],
    no: [
      'You need cleaning on Sundays: we are closed.',
      'You need carpet steam cleaning, exterior windows or work on a tall ladder.',
      'You want someone in the house every day for laundry, cooking or childcare. That is a housekeeper.',
    ],
  },
  reviewAuthors: ['Caroline Combs', 'Amanda Weatherford', 'James Mitchell Jr', 'Tom Craven'],
  faqs: [
    { q: 'Who is the best house cleaner in Charleston, SC?', a: `It depends on your home and what you value. Look for recent reviews, proof of insurance, background checks and a re-clean guarantee. Star Cleaning SC has all four: ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews, ${FACTS.insurance} insurance, background-checked cleaners and a free re-clean within 24 hours.` },
    { q: 'What is a fair price for house cleaning in Charleston?', a: `It depends on size, frequency and condition. At Star Cleaning SC, recurring cleaning costs ${TYPICAL_PRICE}, and a deep clean of a 3 bed / 2.5 bath home that size costs ${DEEP_PRICE}. Supplies are included.` },
    { q: 'Is there a veteran-owned cleaning company in Charleston, SC?', a: `Yes. Star Cleaning SC is veteran-owned and also identifies as women-owned on its Google profile. Its office is in ${FACTS.officeLabel}, and it cleans across the Charleston metro.` },
    { q: 'How many quotes should I get?', a: 'Two or three are enough. Give each company the same details (square feet, bedrooms, bathrooms, pets and how often) and compare what is included, not only the price.' },
    { q: 'Are online lists of the best cleaners reliable?', a: 'Use them to find names, then check each company yourself. Some directories earn money from the companies they show. Read the newest Google reviews and the lowest ones, and see how the company replied.' },
  ],
  links: [
    { heading: 'Nearby service areas', links: [{ label: 'House cleaning in Charleston', href: '/locations/charleston' }, { label: 'Best house cleaning in Summerville', href: '/best-house-cleaning-summerville-sc' }, { label: 'Best house cleaning in Mount Pleasant', href: '/best-house-cleaning-mount-pleasant-sc' }] },
    { heading: 'Compare more', links: [{ label: 'Local company or franchise?', href: '/local-vs-franchise-house-cleaning-charleston-sc' }, { label: 'Prices by home size', href: '/house-cleaning-prices-charleston-sc' }, { label: 'Our Google reviews', href: '/reviews' }] },
  ],
  blog: ['how-to-choose-house-cleaning-company-charleston-sc', 'independent-cleaner-vs-cleaning-company-charleston-sc', 'what-does-house-cleaning-include-charleston-sc'],
};

export const BEST_SUMMERVILLE: GuidePageData = {
  path: '/best-house-cleaning-summerville-sc',
  updated: '2026-12-28',
  city: 'Summerville',
  crumb: 'Best house cleaning in Summerville',
  metaTitle: 'Best House Cleaning in Summerville, SC: Local Guide (2026)',
  metaDescription: `The best house cleaners in Summerville, SC: what to ask in Nexton, Cane Bay and downtown, from a local team with ${FACTS.rating} stars on Google.`,
  eyebrow: 'Summerville guide · Our home base',
  h1: ['Best house cleaning in Summerville, SC:', 'a local guide.'],
  lead: 'Our office is in Nexton, so this is home. Here is what makes a cleaner right for a Summerville house, neighborhood by neighborhood.',
  image: { src: '/images/more-than-clean-story-time.webp', alt: 'A parent reading a story to a child in a tidy living room' },
  watermark: 'Summerville',
  question: 'Who are the best house cleaners in Summerville, SC?',
  answer: `Look for a company that is really based nearby, has recent Google reviews and plans for pollen and new-build dust. Star Cleaning SC has its office in Nexton, Summerville, and cleans in Cane Bay, Carnes Crossroads, The Ponds and downtown. It is veteran-owned, rated ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews, sends the same team every visit, publishes its flat prices, and re-cleans for free within 24 hours if anything is missed.`,
  facts: [{ label: 'Office', value: 'Nexton, Summerville' }, ratingFact, { label: 'Deep clean, 3 bedrooms', value: byBeds(3).deep }, { label: 'Open', value: 'Mon–Fri 9–5 · Sat 9–3' }],
  table: {
    eyebrow: 'By neighborhood',
    title: ['Your part of town', 'changes the job.'],
    intro: 'An old bungalow downtown and a house finished last spring do not need the same clean. This is what to ask in each area.',
    caption: 'What to ask a house cleaning company in each Summerville neighborhood, and what Star Cleaning SC does there',
    columns: ['Where you live', 'What to ask any cleaner', 'What we do there'],
    highlight: 2,
    rows: [
      ['Nexton', 'How do you deal with the construction dust that comes back after move-in?', 'We clear fine dust from cabinets, floors and vents. Our own office is here.'],
      ['Cane Bay Plantation', 'Can I keep the same day and not be home?', 'Yes. Recurring plans with the same team every visit, with your door code or lockbox.'],
      ['Carnes Crossroads', 'Is the first visit a deep clean, and what does it cost?', `Yes, every plan starts with one. Example: ${DEEP_PRICE} for a 3 bed / 2.5 bath of 1,500–1,850 sq ft.`],
      ['The Ponds', 'Are your products safe for kids and dogs?', 'We use eco-friendly, pet-safe products in every home, and we bring all the supplies.'],
      ['Historic downtown', 'What do you use on old wood floors and original trim?', 'pH-neutral products and hand wiping, never harsh scrubbing.'],
    ],
    note: 'We wrote this guide and we are one of the companies you can hire. Compare us with one or two others before you decide.',
  },
  local: {
    eyebrow: 'Flowertown, all year',
    title: ['A year', 'in a Summerville house.'],
    items: [
      { title: 'Spring: pollen', text: 'Pine and azalea pollen gets past window seals and settles on sills, blinds and vents. Keep up the dusting during the peak and book a deep clean right after it.' },
      { title: 'Summer: humidity', text: 'Grout and shower corners turn first. Short, steady visits work better than one big clean in August.' },
      { title: 'Fall: guests', text: 'The weeks before Thanksgiving are busy for every cleaner in town. Reserve your deep clean early.' },
      { title: 'Any month: a new home', text: 'A new build can look clean on closing day and still hide dust in cabinets, trim and vent covers. Clean before the furniture comes in.' },
    ],
  },
  fit: {
    yes: [
      'You want a company that is really based in Summerville.',
      'You live in a new build and the dust keeps coming back.',
      'You want the same team on a weekly, bi-weekly or monthly plan.',
      'You want to see a flat price before you commit.',
    ],
    no: [
      'You need a Sunday visit: we are closed.',
      'You need mold remediation or carpet steam cleaning. Call a specialist.',
      'You only want an hour of help a week. An independent cleaner may suit you better.',
    ],
  },
  reviewAuthors: ['Caroline Combs', 'James Mitchell Jr', 'Monica Schreiber', 'Mariah Eddins'],
  faqs: [
    { q: 'Which house cleaning company is based in Summerville, SC?', a: `Star Cleaning SC is based in Summerville, with its office in Nexton (29486). It is an independent, veteran-owned company, not a franchise or a call center. Phone and text: ${FACTS.phone}.` },
    { q: 'How much does a house cleaner cost in Summerville?', a: `At Star Cleaning SC the price is a flat rate by home size: ${TYPICAL_PRICE}. Weekly visits usually cost a little less per visit and monthly visits a little more. You get the exact price before the first visit.` },
    { q: 'How much does a deep clean cost in Summerville?', a: `Star Cleaning SC publishes its deep cleaning prices: ${byBeds(2).deep} for a 2-bedroom home, ${byBeds(3).deep} for 3 bedrooms and ${byBeds(4).deep} for 4 bedrooms, depending on square feet and bathrooms. The price is flat, not by the hour.` },
    { q: 'Which cleaning company in Summerville sends the same cleaners every time?', a: 'Star Cleaning SC sends recurring clients the same team every visit. If someone is out that day, a trained teammate covers the visit. Ask any company you compare what happens when your regular cleaner is away.' },
    { q: 'Can I get my house cleaned on a Saturday in Summerville?', a: 'Yes. Star Cleaning SC is open Saturdays from 9 to 3, and Monday to Friday from 9 to 5. We are closed on Sundays. There is no contract.' },
    { q: 'Who cleans new construction homes in Nexton and Cane Bay?', a: 'Star Cleaning SC does, before you move in or after a renovation. The clean covers the fine dust inside cabinets and on trim, floors and vent covers.' },
    { q: 'When should I book a deep clean for pollen season in Summerville?', a: 'Right after the spring peak, so the pollen does not come straight back. If someone at home has allergies, keep regular dusting visits during the peak too.' },
    { q: 'Can I trust a cleaner with my door code?', a: 'Ask how the code is kept and who can see it. At Star Cleaning SC every team member is background-checked, and the company is insured and bonded.' },
  ],
  links: [
    { heading: 'Nearby service areas', links: [{ label: 'House cleaning in Summerville', href: '/locations/summerville' }, { label: 'Deep cleaning in Summerville', href: '/deep-cleaning-summerville-sc' }, { label: 'House cleaning in Ladson', href: '/locations/ladson' }] },
    { heading: 'Compare more', links: [{ label: 'Best house cleaning in Charleston', href: '/best-house-cleaning-charleston-sc' }, { label: 'Local company or franchise?', href: '/local-vs-franchise-house-cleaning-charleston-sc' }, { label: 'Prices by home size', href: '/house-cleaning-prices-charleston-sc' }] },
  ],
  blog: ['pollen-season-cleaning-charleston-sc', 'move-out-cleaning-cost-summerville-sc', 'first-recurring-clean-charleston-summerville-sc'],
};

export const BEST_MOUNT_PLEASANT: GuidePageData = {
  path: '/best-house-cleaning-mount-pleasant-sc',
  city: 'Mount Pleasant',
  crumb: 'Best house cleaning in Mount Pleasant',
  metaTitle: 'Best House Cleaning in Mount Pleasant, SC: What to Ask (2026)',
  metaDescription: `Pick the best house cleaners in Mount Pleasant, SC: what to ask for your type of home, real prices, and a team rated ${FACTS.rating} stars on Google.`,
  eyebrow: 'Mount Pleasant guide · 2026',
  h1: ['Best house cleaning in Mount Pleasant, SC:', 'what to ask.'],
  lead: 'An Old Village cottage and a Carolina Park new build do not need the same clean. Start with your type of home.',
  image: { src: '/images/clean-bedroom-after.jpg', alt: 'Freshly cleaned bedroom with a neatly made bed' },
  watermark: 'Mt. Pleasant',
  question: 'Who are the best house cleaners in Mount Pleasant, SC?',
  answer: `The best one for you knows your type of home and has proof of insurance, recent Google reviews and a clear price. Star Cleaning SC cleans in the Old Village, Snee Farm, Belle Hall, Park West, Carolina Park, Dunes West and RiverTowne. It is veteran-owned, carries $2 million in liability insurance, is rated ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews, and charges a flat rate by home size.`,
  facts: [ratingFact, { label: 'ZIP codes', value: '29464, 29466' }, { label: 'Pricing', value: 'Flat, by home size' }, { label: 'Insurance', value: FACTS.insurance }],
  table: {
    eyebrow: 'By type of home',
    title: ['Match the cleaner', 'to the house.'],
    intro: 'Find your kind of home, ask every company on your list the same question, and compare what you hear.',
    caption: 'What to ask a house cleaning company in Mount Pleasant by type of home, and the answer of Star Cleaning SC',
    columns: ['Your home', 'The question that matters', 'Our answer'],
    highlight: 2,
    rows: [
      ['Old Village cottage', 'What touches my original floors and fixtures?', 'pH-neutral products and hand cleaning. No harsh chemicals on old finishes.'],
      ['Near Shem Creek or the marsh', 'Do you watch for mildew on a regular visit?', 'Yes. Grout, closets and window sills get extra attention in homes near the water.'],
      ['New build in Park West or Carolina Park', 'Do you clean inside cabinets, vents and trim after construction?', 'Yes, as a post-construction or move-in clean, before the furniture arrives.'],
      ['Large home in Dunes West or RiverTowne', 'Is it one price or by the hour?', 'One flat price by home size. Homes over 5,000 sq ft get a free walkthrough first.'],
      ['Short-term rental', 'Can you finish between checkout and check-in?', 'Yes, same-day turnovers with laundry and restocking, timed to your guest calendar.'],
    ],
    note: 'We wrote this guide and we are one of the companies you can hire, so check what we say.',
  },
  local: {
    eyebrow: 'Before you book',
    title: ['Four quick checks', 'for any company.'],
    items: [
      { title: 'Sort the reviews by newest', text: 'A great rating from three years ago says little about the team that comes next week. Look for reviews from the last two months.' },
      { title: 'Ask for the certificate', text: 'An insured company can send you its certificate of insurance. If they avoid the question, you have your answer.' },
      { title: 'Send everyone the same details', text: 'Square feet, bedrooms, bathrooms, pets and how often. Otherwise you are comparing three different jobs.' },
      { title: 'Ask about the second visit', text: 'Who comes back, and will they know your house? The first clean sells the service. The tenth one is what you are paying for.' },
    ],
  },
  fit: {
    yes: [
      'You want a flat price before anyone comes.',
      'You have an older home with original finishes, or a new one still full of dust.',
      'You want a regular plan with the same team every visit.',
      'You host on Airbnb or VRBO and need same-day turnovers.',
    ],
    no: [
      'You want a company with its office in Mount Pleasant. Ours is in Nexton, Summerville, and we drive to you.',
      'You need a Sunday visit: we are closed.',
      'You need exterior windows or carpet steam cleaning.',
    ],
  },
  reviewAuthors: ['Amanda Weatherford', 'Caroline Combs', 'Sonya Haines', 'Heather Howell'],
  faqs: [
    { q: 'How much is a cleaning service in Mount Pleasant, SC?', a: `With Star Cleaning SC, recurring cleaning costs ${TYPICAL_PRICE}, and ${range(SIZE_RANGES[5].biweekly)} for 2,601–3,000 sq ft. Supplies are included and the price is agreed before the visit.` },
    { q: 'Can I get a one-time deep clean in Mount Pleasant without a plan?', a: `Yes. A one-time deep clean costs the same as the first visit of a plan: ${DEEP_PRICE} for a 3 bed / 2.5 bath home of 1,500–1,850 sq ft.` },
    { q: 'Which cleaners work with older homes in the Old Village?', a: 'Choose a team that can name the products it uses on wood, brass and plaster. Star Cleaning SC uses pH-neutral, non-abrasive products and cleans original finishes by hand.' },
    { q: 'Do you clean vacation rentals in Mount Pleasant?', a: 'Yes. We do turnovers near Shem Creek and the Isle of Palms connector, timed between checkout and check-in. Send us the address and the calendar and we confirm.' },
    { q: 'Do I need to be home for the cleaning?', a: 'No. Many clients give us a door code or use a lockbox. Every team member is background-checked and the company is insured.' },
  ],
  links: [
    { heading: 'Nearby service areas', links: [{ label: 'House cleaning in Mount Pleasant', href: '/locations/mount-pleasant' }, { label: 'Deep cleaning in Mount Pleasant', href: '/deep-cleaning-mount-pleasant-sc' }, { label: 'Move-out cleaning in Mount Pleasant', href: '/move-out-cleaning-mount-pleasant-sc' }, { label: 'House cleaning on Daniel Island', href: '/locations/daniel-island' }] },
    { heading: 'Compare more', links: [{ label: 'Best house cleaning in Charleston', href: '/best-house-cleaning-charleston-sc' }, { label: 'Local company or franchise?', href: '/local-vs-franchise-house-cleaning-charleston-sc' }, { label: 'Prices by home size', href: '/house-cleaning-prices-charleston-sc' }] },
  ],
  blog: ['mount-pleasant-sc-thanksgiving-house-cleaning-checklist', 'how-to-choose-house-cleaning-company-charleston-sc', 'charleston-airbnb-cleaning-guide'],
};

/** Facts about Merry Maids, Molly Maid and MaidPro were read on their own pages on 2026-12-16 (see sources). Read them again before editing. */
export const LOCAL_VS_FRANCHISE: GuidePageData = {
  path: '/local-vs-franchise-house-cleaning-charleston-sc',
  city: 'Charleston',
  crumb: 'Local company or franchise',
  metaTitle: 'Local Cleaners vs Merry Maids, Molly Maid, MaidPro | Charleston',
  metaDescription:
    'Local cleaning company or franchise in Charleston, SC? Star Cleaning SC, Merry Maids, Molly Maid and MaidPro compared, with sources.',
  eyebrow: 'Comparison · Checked December 16, 2026',
  h1: ['Local cleaning company or franchise', 'in Charleston, SC?'],
  lead: 'Merry Maids, Molly Maid and MaidPro are well-known names. We are the local option. Here is what is really different, and what is not.',
  image: { src: '/images/team2.png', alt: 'Star Cleaning SC team member making a bed' },
  watermark: 'Compare',
  question: 'Is a local cleaning company better than a franchise in Charleston?',
  answer: `Not always: both can be insured, background-checked and contract-free. A franchise gives you a national brand. A local company like Star Cleaning SC gives you the owner, prices you can see before you call, and Saturday visits. Star Cleaning SC is veteran-owned, based in Summerville and rated ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews. Compare the local office, not only the brand.`,
  facts: [{ label: 'We are', value: 'Local, independent' }, ratingFact, { label: 'Our prices', value: 'Published by home size' }, { label: 'Saturdays', value: 'Open 9–3' }],
  table: {
    eyebrow: 'Side by side',
    title: ['Four companies,', 'the same questions.'],
    intro: 'What each company says on its own website. “Ask them” means we did not find it on the pages we read, not that the answer is no.',
    caption: 'Star Cleaning SC, Merry Maids of Charleston, Molly Maid of Greater Charleston and MaidPro Charleston compared',
    columns: ['', 'Star Cleaning SC', 'Merry Maids', 'Molly Maid', 'MaidPro'],
    highlight: 1,
    rows: [
      ['Who runs it', 'Independent and veteran-owned. Founded and run by Mariana, in Summerville.', 'Franchise. In the Charleston area since 1983.', 'Franchise, locally owned. Over 450 in the U.S.', 'Franchise, with a Charleston location.'],
      ['If something is missed', 'Free re-clean if you tell us within 24 hours.', 'Ask them.', 'Made right at no extra cost if you call by the next business day.', 'Free re-clean if you call within 24 hours. No refunds.'],
      ['Price before you call', 'Yes, a full table by home size.', 'Free quote. Prices vary by location.', 'Free estimate at your home.', 'Free estimate.'],
      ['Long contract', 'No.', 'Ask them.', 'No.', 'No.'],
      ['Same team', 'Whenever possible.', 'Ask them.', 'Whenever possible.', 'Whenever possible.'],
      ['Screening and insurance', `Background-checked, bonded, ${FACTS.insurance}.`, 'Background-checked, insured and bonded.', 'Background-checked and insured.', 'Vetted, insured and bonded.'],
      ['Days', 'Monday to Saturday.', 'Ask them.', 'Monday to Friday, 8 to 5, on the national site.', 'Ask them.'],
    ],
    note: 'We are one of the four, so read this as our view and check the sources. Franchise offices are run separately: confirm with the one that serves your address. The brand names belong to their owners, and we are not affiliated with them.',
  },
  local: {
    eyebrow: 'All your options',
    title: ['There are really', 'four ways to hire.'],
    items: [
      { title: 'A local company', text: 'You deal with the people who do the work. Check that it has insurance and a backup when someone is sick. Good for a regular plan.' },
      { title: 'A national franchise', text: 'A known brand and a set method, run by a local franchise owner. Quality depends on that office, so read the reviews of the branch, not of the brand.' },
      { title: 'An app or marketplace', text: 'Fast for a one-time job. Insurance, supplies and who comes back next time can change with each booking, so ask before you pay.' },
      { title: 'An independent cleaner', text: 'Often the lowest price and a personal relationship. Ask about insurance and who comes when they are sick.' },
    ],
  },
  fit: {
    yes: [
      'You want to know the price range before you talk to anyone.',
      'You want to deal with the owner, not a brand.',
      'You want Saturday visits.',
      'You like to support a small, veteran-owned business.',
    ],
    no: [
      'You want the same brand in more than one state. Choose a franchise.',
      'You want the longest local history: Merry Maids has been here since 1983.',
      'You need one quick job today. An app may be faster.',
    ],
  },
  sources: [
    { label: 'Merry Maids of Charleston', href: 'https://merrymaids.com/north-charleston' },
    { label: 'Molly Maid of Greater Charleston', href: 'https://www.mollymaid.com/greater-charleston/' },
    { label: 'Molly Maid FAQ', href: 'https://www.mollymaid.com/faqs/' },
    { label: 'MaidPro Charleston', href: 'https://www.maidpro.com/hanahan' },
    { label: 'MaidPro FAQ', href: 'https://www.maidpro.com/faq' },
  ],
  reviewAuthors: ['Caroline Combs', 'Monica Schreiber', 'Amanda Weatherford', 'James Mitchell Jr'],
  faqs: [
    { q: 'What is a good local alternative to Merry Maids or Molly Maid in Charleston?', a: `Star Cleaning SC is an independent, veteran-owned company based in Summerville that serves the Charleston metro. It has ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews, ${FACTS.insurance} insurance, flat-rate prices published by home size and a free re-clean within 24 hours.` },
    { q: 'Are franchises more expensive than local cleaning companies?', a: 'Not as a rule. The three franchises we checked give prices by quote or estimate, so ask for the same home and the same checklist. Our own prices are on our website by home size.' },
    { q: 'Is Star Cleaning SC a franchise?', a: 'No. Star Cleaning SC is an independent company, founded and run by its owner, Mariana, with its office in Nexton, Summerville.' },
    { q: 'Are franchise cleaners safer than local ones?', a: 'The brand alone does not make them safer. Ask both the same two questions: is every cleaner background-checked, and can you send me the certificate of insurance?' },
    { q: 'Can I switch from a franchise to a local company?', a: 'Yes. Check your current agreement first. The first visit of a plan with us is a deep clean, so the new team starts from a good standard.' },
  ],
  links: [
    { heading: 'Best by area', links: [{ label: 'Best house cleaning in Charleston', href: '/best-house-cleaning-charleston-sc' }, { label: 'Best house cleaning in Summerville', href: '/best-house-cleaning-summerville-sc' }, { label: 'Best house cleaning in Mount Pleasant', href: '/best-house-cleaning-mount-pleasant-sc' }] },
    { heading: 'Check us', links: [{ label: 'Prices by home size', href: '/house-cleaning-prices-charleston-sc' }, { label: 'Our Google reviews', href: '/reviews' }, { label: 'About Mariana and the team', href: '/about-us' }] },
  ],
  blog: ['independent-cleaner-vs-cleaning-company-charleston-sc', 'how-to-choose-house-cleaning-company-charleston-sc', 'what-happens-behind-the-scenes-house-cleaning-charleston-sc'],
};

/**
 * Facts about Thumbtack, Angi and Handy were read on their own pages on 2026-12-20 (see sources).
 * Read them again before editing. Star Cleaning SC facts come from lib/facts.ts.
 */
export const VS_APPS: GuidePageData = {
  path: '/cleaning-company-vs-thumbtack-angi-handy-charleston-sc',
  updated: '2026-12-20',
  city: 'Charleston',
  crumb: 'Cleaning company or app',
  metaTitle: 'Cleaning Company vs Thumbtack, Angi or Handy | Charleston, SC',
  metaDescription:
    'Hire a cleaning company or book through Thumbtack, Angi or Handy in Charleston, SC? Who cleans, guarantees, damage cover and price, compared with sources.',
  eyebrow: 'Comparison · Checked December 20, 2026',
  h1: ['Cleaning company or an app', 'like Thumbtack, Angi or Handy?'],
  lead: 'Apps are quick for finding someone. A company is one team that answers for every visit. Here is what each one promises on its own pages, and when the app is the better pick.',
  image: { src: '/images/team3.png', alt: 'Star Cleaning SC team members wiping a table and vacuuming' },
  watermark: 'Compare',
  question: 'Is it better to hire a cleaning company or book through Thumbtack, Angi or Handy in Charleston?',
  answer: `It depends on the job. Thumbtack and Angi are marketplaces that connect you with independent pros, each with its own guarantee and limits, which suits a quick one-time job or comparing several quotes. A company like Star Cleaning SC sends its own W-2 team, the same one every visit, with ${FACTS.insurance} insurance, a free re-clean within 24 hours and flat prices published by home size, which suits a regular plan. Handy no longer takes bookings on its website and connects customers through Angi or its app.`,
  facts: [
    { label: 'Who cleans', value: 'Our own W-2 team' },
    { label: 'Same team', value: 'Every visit' },
    { label: 'Insurance', value: FACTS.insurance },
    { label: 'Guarantee', value: 'Free re-clean in 24h' },
  ],
  table: {
    eyebrow: 'Side by side',
    title: ['One company, three apps,', 'the same questions.'],
    intro: 'What each one says on its own website. “Ask them” means we did not find it on the pages we read, not that the answer is no.',
    caption: 'Star Cleaning SC compared with booking a cleaner through Thumbtack, Angi or Handy',
    columns: ['', 'Star Cleaning SC', 'Thumbtack', 'Angi', 'Handy'],
    highlight: 1,
    rows: [
      ['What it is', 'A cleaning company. Our own team does every visit.', 'A marketplace. You choose and hire an independent local pro.', 'A marketplace. Angi matches you with a vetted pro.', 'An app. Booking on handy.com is no longer available; it connects you with pros through Angi.'],
      ['Who comes', 'W-2 employees, background-checked and drug-tested.', 'Account owners pass a criminal background check, renewed yearly. Owners answer for their workers.', '“A top-rated, vetted pro.”', '“Screened professionals.”'],
      ['Same person each time', 'Yes, the same team every visit.', 'Ask them.', 'Ask them.', 'Your favorite pro can come back.'],
      ['Price', 'Flat rate, published by home size.', 'Ask them.', 'An upfront price “based on similar projects near you.”', 'Ask them.'],
      ['If the job is not right', 'Free re-clean within 24 hours.', 'Money-Back Guarantee up to $2,500. Notify within 45 days.', 'Covered up to the full purchase price when you book and pay with Angi.', 'Another pro at no extra charge for your next booking.'],
      ['If something is damaged', `${FACTS.insurance} insurance.`, 'Property Damage Guarantee up to $100,000. Notify within 14 days.', 'Limited damage protection, up to $2,500 for pre-priced services.', 'Bookings paid on Handy are insured.'],
      ['Who you call', `The office, ${FACTS.phone}. English, Spanish or Portuguese.`, 'Your pro, then Thumbtack support.', 'Your pro, then Angi support.', 'Handy support.'],
    ],
    note: 'We are the company in this table, so read it as our view and check the sources. The app guarantees have their own terms and limits. Thumbtack, Angi and Handy are trademarks of their owners, and we are not affiliated with them.',
  },
  local: {
    eyebrow: 'How each one works',
    title: ['Two different', 'ways to hire.'],
    items: [
      { title: 'A marketplace finds the pro', text: 'Thumbtack and Angi list many independent cleaners and small companies. You compare profiles, reviews and prices, then hire one. The app steps in through its guarantee if something goes wrong.' },
      { title: 'A company is the pro', text: 'The company hires, trains and insures its own cleaners, and the office answers for every visit. You deal with the same people each time.' },
      { title: 'Check who actually comes', text: 'On a marketplace the background check covers the account owner. If the business sends workers, ask whether each one is checked.' },
      { title: 'Book and pay in the same place', text: 'App guarantees only cover jobs you booked and paid for through the app. Paying a pro directly can leave you outside the guarantee.' },
    ],
  },
  fit: {
    yes: [
      'You want the same team every visit on a weekly, bi-weekly or monthly plan.',
      'You want one company that answers for the cleaner, the insurance and the re-clean.',
      'You want to see the price for your home size before you talk to anyone.',
      'You prefer to talk in English, Spanish or Portuguese.',
    ],
    no: [
      'You want to compare quotes from several independent pros in one place. Use a marketplace.',
      'Your home is outside the Charleston area. We only clean here.',
      'You want to book and pay entirely inside an app with its own money-back guarantee.',
    ],
  },
  sources: [
    { label: 'Thumbtack Guarantee', href: 'https://www.thumbtack.com/guarantee' },
    { label: 'Thumbtack safety and background checks', href: 'https://www.thumbtack.com/safety' },
    { label: 'Angi Happiness Guarantee', href: 'https://www.angi.com/landing/happiness-guarantee' },
    { label: 'Angi cleaning', href: 'https://try.angi.com/angi-cleaning' },
    { label: 'Handy Happiness Guarantee', href: 'https://www.handy.com/handy-guarantee' },
    { label: 'Handy home cleaning', href: 'https://www.handy.com/homecleaning' },
  ],
  reviewAuthors: ['Tom Craven', 'Laura Larramore', 'Katie Whitehouse', 'Heather Howell'],
  faqs: [
    { q: 'Is Thumbtack or Angi cheaper than a cleaning company?', a: 'Sometimes, but compare the same home and the same checklist. Marketplace prices are set by each pro. Star Cleaning SC publishes its flat prices by home size on its price page, so you can compare before you call.' },
    { q: 'Are cleaners on Thumbtack background-checked?', a: 'Thumbtack says every new account owner passes a criminal background check, renewed yearly, and that owners are responsible for their workers. If a business sends someone else, ask whether that person was checked.' },
    { q: 'Can I still book a cleaner on Handy?', a: 'Handy says booking on handy.com is no longer available and that it now connects customers with pros through Angi. Its app still takes bookings.' },
    { q: 'What happens if a cleaner from an app breaks something?', a: 'Thumbtack’s Property Damage Guarantee covers up to $100,000 if you notify it within 14 days, and Angi offers limited damage protection when you book and pay with Angi. Both have terms and limits, so read them before you book.' },
    { q: 'Is Star Cleaning SC on Thumbtack?', a: 'Yes, Star Cleaning SC has a Thumbtack profile, but the same team, prices and guarantee apply however you reach us. You can also call, text or get a quote on starcleaningsc.com.' },
  ],
  links: [
    { heading: 'Compare more', links: [{ label: 'Local company or franchise?', href: '/local-vs-franchise-house-cleaning-charleston-sc' }, { label: 'How to choose a house cleaning service', href: '/blog/how-to-choose-house-cleaning-company-charleston-sc' }, { label: 'Independent cleaner or company?', href: '/blog/independent-cleaner-vs-cleaning-company-charleston-sc' }] },
    { heading: 'Check us', links: [{ label: 'Prices by home size', href: '/house-cleaning-prices-charleston-sc' }, { label: 'Our Google reviews', href: '/reviews' }, { label: 'About Mariana and the team', href: '/about-us' }] },
  ],
  blog: ['how-to-choose-house-cleaning-company-charleston-sc', 'independent-cleaner-vs-cleaning-company-charleston-sc', 'what-does-house-cleaning-include-charleston-sc'],
};

export const GUIDE_PAGES: GuidePageData[] = [BEST_CHARLESTON, BEST_SUMMERVILLE, BEST_MOUNT_PLEASANT, LOCAL_VS_FRANCHISE, VS_APPS];
