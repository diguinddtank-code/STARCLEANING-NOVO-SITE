import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Info } from 'lucide-react';
import GuidePost, { guideMetadata, P, linkCls, type GuideConfig, type GuideFaq } from '@/components/blog/GuidePost';
import { locationsData } from '@/lib/locationsData';
import { SIZE_RANGES } from '@/lib/pricing';
import { range } from '@/lib/pricesPage';
import { FACTS } from '@/lib/site';

const summerville = locationsData.summerville;
const typicalDeep = SIZE_RANGES[2].options[0].deep;

const config: GuideConfig = {
  slug: 'pollen-season-cleaning-charleston-sc',
  title: 'Pollen Season Cleaning in Charleston SC: How to Keep Pine Pollen Out of Your Home',
  h1: ['Pollen Season Cleaning in Charleston SC:', 'Keep the Yellow Dust Out of Your Home'],
  description:
    'A Lowcountry guide to pollen season: how to keep pine and oak pollen out of your Charleston, Summerville or Mount Pleasant home, the right order to clean, a daily-weekly-seasonal checklist, and when a spring deep clean is worth it.',
  keywords: [
    'pollen season cleaning charleston sc',
    'how to get rid of pollen in house',
    'pine pollen cleaning summerville sc',
    'spring cleaning charleston sc',
    'allergy cleaning tips lowcountry',
    'spring deep cleaning mount pleasant sc',
  ],
  eyebrow: 'Seasonal Guide · Lowcountry',
  intro:
    'Every spring the Lowcountry turns yellow. Here is how to keep pollen from settling into your sills, vents, blinds and rugs, from a Summerville-based cleaning team that deals with it every spring.',
  crumb: 'Pollen Season Cleaning',
  image: '/images/blog/how-to-clean-plantation-shutters-baseboards-charleston-sc.jpg',
  imageAlt: 'Plantation shutters and window sill being wiped clean in a Charleston-area home',
  published: '2026-12-14',
  readMinutes: 6,
};

export const metadata = guideMetadata(config);

const STEPS = [
  ['Keep it outside first', 'Close windows and doors on high-pollen days, especially on dry, windy afternoons. Check a daily pollen forecast before opening the house to air it out.'],
  ['Stop it at the door', 'Use a mat outside and another inside, take shoes off at the entry, and wipe pets’ paws and coats before they come in. Most of the pollen inside walks or rides in.'],
  ['Change the HVAC filter', 'Put in a fresh filter at the start of the season and check it monthly while the pollen is out. Use the highest-rated filter your system is designed for; your HVAC manual or technician can tell you which.'],
  ['Dust top to bottom, damp not dry', 'Start with ceiling fans, light fixtures and the tops of cabinets, then blinds, shutters and sills, then furniture. Use a damp microfiber cloth: a dry duster pushes pollen back into the air.'],
  ['Clean the window sills and tracks', 'Pollen gets past window seals and collects in the tracks. Vacuum the loose dust first with a crevice tool, then wipe with a damp cloth.'],
  ['Wipe the vents and return grilles', 'Vacuum and hand-wipe supply vents and return grilles so the system is not blowing the same film back into the rooms.'],
  ['Vacuum, then mop', 'Vacuum rugs, carpets, stairs and upholstery slowly, edges included, with a HEPA vacuum if you have one. Then mop hard floors so the fine film does not get tracked around.'],
  ['Wash the soft things', 'Wash bedding weekly in hot water during the season, plus throws, pet beds and the cushions you can remove.'],
];

const SCHEDULE = [
  { when: 'Every day', items: ['Windows closed on high-count days', 'Shoes off at the door', 'Wipe pets’ paws'] },
  { when: 'Every week', items: ['Damp-dust surfaces and sills', 'Vacuum rugs, carpets and upholstery', 'Mop hard floors', 'Wash bedding in hot water'] },
  { when: 'Every month', items: ['Check and change the HVAC filter', 'Wipe vents and return grilles', 'Clean window tracks and blinds'] },
  { when: 'End of the season', items: ['Deep clean: baseboards, fans, vents, blinds, under furniture', 'Wash or vacuum curtains', 'Wipe door frames and thresholds'] },
];

const FAQS: GuideFaq[] = [
  {
    q: 'When is pollen season in Charleston SC?',
    a: 'In the Lowcountry the heaviest pollen usually comes in spring, roughly from late February through April, when pines and oaks release the yellow-green dust that coats cars, porches and window sills. Grass and weed pollen continue later into the year at lower levels. Exact timing changes with the weather each year.',
  },
  {
    q: 'How do I get pollen out of my house?',
    a: 'Stop it at the door first (closed windows on high days, shoes off, pets wiped), change the HVAC filter, then clean top to bottom with damp microfiber: fans and fixtures, blinds and shutters, sills and window tracks, vents, furniture, then vacuum rugs and upholstery and mop hard floors. Wash bedding weekly in hot water while the season lasts.',
  },
  {
    q: 'Should I dust with a dry cloth during pollen season?',
    a: 'No. A dry duster or feather duster lifts pollen back into the air, where it settles again. Use a slightly damp microfiber cloth so the dust stays on the cloth.',
  },
  {
    q: 'When should I book a spring deep clean in the Lowcountry?',
    a: 'Right after the heavy pollen ends, usually late April or May. Cleaning in the middle of the peak works, but the film comes back within days. Many families keep regular bi-weekly cleaning through the season and book the deep clean at the end.',
  },
  {
    q: 'How much does a spring deep clean cost in Charleston?',
    a: `With Star Cleaning SC, a deep clean of a typical 3 bed / 2.5 bath home of 1,500–1,850 sq ft costs ${range(typicalDeep)}, flat rate with supplies included. Every size is on our price page.`,
  },
];

