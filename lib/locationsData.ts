import { BUSINESS_CONFIG } from './businessConfig';

/**
 * Service-area content for /locations/[city] and the /deep-cleaning-[city]-sc pages.
 *
 * Reviews are intentionally NOT stored here: location pages show verified Google reviews from
 * data/reviews.ts. Neighborhoods and ZIP codes match public/llms.txt. Hours and policies match
 * lib/businessConfig.ts; do not promise availability that isn't offered.
 */

export interface LocationData {
  name: string;
  slug: string;
  county: string;
  wiki: string;
  /** Wikidata item, checked against the Wikipedia page on 2026-12-20. */
  wikidata: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  localDetails: string;
  landmarks: string[];
  neighborhoods: string[];
  zips: string[];
  nearby: string[];
  heroImage: { src: string; alt: string };
  why: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  serviceDescriptions: string[];
  checklistExtra: { standard: string; deep: string };
  deep: { headline: string; paragraphs: string[] };
  coordinates: { lat: number; lng: number };
  /**
   * Answer-first version of the page (question headings, price tables, neighborhoods,
   * policies). Only for a town where we have something of our own to say; the others keep the base page.
   */
  senior?: {
    /** ISO date shown on the page and sent in the sitemap and schema. */
    updated: string;
    /** 40 to 60 words that answer alone: who we are, that we clean here, how prices work, how to get a quote. No "from $X": the owner does not want a starting price shown. */
    answer: string;
    areas: { name: string; note: string }[];
    /** Towns next door with no page of their own. */
    alsoServe: { name: string; zip: string; note: string }[];
  };
}


