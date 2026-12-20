/**
 * Local content for the /deep-cleaning-[city]-sc pages, so each one says something of its own instead of
 * repeating the service page. Every fact here comes from lib/locationsData.ts (the city's intro, local
 * details, deep-clean notes and FAQs); do not add claims that are not already confirmed there.
 */
export interface DeepLocal {
  /** ISO date shown on the page and sent in the sitemap and schema. */
  updated: string;
  /** Short local hook for the title. */
  hook: string;
  /** Where dirt builds up in homes here, and what the deep clean does about it. */
  spots: { spot: string; why: string; what: string }[];
  /** Local reasons to book a deep clean. */
  when: string[];
  faqs: { q: string; a: string }[];
}

export const DEEP_UPDATED = '2026-12-20';

export const deepLocal: Record<string, DeepLocal> = {
  charleston: {
    updated: DEEP_UPDATED,
    hook: 'Historic Homes',
    spots: [
      { spot: 'Crown molding, plaster medallions, louvered shutters', why: 'Older homes have detail newer homes do not, and dust settles in every profile.', what: 'Hand-wiped top to bottom, never sprayed and left.' },
      { spot: 'Bathroom grout and window sills', why: 'Year-round humidity and salt air push mildew in faster than inland.', what: 'Grout scrubbed, sills and vents wiped and left dry.' },
      { spot: 'Fixtures and shower glass', why: 'Salt air and humidity leave a film on fixtures.', what: 'Hard-water and soap-scum buildup cut back.' },
      { spot: 'Heart-pine floors, original plaster, antique brass', why: 'Harsh chemicals strip or dull these finishes.', what: 'pH-neutral, non-abrasive products only.' },
    ],
    when: [
      'After a renovation or restoration of an older home, to clear the fine dust.',
      'Before you move out of a peninsula or West Ashley rental.',
      'When mildew starts to show in bathroom grout or on window sills.',
    ],
    faqs: [
      { q: 'Is a deep clean safe for heart-pine floors and original plaster?', a: 'Yes. We use pH-neutral, non-abrasive products on heart-pine floors, original plaster and antique brass, and hand-wipe delicate trim instead of scrubbing it.' },
      { q: 'Does a deep clean get rid of mildew in Charleston bathrooms?', a: 'It scrubs mildew out of grout, sills and vents and leaves the surfaces dry. In Charleston’s humidity it can come back, so a recurring plan keeps it in check.' },
      { q: 'Can you deep clean a downtown home with limited parking?', a: 'Yes. Tell us about parking, permits, gate codes or lockboxes when you book and the team plans around them.' },
    ],
  },
  'north-charleston': {
    updated: DEEP_UPDATED,
    hook: 'Park Circle & Rentals',
    spots: [
      { spot: 'Tall baseboards and original floors', why: 'Older Park Circle homes hold years of dust along trim and floor edges.', what: 'Baseboards hand-wiped, floor edges and corners cleaned by hand.' },
      { spot: 'Window tracks', why: 'Older windows collect grit in the tracks that a regular clean skips.', what: 'Tracks vacuumed and wiped out.' },
      { spot: 'Inside cabinets and appliances', why: 'Rentals between tenants need the inside clean, not just the fronts.', what: 'Inside every cabinet and appliance on a move-out or move-in deep clean.' },
      { spot: 'Grout and sills', why: 'Busy homes build up grime that a quick weekly clean only maintains.', what: 'Grout scrubbed, every sill wiped.' },
    ],
    when: [
      'Between tenants in an apartment, townhome or rental house.',
      'Before you move in, or before a PCS move out (military families get 10% off).',
      'Once, to reset the house before starting a bi-weekly plan.',
    ],
    faqs: [
      { q: 'Do you deep clean rentals between tenants in North Charleston?', a: 'Yes. The move-out or move-in deep clean covers inside cabinets, appliances and closets, grout and every sill, so the unit is ready for the walk-through.' },
      { q: 'Can a deep clean be timed to a PCS move?', a: 'Yes. Book as soon as you have your dates and we fit the clean to your timeline. Military families get 10% off.' },
      { q: 'What happens after the deep clean?', a: 'Once the house is reset, a bi-weekly plan keeps it there in a fraction of the time. There is no contract.' },
    ],
  },
  ladson: {
    updated: DEEP_UPDATED,
    hook: 'Red Clay & PCS Moves',
    spots: [
      { spot: 'Entryway tile and grout', why: 'Red clay works into the grout where a mop cannot reach.', what: 'Entryway tile and grout hand-scrubbed.' },
      { spot: 'Hallway floors and baseboards', why: 'Clay tracks in from yards and driveways and settles along the edges.', what: 'Floors scrubbed and baseboards hand-wiped.' },
      { spot: 'Inside cabinets, drawers and appliances', why: 'A move on a fixed date needs the inside clean for the hand-off.', what: 'Every cabinet, drawer and appliance cleaned inside.' },
      { spot: 'Fans, vents and blinds', why: 'Busy family homes collect dust up high between cleanings.', what: 'Ceiling fans, vents and blinds wiped.' },
    ],
    when: [
      'Before or after a PCS move, on your fixed date (military families get 10% off).',
      'When red clay has worked into the entryway grout.',
      'As a seasonal reset for a growing family, before a recurring plan.',
    ],
    faqs: [
      { q: 'Does a deep clean remove red clay from floors and entryways?', a: 'In most cases, yes. The deep clean hand-scrubs entryway tile and hallway floors to lift ground-in clay that regular mopping leaves behind.' },
      { q: 'Can you deep clean on my PCS move-out date?', a: 'Yes. Book as soon as you have dates and we fit it to your timeline, cleaning inside every cabinet, drawer and appliance. Military families get 10% off.' },
      { q: 'Do I need to be home for the deep clean?', a: 'No. Many Ladson clients give us a garage code or lockbox. Every cleaner is a background-checked employee.' },
    ],
  },
  summerville: {
    updated: DEEP_UPDATED,
    hook: 'Pollen & New Builds',
    spots: [
      { spot: 'Window sills, blinds and screens', why: 'Pine and azalea pollen gets past window seals every spring.', what: 'Blinds and sills washed of the yellow film.' },
      { spot: 'Air vents and rugs', why: 'Pollen and dust settle into vents, carpets and upholstery.', what: 'Vents wiped, rugs and carpets get an extra vacuuming pass.' },
      { spot: 'Cabinets, floors and vent covers in new builds', why: 'Building in Nexton, Cane Bay and Carnes Crossroads leaves fine dust for months.', what: 'Construction dust cleared inside cabinets, on floors and vent covers.' },
      { spot: 'Thresholds and entryways', why: 'Pollen tracks in on shoes and paws.', what: 'Thresholds scrubbed.' },
    ],
    when: [
      'Before and after peak pollen season in spring.',
      'Right after you move into a new build in Nexton, Cane Bay or Carnes Crossroads.',
      'Once, to reset the house before starting a recurring plan.',
    ],
    faqs: [
      { q: 'When is the best time for a deep clean in Summerville?', a: 'Before and after peak pollen season in spring. Pine and azalea pollen settles into vents, blinds and carpets, and a deep clean washes it out.' },
      { q: 'Do you deep clean new builds in Nexton or Cane Bay?', a: 'Yes. We clear fine drywall and construction dust from cabinets, floors and vents before or after you move in.' },
      { q: 'Is Summerville in your service area?', a: 'Yes. Our office is in Nexton, Summerville, and prices are set by home size and the type of clean, not by town.' },
    ],
  },
  'james-island': {
    updated: DEEP_UPDATED,
    hook: 'Sand & Salt Air',
    spots: [
      { spot: 'Tile grout, window tracks, door thresholds', why: 'Fine beach sand settles in within days.', what: 'Scrubbed out instead of pushed around.' },
      { spot: 'Shower glass, faucets and windows', why: 'Salt air leaves a hazy mineral film.', what: 'Film cut back so fixtures shine again.' },
      { spot: 'Closets, grout and sills', why: 'Marsh humidity feeds mildew.', what: 'Detailed scrubbing and drying, so it does not come right back.' },
      { spot: 'Entryway floors', why: 'Sand and salt track in from Folly Beach and the county park.', what: 'Extra attention on entry floors.' },
    ],
    when: [
      'After a season of beach trips, when sand is in the grout.',
      'When salt film has clouded the shower glass and windows.',
      'Before guests, or between stays at a vacation rental near Folly Beach.',
    ],
    faqs: [
      { q: 'Can a deep clean get beach sand out of grout?', a: 'Yes. The deep clean scrubs sand out of tile grout, window tracks and thresholds instead of pushing it around.' },
      { q: 'Do you remove salt film from shower glass and windows?', a: 'Yes. Salt air leaves a hazy mineral film on shower glass, faucets and windows, and the deep clean cuts it back.' },
      { q: 'Do you deep clean vacation rentals near Folly Beach?', a: 'Yes, as a one-time reset or as part of turnovers, timed around checkout and check-in.' },
    ],
  },
  'daniel-island': {
    updated: DEEP_UPDATED,
    hook: 'Stone-Safe',
    spots: [
      { spot: 'Marble, quartz and granite', why: 'Stone etches or dulls with the wrong cleaner.', what: 'pH-neutral products and soft tools on every stone surface.' },
      { spot: 'Custom cabinetry, built-ins and crown molding', why: 'Fine dust collects in every profile.', what: 'Hand-detailed, top to bottom.' },
      { spot: 'Wide-plank hardwood', why: 'The wrong method leaves it cloudy.', what: 'Dry-dusted and damp-cleaned the right way.' },
      { spot: 'Fixtures and hardware', why: 'A fast clean skips them.', what: 'Hand-detailed with the millwork.' },
    ],
    when: [
      'Before hosting guests or a holiday.',
      'After a remodel, to clear dust from cabinetry and built-ins.',
      'Once, to reset the home before a recurring plan.',
    ],
    faqs: [
      { q: 'Is a deep clean safe for marble and quartz countertops?', a: 'Yes. We use pH-neutral, non-abrasive products and soft tools, and avoid acidic or abrasive cleaners that could dull or etch stone.' },
      { q: 'Can you access gated communities on Daniel Island for a deep clean?', a: 'Yes. Share any visitor registration details or codes when you book, and we coordinate access ahead of time.' },
      { q: 'How do you clean wide-plank hardwood?', a: 'It is dry-dusted first and then damp-cleaned the right way, so it looks rich, not cloudy.' },
    ],
  },
  'johns-island': {
    updated: DEEP_UPDATED,
    hook: 'Road Grit & New Builds',
    spots: [
      { spot: 'Entryways, sills and vents', why: 'Unpaved roads and farmland send fine grit indoors.', what: 'Pulled out of the corners a regular clean cannot reach.' },
      { spot: 'Inside cabinets and vent covers in new builds', why: 'Homes near the Angel Oak and River Road hold construction dust long after move-in.', what: 'Construction dust cleared out.' },
      { spot: 'Larger homes on bigger lots', why: 'More square footage means more to reset.', what: 'A properly sized team, so it is thorough without taking all day.' },
      { spot: 'Homes left closed for long stretches', why: 'Waterfront owners are often away.', what: 'Access coordinated and the home locked up after the visit.' },
    ],
    when: [
      'Right after moving into a new build off River Road or Maybank Highway.',
      'Before you come back to a home that was closed for a long stretch.',
      'Once, to reset a larger home before a recurring plan.',
    ],
    faqs: [
      { q: 'Do you deep clean new construction on Johns Island?', a: 'Yes. We clear construction dust from cabinets, vent covers, sills and floors in new builds near the Angel Oak, River Road and Maybank Highway.' },
      { q: 'How do you price a deep clean for a larger home?', a: 'By the real square footage and the number of bedrooms and bathrooms, with a team sized to the home.' },
      { q: 'Can you deep clean while I am away?', a: 'Yes. We coordinate access with a gate code or lockbox and secure the home after the visit. Every cleaner is a background-checked employee.' },
    ],
  },
  'mount-pleasant': {
    updated: DEEP_UPDATED,
    hook: 'Old Village to New Builds',
    spots: [
      { spot: 'Grout, closets and sills near Shem Creek', why: 'Marsh humidity feeds mildew.', what: 'Scrubbed out and left dry.' },
      { spot: 'Original floors and fixtures in the Old Village', why: 'Older finishes need a gentle touch.', what: 'pH-neutral products and hand-detailing.' },
      { spot: 'Cabinets, vents and trim in new builds', why: 'Carolina Park, Park West and Dunes West homes hold construction dust for months.', what: 'Every bit of it cleared.' },
      { spot: 'Inside appliances and cabinets', why: 'Move-ins and move-outs need the inside clean.', what: 'Inside every appliance and cabinet.' },
    ],
    when: [
      'When mildew shows in grout or closets near the marsh.',
      'After moving into a new build in Carolina Park, Park West or Dunes West.',
      'Before moving out, from the Old Village to Carolina Park.',
    ],
    faqs: [
      { q: 'Does a deep clean help with mildew near Shem Creek?', a: 'Yes. Homes near the marsh and creek see more mildew than homes inland, so grout, closets and sills are scrubbed and left dry.' },
      { q: 'Is a deep clean safe for original floors in the Old Village?', a: 'Yes. We use gentle, pH-neutral products and hand-cleaning on original hardwood and vintage fixtures.' },
      { q: 'Do you deep clean new builds in Carolina Park and Park West?', a: 'Yes. We clear construction dust from cabinets, vents and trim, before or after you move in.' },
    ],
  },
};