export default function PollenSeasonGuide() {
  const sections = [
    {
      id: 'why',
      title: 'Why pollen gets everywhere in a Lowcountry home',
      body: (
        <>
          <P>
            Spring pollen here is fine enough to get past window seals and door sweeps, and our humidity makes it cling. It settles on
            the flat surfaces nobody looks at every day: window sills and tracks, blinds and plantation shutters, ceiling fan blades,
            air vents, baseboards and the tops of door frames. Then it gets walked into rugs and carpets.
          </P>
          <P>{summerville.deep.paragraphs[0]}</P>
        </>
      ),
    },
    {
      id: 'steps',
      title: 'How to clean pollen out of your home, step by step',
      body: (
        <ol className="space-y-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-star-blue text-xs font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">{title}</h3>
                <p className="mt-1 text-slate-600 text-sm sm:text-base leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'schedule',
      title: 'The pollen season schedule',
      body: (
        <div className="grid gap-4 sm:grid-cols-2">
          {SCHEDULE.map((s) => (
            <div key={s.when} className="rounded-2xl border border-slate-200 p-4">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-2">{s.when}</h3>
              <ul className="space-y-1.5">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'hot-spots',
      title: 'The spots most people miss',
      body: (
        <>
          <P>
            Plantation shutters and blinds hold more pollen than any other surface in the house: see our guide to{' '}
            <Link href="/blog/how-to-clean-plantation-shutters-baseboards-charleston-sc" className={linkCls}>cleaning plantation shutters and baseboards</Link>.
            Screened porches and outdoor furniture collect a thick layer too; rinse them before you sit out, so it does not come
            inside on your clothes.
          </P>
          <P>
            Pollen plus humidity can also leave a stale smell in closed-up rooms. If that happens, our guide on{' '}
            <Link href="/blog/how-to-get-rid-of-musty-smell-house-charleston-sc" className={linkCls}>getting rid of a musty smell</Link>{' '}
            covers the humidity side. Pet owners: the{' '}
            <Link href="/blog/pet-friendly-house-cleaning-guide-charleston-sc" className={linkCls}>pet-friendly cleaning guide</Link>{' '}
            has tips for fur and pollen together.
          </P>
          <p className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-600">
            <Info className="w-4 h-4 text-star-blue shrink-0 mt-0.5" aria-hidden="true" />
            <span>Cleaning lowers the pollen in your home but is not medical treatment. If someone at home has allergies or asthma, ask their doctor what else to do during the season.</span>
          </p>
        </>
      ),
    },
    {
      id: 'what-we-do',
      title: 'What we do in pollen season',
      body: (
        <>
          <P>
            In {summerville.name}, where Star Cleaning SC is based, the regular checklist adds one item each spring:{' '}
            {summerville.checklistExtra.standard.toLowerCase()}. On a deep clean we add:{' '}
            {summerville.checklistExtra.deep.toLowerCase()}.
          </P>
          <P>
            The end of the season is the best time for a deep clean: baseboards, ceiling fans, vents, blinds and under the furniture,
            all at once. A typical 3 bed / 2.5 bath home costs {range(typicalDeep)}; see{' '}
            <Link href="/blog/deep-cleaning-cost-charleston-sc" className={linkCls}>deep cleaning prices by home size</Link> or book
            in your area: <Link href="/deep-cleaning-summerville-sc" className={linkCls}>Summerville</Link>,{' '}
            <Link href="/deep-cleaning-mount-pleasant-sc" className={linkCls}>Mount Pleasant</Link>,{' '}
            <Link href="/deep-cleaning-charleston-sc" className={linkCls}>Charleston</Link>,{' '}
            <Link href="/deep-cleaning-north-charleston-sc" className={linkCls}>North Charleston</Link>.
          </P>
        </>
      ),
    },
  ];

  return (
    <GuidePost
      config={config}
      shortAnswer={
        <p>
          To keep pollen out of a Charleston-area home: keep windows closed on high-pollen days, take shoes off and wipe pets at the
          door, and change the HVAC filter at the start of the season. Then clean <strong>top to bottom with a damp microfiber
          cloth</strong> (fans, blinds, shutters, sills and window tracks, vents), <strong>vacuum</strong> rugs and upholstery and{' '}
          <strong>mop</strong> hard floors, and wash bedding weekly in hot water. Heavy pollen usually runs from late February
          through April; book a <strong>deep clean right after it ends</strong>.
        </p>
      }
      sections={sections}
      faqs={FAQS}
      related={[
        ['/blog/how-to-deep-clean-house-step-by-step-charleston-sc', 'How to deep clean a house, step by step'],
        ['/blog/what-does-house-cleaning-include-charleston-sc', 'What a house cleaning includes, room by room'],
        ['/services/deep-cleaning', 'Deep cleaning service'],
        ['/locations/summerville', 'House cleaning in Summerville, SC'],
        ['/blog/how-often-should-you-have-your-house-cleaned-charleston-sc', 'How often should you have your house cleaned?'],
        ['/reviews', `Star Cleaning SC reviews (${FACTS.rating} stars, ${FACTS.reviewCount} on Google)`],
      ]}
      cta={{ title: 'Let us take the yellow dust.', text: 'Free quote in about a minute. A real person texts or calls you back.', label: 'Get my free quote' }}
    />
  );
}