export const locationsData: Record<string, LocationData> = {
  charleston: {
    name: 'Charleston',
    slug: 'charleston',
    county: 'Charleston County',
    wiki: 'https://en.wikipedia.org/wiki/Charleston,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q47716',
    metaTitle: 'House Cleaning in Charleston, SC | Historic Homes | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning in Charleston, SC: South of Broad, Harleston Village, Wagener Terrace and West Ashley. Flat prices by home size, no contract. Free quote online.',
    tagline: 'From South of Broad to West Ashley',
    intro:
      'Historic Charleston homes ask for a gentler touch than a typical house. Original heart-pine floors, antique plaster and brass fixtures near South of Broad and the historic peninsula don’t hold up to harsh chemicals, and our humid, salty air pushes mildew into bathroom grout and window sills faster than almost anywhere else in the Lowcountry. Our veteran-owned, background-checked team uses pH-neutral products that protect delicate surfaces while still getting a genuinely deep clean, and puts extra time into grout lines, exhaust vents and wood trim. Spend your Saturday at the City Market or walking The Battery. We’ll take care of the rest.',
    localDetails:
      'We clean homes on the historic peninsula, South of Broad, Harleston Village, Wagener Terrace and West Ashley. Charleston’s year-round humidity and salt air speed up mildew in bathrooms and on window sills, so our checklists give grout, exhaust vents and wood trim extra time.',
    landmarks: ['South of Broad', 'The Battery', 'City Market', 'West Ashley'],
    neighborhoods: ['South of Broad', 'French Quarter', 'Harleston Village', 'Radcliffeborough', 'Cannonborough-Elliotborough', 'Wagener Terrace', 'Avondale', 'Carolina Bay'],
    zips: ['29401', '29403', '29407', '29414'],
    nearby: ['north-charleston', 'james-island', 'mount-pleasant', 'daniel-island'],
    heroImage: { src: '/images/residential.png', alt: 'Star Cleaning SC team cleaning a bright Charleston living room' },
    why: [
      { title: 'Gentle on historic homes', desc: 'pH-neutral products and hand-detailing for heart-pine floors, original plaster, brass and trim.' },
      { title: 'Built for Lowcountry humidity', desc: 'Extra time on grout, vents, sills and closets, where salt air and moisture show up first.' },
      { title: 'Peninsula logistics handled', desc: 'Narrow streets, permits, gates and lockboxes: tell us once and your team plans around it.' },
    ],
    faqs: [
      { q: 'Do you clean historic homes downtown without damaging original materials?', a: 'Yes. We use pH-neutral, non-abrasive products on heart-pine floors, original plaster and antique brass, and hand-wipe delicate trim instead of using harsh scrubbing tools that could strip finishes.' },
      { q: 'Do you handle parking and access on the peninsula?', a: 'Yes. Tell us about parking, permits, gate codes or lockboxes when you book and the team plans around them.' },
      { q: 'Do I need to be home while you clean my Charleston home?', a: 'No. Many clients give us a door code or lockbox while they are at work. Every team member is a background-checked employee, and the company is insured.' },
      { q: 'Do you offer move-out cleaning in Charleston?', a: 'Yes, across the peninsula and West Ashley, including inside appliances, cabinets and closets, so the home is ready for the next resident.' },
    ],
    serviceDescriptions: [
      'Weekly or bi-weekly upkeep for peninsula condos, South of Broad singles and West Ashley family homes.',
      'Baseboard-to-ceiling-fan resets that cut through humidity, salt air and historic dust.',
      'Move-in and move-out cleans for Charleston’s fast-turning rental and resale market.',
      'Same-day turnovers for downtown and peninsula Airbnbs, timed to your guest checkout.',
      'Office and retail cleaning for downtown businesses, scheduled after hours.',
      'Post-renovation dust removal for historic restorations and new builds alike.',
    ],
    checklistExtra: {
      standard: 'Extra attention to humidity-prone bathroom vents common in older Charleston homes',
      deep: 'Hand-detailing of historic trim, moldings and heart-pine floors',
    },
    deep: {
      headline: 'Historic finishes, coastal humidity, and the dust in between',
      paragraphs: [
        'Charleston’s older homes collect dust in places newer homes don’t have: crown molding, plaster medallions, louvered shutters and tall baseboards. A deep clean reaches all of it by hand.',
        'Salt air and humidity leave a film on fixtures and push mildew into grout and window sills. We scrub grout, cut hard-water and soap-scum buildup, and wipe vents and sills where moisture collects.',
        'Heart-pine floors, original plaster and antique brass need pH-neutral products. We use them on every visit, so the reset never comes at the cost of your finishes.',
      ],
    },
    coordinates: { lat: 32.7765, lng: -79.9311 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, and we clean homes across Charleston, from South of Broad and Harleston Village to Wagener Terrace and West Ashley. Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'South of Broad and the French Quarter', note: 'Historic homes with heart-pine floors, original plaster and antique brass: pH-neutral products and hand-detailing, never harsh scrubbing.' },
        { name: 'Harleston Village and Radcliffeborough', note: 'Peninsula homes and condos. Tell us once about parking, permits, gates or lockboxes and the team plans around them.' },
        { name: 'Cannonborough-Elliotborough', note: 'Older peninsula homes where humidity and salt air push mildew into grout and sills, so bathrooms and vents get extra time.' },
        { name: 'Wagener Terrace', note: 'Older homes with tall baseboards and trim that collect dust; the checklist gives wood trim and vents extra time.' },
        { name: 'Avondale and West Ashley', note: 'Family homes and condos west of the Ashley River: recurring, deep and move-out cleaning with the same checklist and prices.' },
        { name: 'Carolina Bay', note: 'Newer homes in West Ashley: recurring cleaning, plus move-in cleans for new owners.' },
      ],
      alsoServe: [],
    },
  },

  'north-charleston': {
    name: 'North Charleston',
    slug: 'north-charleston',
    county: 'Charleston County',
    wiki: 'https://en.wikipedia.org/wiki/North_Charleston,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q847538',
    metaTitle: 'House Cleaning in North Charleston, SC | Park Circle | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning in North Charleston, SC: Park Circle, Oak Terrace Preserve, Coosaw Creek and near Joint Base Charleston. Flat prices by home size. Free quote online.',
    tagline: 'Park Circle, Oak Terrace & beyond',
    intro:
      'North Charleston moves fast. Between long shifts, commutes and Park Circle’s evening rush, most residents don’t have a spare weekend for scrubbing floors. Our veteran-owned, background-checked team knows the difference between a Park Circle bungalow, a townhome off Rivers Avenue and an apartment near Joint Base Charleston, and cleans each one the way it needs. Pet-safe, eco-friendly products on every visit, whether it’s a weekly clean or a full post-construction cleanup. Focus on your week. The house is on us.',
    localDetails:
      'Our North Charleston clients are concentrated around Park Circle, Oak Terrace Preserve, Coosaw Creek and the neighborhoods near Joint Base Charleston. The area’s mix of apartments, townhomes and older single-family homes means we scope and staff each job to the home, not a template.',
    landmarks: ['Park Circle', 'Riverfront Park', 'Joint Base Charleston', 'Tanger Outlets'],
    neighborhoods: ['Park Circle', 'Oak Terrace Preserve', 'Coosaw Creek', 'Charleston Farms'],
    zips: ['29404', '29405', '29406', '29418'],
    nearby: ['charleston', 'goose-creek', 'ladson', 'summerville', 'daniel-island'],
    heroImage: { src: '/images/team3.png', alt: 'Star Cleaning SC team members cleaning a dining room in North Charleston' },
    why: [
      { title: 'Made for full weeks', desc: 'Long shifts and commutes leave little time. A standing visit keeps the house handled without you thinking about it.' },
      { title: 'Rentals turned fast', desc: 'Apartments and townhomes between tenants get a move-out clean that’s ready for the walk-through.' },
      { title: 'Military-family friendly', desc: 'Veteran-owned and used to working around PCS moves and base schedules.' },
    ],
    faqs: [
      { q: 'Can you clean apartments and rentals between tenants in North Charleston?', a: 'Yes. Our move-out clean covers inside cabinets, appliances and closets, so the unit is ready for the walk-through.' },
      { q: 'Do you offer a military discount?', a: 'Yes. Military families get 10% off. We are veteran-owned and plan move-out cleans around PCS dates.' },
      { q: 'Are your cleaners background-checked?', a: 'Yes. Every cleaner is a W-2 employee, background-checked and drug-tested, and the company is licensed, bonded and insured.' },
      { q: 'How do I get a quote for North Charleston?', a: 'Fill out the one-minute form with your home’s details, or call or text (843) 297-9935. We confirm your exact price personally.' },
    ],
    serviceDescriptions: [
      'Recurring cleaning for Park Circle bungalows, townhomes and family homes.',
      'Deep cleaning that resets baseboards, fans, vents and bathrooms top to bottom.',
      'Move-in and move-out cleaning for North Charleston’s busy rental market.',
      'Turnover cleaning for short-term rentals around Park Circle and the riverfront.',
      'Commercial cleaning for small offices and retail spaces across North Charleston.',
      'Post-construction cleanup for renovations and new builds.',
    ],
    checklistExtra: {
      standard: 'Entryway and stair pass for high-traffic family homes',
      deep: 'Detail clean of vents, blinds and baseboards in older Park Circle homes',
    },
    deep: {
      headline: 'Busy homes, older floors, and dust that piles up fast',
      paragraphs: [
        'Older Park Circle homes have tall baseboards, original floors and window tracks that hold years of dust. A deep clean hand-wipes all of it.',
        'Rental turnovers and new move-ins are where a deep clean pays off most: inside cabinets and appliances, grout and every sill before the next chapter starts.',
        'Once the house is reset, a bi-weekly plan keeps it there in a fraction of the time.',
      ],
    },
    coordinates: { lat: 32.8546, lng: -79.9748 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, and we clean homes across North Charleston, from Park Circle and Oak Terrace Preserve to Coosaw Creek and the neighborhoods near Joint Base Charleston (now Joint Base Lindsey Graham). Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Park Circle', note: 'Older bungalows with tall baseboards, original floors and window tracks that hold dust; a deep clean hand-wipes all of it.' },
        { name: 'Oak Terrace Preserve', note: 'Newer homes next to Park Circle: recurring cleaning on a weekly, bi-weekly or monthly plan.' },
        { name: 'Coosaw Creek', note: 'Family homes: standing visits so the house stays handled through long work weeks.' },
        { name: 'Charleston Farms', note: 'Homes, townhomes and rentals: move-out cleans inside cabinets, appliances and closets, ready for the walk-through.' },
        { name: 'Near Joint Base Charleston', note: 'Military families: move-out cleans timed to PCS dates, and 10% off for military families.' },
      ],
      alsoServe: [{ name: 'Hanahan', zip: '29410', note: 'next to North Charleston, with the same team and prices' }],
    },
  },

  ladson: {
    name: 'Ladson',
    slug: 'ladson',
    county: 'Berkeley, Charleston & Dorchester Counties',
    wiki: 'https://en.wikipedia.org/wiki/Ladson,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q2136587',
    metaTitle: 'House Cleaning in Ladson, SC | Wescott & Exchange Park | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning in Ladson, SC: Wescott Plantation, the Exchange Park area and near Joint Base Charleston. Flat prices by home size, 10% military discount. Free quote.',
    tagline: 'Near Exchange Park, Wescott & the base',
    intro:
      'A lot of our Ladson clients are military families near Joint Base Charleston, and between deployments, PCS moves and fair season at Exchange Park, a spotless house is usually the last thing on the schedule. As a veteran-owned company, we get it. Ladson’s clay soil tracks into entryways and hallways faster than typical suburban dirt, so our checklists give floors and baseboards extra attention. Every visit uses pet-safe products and a background-checked crew, whether you need a one-time deep clean or a standing plan. Spend your weekend at Wescott or the fair. We’ll already be at the house.',
    localDetails:
      'We serve Ladson’s family neighborhoods around Exchange Park, Wescott and the areas near Joint Base Charleston. Red clay tracks easily into entryways and hallways here, so floors and baseboards get extra attention on every route.',
    landmarks: ['Exchange Park', 'Wescott', 'Joint Base Charleston'],
    neighborhoods: ['Wescott Plantation', 'Exchange Park area', 'College Park Road corridor'],
    zips: ['29456'],
    nearby: ['goose-creek', 'north-charleston', 'summerville', 'charleston'],
    heroImage: { src: '/images/team2.png', alt: 'Star Cleaning SC team member making a bed in a Ladson home' },
    why: [
      { title: 'Veteran-owned, military-family friendly', desc: 'We understand PCS timelines and deployments, and plan cleans around them.' },
      { title: 'Red clay, handled', desc: 'Entryways, hallways and baseboards get an extra pass for the clay that tracks in from yards and driveways.' },
      { title: 'Family & pet safe', desc: 'Eco-friendly, pet-safe products that are tough on dirt and gentle on kids and dogs.' },
    ],
    faqs: [
      { q: 'Does a deep clean remove red clay from floors and entryways?', a: 'In most cases, yes. Our deep clean hand-scrubs entryway tile and hallway floors to lift ground-in clay that regular mopping leaves behind.' },
      { q: 'Can you work around a PCS move?', a: 'Yes. Book your move-out clean as soon as you have dates and we fit it to your timeline. Military families get 10% off.' },
      { q: 'Are you insured and bonded?', a: 'Yes. Star Cleaning SC is licensed, bonded and insured, with $2M in general liability coverage.' },
      { q: 'Do I need to be home?', a: 'No. Many Ladson clients give us a garage code or lockbox so we can clean while they are at work or running errands.' },
    ],
    serviceDescriptions: [
      'Family-friendly recurring cleaning for Ladson’s growing neighborhoods.',
      'Deep cleaning that clears clay dust and yard debris tracked in from newer subdivisions.',
      'Move-in and move-out cleaning for PCS moves, sales and rental turnovers.',
      'Turnover cleaning for short-term rentals near Exchange Park.',
      'Commercial cleaning for small offices and retail spaces.',
      'Post-construction cleanup for new builds and additions.',
    ],
    checklistExtra: {
      standard: 'Extra floor pass for red clay tracked in from yards and driveways',
      deep: 'Hand-scrubbed entryway tile and hallway floors',
    },
    deep: {
      headline: 'Red clay, busy households, and moving season',
      paragraphs: [
        'Ladson’s red clay works into entryway grout and hallway floors where a mop can’t reach. A deep clean hand-scrubs it out.',
        'Military families moving in or out need a home that’s ready on a fixed date. We clean inside every cabinet, drawer and appliance to make the hand-off easy.',
        'For growing families, a seasonal deep clean resets the house, and a recurring plan keeps it from getting away from you again.',
      ],
    },
    coordinates: { lat: 33.0107, lng: -80.1101 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, and we clean homes across Ladson, from Wescott Plantation and the Exchange Park area to the neighborhoods near Joint Base Charleston (now Joint Base Lindsey Graham). Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Wescott Plantation', note: 'Family homes where red clay tracks into entryways and hallways; floors and baseboards get an extra pass.' },
        { name: 'Exchange Park area', note: 'Busy households: one-time deep cleans and standing weekly or bi-weekly plans.' },
        { name: 'College Park Road corridor', note: 'Homes, townhouses and apartments: move-out cleaning inside cabinets, drawers and appliances.' },
        { name: 'Near Joint Base Charleston', note: 'Military families: move-out cleans fitted to PCS dates, and 10% off for military families.' },
      ],
      alsoServe: [],
    },
  },

  summerville: {
    name: 'Summerville',
    slug: 'summerville',
    county: 'Dorchester & Berkeley Counties',
    wiki: 'https://en.wikipedia.org/wiki/Summerville,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q947304',
    metaTitle: 'House Cleaning in Summerville, SC | Nexton to Downtown | Star Cleaning',
    metaDescription: `Veteran-owned house cleaning based in Summerville, SC, from Nexton and Cane Bay to Historic Downtown. Flat prices by home size, no contract. Free quote online.`,
    tagline: 'Our home base, from Nexton to downtown',
    intro:
      'Summerville is home for us; it’s where Star Cleaning SC is based. And every spring here means one thing: pollen. Heavy pine and azalea pollen coats window sills, blinds and air vents faster than almost anywhere else in the Lowcountry, whether you’re in a historic downtown bungalow or a new build in Nexton or Cane Bay. Our checklists are built around it, with extra dusting and vacuuming during pollen season, and our veteran-owned, background-checked team uses pet-safe products from Carnes Crossroads to the historic district. Go enjoy the Flowertown Festival or a walk through Azalea Park. We’ll handle the pollen.',
    localDetails:
      'We clean homes throughout Nexton, Cane Bay Plantation, Carnes Crossroads, The Ponds and historic downtown Summerville. Pine and azalea pollen coats sills, vents and blinds every spring, so our checklists add extra dusting and vacuuming during pollen season.',
    landmarks: ['Azalea Park', 'Hutchinson Square', 'Nexton', 'Cane Bay'],
    neighborhoods: ['Nexton', 'Cane Bay Plantation', 'Carnes Crossroads', 'The Ponds', 'Historic Downtown', 'Pine Forest'],
    zips: ['29483', '29485', '29486'],
    nearby: ['goose-creek', 'ladson', 'north-charleston', 'charleston'],
    heroImage: { src: '/images/residential.png', alt: 'Star Cleaning SC team cleaning a bright Summerville living room' },
    why: [
      { title: 'Local, not a franchise', desc: 'We’re based in Summerville. When you call, you talk to us.' },
      { title: 'Pollen season, planned for', desc: 'Sills, vents, blinds and rugs get extra passes when the pines and azaleas bloom.' },
      { title: 'New-build ready', desc: 'Fine construction dust in Nexton and Cane Bay homes, cleared from cabinets, floors and vents.' },
    ],
    faqs: [
      { q: 'How bad is pollen season for Summerville homes, and does cleaning help?', a: 'Pine and azalea pollen coats Summerville homes heavily each spring, settling into vents, blinds and carpets. Regular dusting plus a seasonal deep clean before and after peak pollen keeps surfaces and indoor air noticeably cleaner.' },
      { q: 'Do you clean new builds in Nexton or Cane Bay before move-in?', a: 'Yes. We regularly clean new construction to remove fine drywall dust and residue from cabinets, floors and vents before families move in.' },
      { q: 'Are you really based in Summerville?', a: 'Yes. Our office is in Nexton, Summerville. Star Cleaning SC is veteran-owned and independent, run by its owner, Mariana. It is not a franchise or a call center.' },
      { q: 'Do you charge more in Summerville than in Charleston?', a: 'No. Summerville is our home base, and prices are set by the size of the home and the type of clean, not by the town.' },
    ],
    serviceDescriptions: [
      'Recurring cleaning for historic downtown homes and newer Nexton and Cane Bay builds.',
      'Deep cleaning focused on pollen and dust from Flowertown’s pine and azalea season.',
      'Move-in and move-out cleaning for Summerville’s fast-growing neighborhoods.',
      'Turnover cleaning for short-term rentals near Azalea Park and downtown.',
      'Commercial cleaning for offices and shops along Main Street and around Nexton.',
      'Post-construction cleanup for new builds in Nexton, Cane Bay and Carnes Crossroads.',
    ],
    checklistExtra: {
      standard: 'Window sill and vent wipe-down to clear seasonal pine pollen',
      deep: 'Extra vacuuming pass to pull pollen and dust out of carpets and rugs',
    },
    deep: {
      headline: 'Pine pollen, new-build dust, and Flowertown humidity',
      paragraphs: [
        'Summerville’s pines and azaleas produce a sticky yellow pollen that gets past window seals and settles into blinds, sills, vents and upholstery.',
        'Growth in Nexton, Cane Bay and Carnes Crossroads means fine construction dust settles inside nearby homes for months. We clear it from cabinets, floors and vent covers.',
        'A deep clean washes the film off blinds and sills, scrubs thresholds, and vacuums vents and rugs, so the house feels fresh again after pollen season.',
      ],
    },
    coordinates: { lat: 33.0185, lng: -80.1756 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, with its office in Nexton. We clean homes across Summerville, from Nexton and Cane Bay to Historic Downtown. Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Nexton', note: 'Our office is here. Newer homes, where fine dust from the building still going on nearby settles on cabinets, floors and vents.' },
        { name: 'Cane Bay Plantation', note: 'Newer builds with the same construction dust, plus spring pollen on sills, screens and porches.' },
        { name: 'Carnes Crossroads', note: 'New construction: post-construction cleanup before move-in, then recurring cleaning.' },
        { name: 'Historic Downtown', note: 'Older homes and bungalows around Hutchinson Square and Azalea Park, where pine and azalea pollen gets into sills, blinds and vents.' },
        { name: 'The Ponds', note: 'Recurring, deep and move-in cleaning, with the same checklist and prices as the rest of Summerville.' },
        { name: 'Pine Forest', note: 'Recurring, deep and move-out cleaning, with the same checklist and prices as the rest of Summerville.' },
      ],
      alsoServe: [],
    },
  },

  'james-island': {
    name: 'James Island',
    slug: 'james-island',
    county: 'Charleston County',
    wiki: 'https://en.wikipedia.org/wiki/James_Island,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q6136614',
    metaTitle: 'House Cleaning on James Island, SC | Near Folly Beach | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning on James Island, SC: Riverland Terrace, Stiles Point, Lighthouse Point and the Folly Road corridor. Flat prices by home size. Free quote online.',
    tagline: 'Sand, salt air and marsh humidity, handled',
    intro:
      'Living minutes from Folly Beach means sand and salt air end up in your house whether you track them in on purpose or not. Salt residue builds up on bathroom fixtures and window tracks faster than inland, and fine sand works into grout lines within days. Our veteran-owned, background-checked team cuts mineral film from fixtures and gives entryway floors extra attention near Riverland Drive and James Island County Park, with pet-safe, eco-friendly products on every visit. Take the dog to the county park or head out to Folly. We’ll get the sand out of the grout.',
    localDetails:
      'James Island clients are concentrated near Folly Beach, James Island County Park, Riverland Terrace and Stiles Point. Sand and salt-air residue build up faster here than inland, so entryways, window tracks and bathroom fixtures get extra attention on every visit.',
    landmarks: ['Folly Beach', 'James Island County Park', 'Riverland Drive'],
    neighborhoods: ['Riverland Terrace', 'Stiles Point', 'Lighthouse Point', 'Clearview', 'Folly Road corridor'],
    zips: ['29412'],
    nearby: ['charleston', 'johns-island', 'mount-pleasant'],
    heroImage: { src: '/images/team2.png', alt: 'Star Cleaning SC team member making a bed in a James Island home' },
    why: [
      { title: 'Coastal cleaning', desc: 'Sand in the grout, salt film on fixtures, mildew in the closets: we know what beach living does to a house.' },
      { title: 'Rental-ready turnovers', desc: 'Same-day turnovers for vacation rentals near Folly Beach, with linens, restocking and damage photos.' },
      { title: 'Pet-safe products', desc: 'James Island loves its dogs. Every product we use is safe for them.' },
    ],
    faqs: [
      { q: 'Can you clean up sand and salt residue from beach trips?', a: 'Yes. Entryway floors, window tracks and bathroom fixtures get extra attention to clear tracked-in sand and salt-air film.' },
      { q: 'Do you clean Airbnbs near Folly Beach between guests?', a: 'Yes. We offer same-day turnovers for vacation rentals near Folly Beach and James Island County Park, timed around your checkout and check-in.' },
      { q: 'Are your cleaners insured and background-checked?', a: 'Yes. Every cleaner is a background-checked W-2 employee, and the company is licensed, bonded and insured.' },
      { q: 'Do I need to be home?', a: 'No. Many clients leave a key or door code so we can clean while they are at work or out on the island.' },
    ],
    serviceDescriptions: [
      'Recurring cleaning for James Island homes dealing with sand, salt air and humidity.',
      'Deep cleaning that tackles salt residue and sand buildup near Folly Beach and the marsh.',
      'Move-in and move-out cleaning for rentals, condos and single-family homes.',
      'Turnover cleaning for Folly Beach-area Airbnbs and vacation rentals.',
      'Commercial cleaning for offices and shops along Folly Road and Maybank Highway.',
      'Post-construction cleanup for renovations and new builds near the marsh.',
    ],
    checklistExtra: {
      standard: 'Extra floor and entryway pass to clear tracked-in sand',
      deep: 'Salt-film removal on bathroom fixtures and window tracks',
    },
    deep: {
      headline: 'Sand in the grout and salt on the glass',
      paragraphs: [
        'Fine beach sand settles into tile grout, window tracks and door thresholds within days. A deep clean scrubs it out instead of pushing it around.',
        'Salt air leaves a hazy mineral film on shower glass, faucets and windows. We cut it back so fixtures shine again.',
        'Marsh humidity feeds mildew in closets, grout and sills. Detailed scrubbing and drying keep it from coming right back.',
      ],
    },
    coordinates: { lat: 32.7302, lng: -79.954 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, and we clean homes across James Island, from Riverland Terrace and Stiles Point to Lighthouse Point and the Folly Road corridor. Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Riverland Terrace', note: 'Homes near the marsh, where humidity feeds mildew in closets, grout and sills; detailed scrubbing and drying.' },
        { name: 'Stiles Point', note: 'Homes near the water: salt-air film cut from shower glass, faucets and windows.' },
        { name: 'Lighthouse Point', note: 'Family homes: fine beach sand scrubbed out of grout, window tracks and door thresholds.' },
        { name: 'Clearview', note: 'Recurring, deep and move-out cleaning, with the same checklist and prices as the rest of James Island.' },
        { name: 'Folly Road corridor', note: 'Rentals and homes on the way to Folly Beach: same-day turnovers for vacation rentals, timed to checkout and check-in.' },
      ],
      alsoServe: [],
    },
  },

  'daniel-island': {
    name: 'Daniel Island',
    slug: 'daniel-island',
    county: 'Berkeley County',
    wiki: 'https://en.wikipedia.org/wiki/Daniel_Island',
    wikidata: 'https://www.wikidata.org/wiki/Q5217586',
    metaTitle: 'House Cleaning on Daniel Island, SC | Stone-Safe | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning on Daniel Island, SC, near Center Park, Smythe Park and Daniel Island Park. Stone-safe products, flat prices by home size. Free quote online.',
    tagline: 'Detail-first care for finished homes',
    intro:
      'Many Daniel Island homes are finished with natural stone, custom cabinetry and wide-plank hardwood, materials that don’t respond well to a generic all-purpose spray. We bring 18 years of experience and pH-neutral, stone-safe products, hand-detailing instead of one-size-fits-all methods. Our veteran-owned, background-checked team coordinates gate and community access ahead of time, so you don’t need to be home. Whether it’s weekly upkeep or a full deep clean, we treat your home like the investment it is. Enjoy the island. We’ll handle the details.',
    localDetails:
      'We clean homes throughout Daniel Island’s neighborhoods, near Center Park, Smythe Park, the golf courses and the Wando River trails. Natural stone, custom millwork and hardwood get non-abrasive, pH-neutral products and hand-detailing.',
    landmarks: ['Center Park', 'Smythe Park', 'Wando River Trails', 'Credit One Stadium'],
    neighborhoods: ['Center Park', 'Smythe Park', 'Daniel Island Park', 'Codner’s Ferry Park'],
    zips: ['29492'],
    nearby: ['charleston', 'mount-pleasant', 'north-charleston'],
    heroImage: { src: '/images/team3.png', alt: 'Star Cleaning SC team members detailing a dining room on Daniel Island' },
    why: [
      { title: 'Finish-safe products', desc: 'pH-neutral, non-abrasive cleaners for marble, quartz, granite, hardwood and custom cabinetry.' },
      { title: 'Access coordinated', desc: 'Gate codes, visitor registration and lockboxes arranged once, so you never need to be home.' },
      { title: 'Detail-first', desc: 'Hand-detailing of millwork, fixtures and hardware, the parts a fast clean skips.' },
    ],
    faqs: [
      { q: 'Are your products safe for natural stone and custom hardwood?', a: 'Yes. We use pH-neutral, non-abrasive products on natural stone, quartz and hardwood, and avoid acidic or abrasive cleaners that could dull or etch high-end finishes.' },
      { q: 'Can your team access gated communities on Daniel Island?', a: 'Yes. Share any visitor registration details or codes when you book, and we coordinate access ahead of time.' },
      { q: 'How do I know I can trust your cleaners?', a: 'Every cleaner is a W-2 employee, background-checked and drug-tested, and the company carries $2M in general liability coverage.' },
      { q: 'What is included in a deep clean?', a: 'Everything in a regular clean plus hand-wiped baseboards and frames, scrubbed grout, hard-water removal, ceiling fans, vents and blinds, and cleaning under light furniture.' },
    ],
    serviceDescriptions: [
      'Recurring cleaning for Daniel Island’s neighborhoods and golf-course homes.',
      'Deep cleaning tailored to high-end finishes, custom cabinetry and delicate floors.',
      'Move-in and move-out cleaning for home and condo turnovers.',
      'Turnover cleaning for furnished rentals and guest homes.',
      'Commercial cleaning for offices in the Daniel Island town center.',
      'Post-construction cleanup for new builds and remodels on the island.',
    ],
    checklistExtra: {
      standard: 'Non-abrasive polish of stone countertops and cabinet hardware',
      deep: 'Detailed care for custom millwork, hardwood and natural stone',
    },
    deep: {
      headline: 'High-end finishes deserve a careful reset',
      paragraphs: [
        'Marble, quartz and granite etch or dull with the wrong cleaner. Our deep clean uses pH-neutral products and soft tools on every stone surface.',
        'Custom cabinetry, built-ins and crown molding collect fine dust in every profile. We hand-detail them, top to bottom.',
        'Wide-plank hardwood gets dry-dusted and damp-cleaned the right way, so it looks rich, not cloudy.',
      ],
    },
    coordinates: { lat: 32.8605, lng: -79.9016 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, and we clean homes across Daniel Island, from the homes near Center Park and Smythe Park to Daniel Island Park. Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Near Center Park and the town center', note: 'Homes and condos with natural stone and custom cabinetry: pH-neutral, non-abrasive products and hand-detailing.' },
        { name: 'Smythe Park area', note: 'Wide-plank hardwood dry-dusted and damp-cleaned the right way, so it looks rich, not cloudy.' },
        { name: 'Daniel Island Park', note: 'Gated community: share visitor registration or codes once and we coordinate access ahead of every visit.' },
        { name: 'Codner’s Ferry Park area', note: 'Crown molding, built-ins and millwork hand-detailed, the parts a fast clean skips.' },
      ],
      alsoServe: [],
    },
  },

  'johns-island': {
    name: 'Johns Island',
    slug: 'johns-island',
    county: 'Charleston County',
    wiki: 'https://en.wikipedia.org/wiki/Johns_Island,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q6268062',
    metaTitle: 'House Cleaning on Johns Island, SC | New Builds | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning on Johns Island, SC: Maybank Highway, River Road, Fenwick Hall and the Kiawah River area. Flat prices by home size. Free quote online.',
    tagline: 'From River Road farmhouses to new builds',
    intro:
      'Johns Island homes see a different kind of dirt than the rest of Charleston: fine dust and grit from unpaved roads near River Road and Maybank Highway, plus leftover construction dust in the newer neighborhoods going up near the Angel Oak. We scope each visit around the actual square footage, since so many properties here sit on larger lots, and put extra time into entryway floors, window sills and air vents. Veteran-owned, background-checked and pet-safe, whether you’re on a working farm, in a new build or on the water. Enjoy the quieter side of the Lowcountry. We’ll handle the dust.',
    localDetails:
      'We clean homes along River Road, Maybank Highway and the newer neighborhoods near the Angel Oak. Unpaved roads, farmland and active construction mean more dust tracked indoors, so entryways, sills and vents get extra time.',
    landmarks: ['Angel Oak', 'River Road', 'Maybank Highway', 'Stono River'],
    neighborhoods: ['Maybank Highway corridor', 'River Road', 'Fenwick Hall', 'Kiawah River area'],
    zips: ['29455'],
    nearby: ['james-island', 'charleston'],
    heroImage: { src: '/images/team3.png', alt: 'Star Cleaning SC team members cleaning a Johns Island home' },
    why: [
      { title: 'Larger homes, scoped right', desc: 'Pricing and staffing built around your real square footage, not a suburban template.' },
      { title: 'Dust from the road and the build', desc: 'Entryways, sills and vents get extra time for farm-road grit and construction dust.' },
      { title: 'Trusted while you’re away', desc: 'Many waterfront owners are away for long stretches. We coordinate access and lock up properly.' },
    ],
    faqs: [
      { q: 'Do you clean homes on larger rural properties?', a: 'Yes. We scope the visit and the price around the actual square footage, so larger homes get a properly sized team.' },
      { q: 'Can you handle post-construction cleaning for new developments?', a: 'Yes. We clear construction dust from cabinets, vents, sills and floors in the new neighborhoods off River Road and Maybank Highway, before or after move-in.' },
      { q: 'Do you clean waterfront homes while owners are away?', a: 'Yes. We work with owners who are away for long stretches, coordinating access and securing the home after each visit.' },
      { q: 'Do I need to be home?', a: 'No. Many rural and waterfront clients provide a gate code or lockbox. Every cleaner is a background-checked employee.' },
    ],
    serviceDescriptions: [
      'Recurring cleaning for farmhouses, new builds and larger properties.',
      'Deep cleaning that clears road and construction dust from vents, sills and floors.',
      'Move-in and move-out cleaning for Johns Island’s new neighborhoods.',
      'Turnover cleaning for guest cottages and short-term rentals.',
      'Commercial cleaning for offices and shops along Maybank Highway.',
      'Post-construction cleanup for new builds near the Angel Oak and River Road.',
    ],
    checklistExtra: {
      standard: 'Extra entryway pass for dust tracked in from unpaved roads',
      deep: 'Vent and window-sill detailing for homes near active construction',
    },
    deep: {
      headline: 'Farm-road grit and new-construction dust',
      paragraphs: [
        'Unpaved roads and farmland send fine grit into entryways, sills and vents. A deep clean pulls it out of the corners regular cleaning can’t reach.',
        'New builds near the Angel Oak and River Road hold construction dust inside cabinets and vent covers long after move-in. We clear it out.',
        'Larger homes get a properly sized team, so the deep clean is thorough without taking all day.',
      ],
    },
    coordinates: { lat: 32.7247, lng: -80.0398 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, and we clean homes across Johns Island, from the Maybank Highway corridor and River Road to Fenwick Hall and the Kiawah River area. Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Maybank Highway corridor', note: 'Newer neighborhoods near the Angel Oak, where construction dust sits in cabinets and vent covers long after move-in.' },
        { name: 'River Road', note: 'Farmhouses and homes near unpaved roads: entryways, sills and vents get extra time for road grit.' },
        { name: 'Fenwick Hall', note: 'Larger homes on bigger lots: the visit and the price are scoped to the real square footage.' },
        { name: 'Kiawah River area', note: 'Waterfront homes whose owners are often away: access coordinated and the home locked up after every visit.' },
      ],
      alsoServe: [],
    },
  },

  'mount-pleasant': {
    name: 'Mount Pleasant',
    slug: 'mount-pleasant',
    county: 'Charleston County',
    wiki: 'https://en.wikipedia.org/wiki/Mount_Pleasant,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q1010216',
    metaTitle: 'House Cleaning in Mount Pleasant, SC | Old Village | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning in Mount Pleasant, SC: Old Village, Shem Creek, Snee Farm, Park West, Carolina Park and Dunes West. Flat prices by home size. Free quote online.',
    tagline: 'From the Old Village to Carolina Park',
    intro:
      'Mount Pleasant isn’t one neighborhood, it’s a dozen, and each needs something different. A 1940s cottage in the Old Village has original hardwood that doesn’t like harsh products, while a five-year-old build in Carolina Park or Park West is more likely fighting leftover construction dust. Near Shem Creek, it’s marsh humidity; further inland in Snee Farm or Dunes West, it’s busy family life. Our veteran-owned, background-checked team adjusts to your home’s age and finishes, with pet-safe products every time. Grab dinner on Shem Creek. That’s our job, not yours.',
    localDetails:
      'We regularly clean homes in the Old Village, Snee Farm, Belle Hall, Park West, Carolina Park, Dunes West and RiverTowne. Older homes get gentler products on original finishes; newer subdivisions get extra attention to construction dust and marsh humidity.',
    landmarks: ['Old Village', 'Shem Creek', 'Patriots Point', 'Carolina Park'],
    neighborhoods: ['Old Village', 'Snee Farm', 'Belle Hall', 'Park West', 'Carolina Park', 'Dunes West', 'RiverTowne'],
    zips: ['29464', '29466'],
    nearby: ['daniel-island', 'charleston', 'james-island'],
    heroImage: { src: '/images/residential.png', alt: 'Star Cleaning SC team cleaning a Mount Pleasant living room' },
    why: [
      { title: 'Old Village to new builds', desc: 'Gentle products for original floors and fixtures; detail work for construction dust in newer homes.' },
      { title: 'Marsh humidity, managed', desc: 'Closets, grout and sills near Shem Creek and the marsh get extra attention against mildew.' },
      { title: 'Family & pet friendly', desc: 'Safe for kids and the dogs who love Mount Pleasant’s parks and beaches.' },
    ],
    faqs: [
      { q: 'How do you handle older homes in the Old Village?', a: 'We use gentler, pH-neutral products and hand-cleaning on original hardwood, vintage fixtures and older surfaces instead of harsh chemicals.' },
      { q: 'Can you help with humidity and mildew near Shem Creek?', a: 'Yes. Homes near the marsh and creek see more mildew than homes inland, so we give bathroom grout, closets and window sills extra attention.' },
      { q: 'Do you clean new builds in Carolina Park and Park West?', a: 'Yes, from post-construction cleans that clear dust from cabinets and vents to recurring service once you have moved in.' },
      { q: 'Do you offer move-out cleaning in Mount Pleasant?', a: 'Yes, from the Old Village to Carolina Park, including inside all appliances and cabinets.' },
    ],
    serviceDescriptions: [
      'Recurring cleaning for Old Village homes and family subdivisions alike.',
      'Deep cleaning that addresses marsh humidity and mildew near Shem Creek.',
      'Move-in and move-out cleaning for Mount Pleasant’s resale and new-construction markets.',
      'Turnover cleaning for vacation rentals near Shem Creek and the Isle of Palms connector.',
      'Commercial cleaning for offices and shops along Coleman Boulevard and Johnnie Dodds.',
      'Post-construction cleanup for new builds in Carolina Park, Park West and Dunes West.',
    ],
    checklistExtra: {
      standard: 'Extra dusting pass for homes near the marsh and Shem Creek',
      deep: 'Mildew and moisture detail for closets, sills and bathroom grout',
    },
    deep: {
      headline: 'Marsh humidity, original floors and new-build dust',
      paragraphs: [
        'Near Shem Creek and the marsh, humidity feeds mildew in grout, closets and window sills. A deep clean scrubs it out and leaves surfaces dry.',
        'Old Village homes have original floors and fixtures that need gentle, pH-neutral products and hand-detailing.',
        'Newer homes in Carolina Park, Park West and Dunes West hold construction dust in cabinets, vents and trim for months. We clear every bit of it.',
      ],
    },
    coordinates: { lat: 32.8323, lng: -79.8284 },
    senior: {
      updated: '2026-12-20',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, and we clean homes across Mount Pleasant, from the Old Village and Shem Creek to Snee Farm, Park West, Carolina Park and Dunes West. Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Old Village', note: 'Older cottages with original hardwood and vintage fixtures: gentle, pH-neutral products and hand-cleaning.' },
        { name: 'Near Shem Creek', note: 'Marsh humidity feeds mildew in grout, closets and sills, so they get extra attention and are left dry.' },
        { name: 'Snee Farm and Belle Hall', note: 'Established family neighborhoods: weekly, bi-weekly or monthly plans with the same team.' },
        { name: 'Park West and Carolina Park', note: 'Newer builds where construction dust stays in cabinets, vents and trim for months; post-construction and recurring cleaning.' },
        { name: 'Dunes West', note: 'Busy family homes: recurring cleaning, plus a deep clean to reset the house.' },
        { name: 'RiverTowne', note: 'Recurring, deep and move-out cleaning, with the same checklist and prices as the rest of Mount Pleasant.' },
      ],
      alsoServe: [],
    },
  },

  // No /deep-cleaning-goose-creek-sc page: use deepPath(slug) for deep-cleaning links.
  // Local facts checked 2026-12-27: crowfieldhoa.net (lakes, trails), goosecreeksc.gov, carnescrossroads.com (new homes),
  // Wikipedia (Naval Weapons Station in Goose Creek, ZIP 29445).
  'goose-creek': {
    name: 'Goose Creek',
    slug: 'goose-creek',
    county: 'Berkeley County',
    wiki: 'https://en.wikipedia.org/wiki/Goose_Creek,_South_Carolina',
    wikidata: 'https://www.wikidata.org/wiki/Q1537768',
    metaTitle: 'House Cleaning in Goose Creek, SC | Crowfield & Carnes | Star Cleaning',
    metaDescription:
      'Veteran-owned house cleaning in Goose Creek, SC, from Crowfield to Carnes Crossroads. Flat prices by home size, 10% off for military families. Free quote.',
    tagline: 'From Crowfield to Carnes Crossroads',
    intro:
      'Goose Creek has two very different kinds of house. In Crowfield Plantation, most homes went up between the early 1980s and the early 2000s, around lakes and ponds: older tile and grout, and pollen on the sills in spring. In Carnes Crossroads, homes are still being built, and the fine dust from that work settles inside cabinets and vents. Our veteran-owned, background-checked team cleans each one for what it is, with pet-safe products and our own supplies.',
    localDetails:
      'Part of the base, the Naval Weapons Station, is here too, so many families move in and out on orders. Military families get 10% off, and we fit move-out and move-in cleans to your dates.',
    landmarks: ['Crowfield Golf Club', 'Central Creek Park', 'Naval Weapons Station', 'Carnes Crossroads'],
    neighborhoods: ['Crowfield Plantation', 'Carnes Crossroads', 'Near the Naval Weapons Station'],
    zips: ['29445'],
    nearby: ['summerville', 'ladson', 'north-charleston'],
    heroImage: { src: '/images/team3.png', alt: 'Star Cleaning SC team members cleaning a dining room' },
    why: [
      { title: 'Based next door', desc: 'Our office is in Nexton, Summerville. We are independent and local, not a franchise.' },
      { title: 'Veteran-owned', desc: '10% off for military families, and move-out cleans planned around PCS dates.' },
      { title: 'Older homes and new builds', desc: 'Grout and hard-water work in established homes; construction dust cleared in new ones.' },
    ],
    faqs: [
      { q: 'Do you clean homes in Crowfield Plantation?', a: 'Yes. Crowfield is in our service area. Tell us the size of the home, the bedrooms and the bathrooms, and we confirm your flat price before the first visit.' },
      { q: 'My address in Carnes Crossroads says Summerville. Do you still come?', a: 'Yes. Carnes Crossroads sits between Goose Creek and Summerville and many addresses there use ZIP 29486. We cover both, at the same price.' },
      { q: 'Do you do move-out cleaning for military families in Goose Creek?', a: 'Yes, for homes off base, with 10% off. For housing on the Naval Weapons Station, call us before you book, because access and the inspection list depend on the housing office.' },
      { q: 'Does it cost more to clean a home in Goose Creek than in Summerville?', a: 'No. Prices are set by the size of the home and the type of clean, not by the town.' },
    ],
    serviceDescriptions: [
      'Weekly, bi-weekly or monthly cleaning for Crowfield and Carnes Crossroads homes.',
      'Deep cleaning for older grout, hard-water buildup and spring pollen.',
      'Move-in and move-out cleaning around PCS dates, inside every cabinet and appliance.',
      'Turnover cleaning for furnished and short-term rentals.',
      'Commercial cleaning for offices along St. James Avenue and Highway 52.',
      'Post-construction cleanup for new homes in Carnes Crossroads.',
    ],
    checklistExtra: {
      standard: 'Window sill and entryway pass for pollen and tracked-in dirt',
      deep: 'Grout and hard-water detail in older bathrooms',
    },
    deep: {
      headline: 'Older grout, spring pollen and new-build dust',
      paragraphs: [
        'Older bathrooms hold years of soap scum and hard water in the grout. A deep clean scrubs it out.',
        'Lowcountry pollen gets into sills, blinds and vents every spring.',
        'In newer homes, construction dust stays in cabinets, vents and trim after move-in.',
      ],
    },
    coordinates: { lat: 33.01, lng: -80.0072 },
    senior: {
      updated: '2026-12-27',
      answer: `Star Cleaning SC is a veteran-owned house cleaning company based in Summerville, SC, next to Goose Creek. We clean homes across Goose Creek, from Crowfield Plantation to Carnes Crossroads and the neighborhoods near the Naval Weapons Station. Prices are a flat rate set by the size of the home and the type of clean, with every size listed on this page. Get a free quote online or call ${BUSINESS_CONFIG.phone}.`,
      areas: [
        { name: 'Crowfield Plantation', note: 'Mostly 1980s to early 2000s homes around lakes and trails: grout, hard water and spring pollen get the extra time.' },
        { name: 'Carnes Crossroads', note: 'New construction: dust cleared from cabinets, vents and trim before move-in, then recurring cleaning.' },
        { name: 'Near the Naval Weapons Station', note: 'Military families: move-out cleans fitted to PCS dates, and 10% off.' },
      ],
      alsoServe: [],
    },
  },
};

/** Towns with a /deep-cleaning-<slug>-sc page. */
export const DEEP_ORDER = ['charleston', 'summerville', 'north-charleston', 'mount-pleasant', 'james-island', 'daniel-island', 'johns-island', 'ladson'];
/** Every town with a /locations page. */
export const LOCATION_ORDER = [...DEEP_ORDER, 'goose-creek'];
/** The deep-cleaning page for a town: its own, or the service page. */
export const deepPath = (slug: string) => (DEEP_ORDER.includes(slug) ? `/deep-cleaning-${slug}-sc` : '/services/deep-cleaning');

/** Islands take “on”: “house cleaning on James Island”. */
export const placePrep = (slug: string) => (['james-island', 'daniel-island', 'johns-island'].includes(slug) ? 'on' : 'in');
export const inPlace = (loc: { slug: string; name: string }) => `${placePrep(loc.slug)} ${loc.name}`;
