import React from 'react';
import Link from 'next/link';
import { CheckCircle2, MinusCircle } from 'lucide-react';
import GuidePost, { guideMetadata, H2, P, linkCls, type GuideConfig, type GuideFaq } from '@/components/blog/GuidePost';
import { SIZE_RANGES } from '@/lib/pricing';
import { range, PRICES_PATH } from '@/lib/pricesPage';
import { servicesData } from '@/lib/servicesData';
import { locationsData, LOCATION_ORDER, inPlace } from '@/lib/locationsData';
import { FACTS } from '@/lib/site';

/** Every price on this page comes from lib/pricing.ts (the same sheet the CRM uses), so it cannot drift. */

const deep = servicesData['deep-cleaning'];
const typical = SIZE_RANGES[2]; // 1,500–1,850 sq ft
const typicalHome = typical.options[0]; // 3 bed / 2.5 bath
const small = SIZE_RANGES[0].options[0];
const large = SIZE_RANGES[5].options[0];
const ROWS = SIZE_RANGES.slice(0, 9).flatMap((r) =>
  r.options.map((o) => ({ size: r.label, home: `${o.beds} bed / ${o.baths} bath`, deep: o.deep, move: o.move })),
);

const config: GuideConfig = {
  slug: 'deep-cleaning-cost-charleston-sc',
  title: 'How Much Does a Deep Cleaning Cost in Charleston SC? (2026 Prices)',
  h1: ['How Much Does a Deep Cleaning Cost', 'in Charleston SC? (2026 Prices)'],
  description: `Real 2026 deep cleaning prices in Charleston, Summerville and Mount Pleasant by home size: ${range(typicalHome.deep)} for a typical 3 bed / 2.5 bath home. What is included, how long it takes and how it compares to regular and move-out cleaning.`,
  keywords: [
    'deep cleaning cost charleston sc',
    'how much is a deep clean charleston',
    'deep house cleaning prices summerville sc',
    'deep cleaning mount pleasant sc cost',
    'one-time deep cleaning price',
    'initial deep clean cost',
  ],
  eyebrow: 'Price Guide · Charleston SC',
  intro:
    'Flat-rate deep cleaning prices for every home size, from a Lowcountry cleaning company that publishes its own numbers. Plus what you get for the price and when a deep clean is worth it.',
  crumb: 'Deep Cleaning Cost',
  image: deep.heroImage.src,
  imageAlt: 'Professional deep cleaning of a kitchen in a Charleston-area home',
  published: '2026-12-14',
  readMinutes: 6,
};

export const metadata = guideMetadata(config);

const th = 'px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50 text-left';
const td = 'px-3 py-2.5 text-sm text-slate-700 border-t border-slate-100';

const FAQS: GuideFaq[] = [
  {
    q: 'How much does a deep cleaning cost in Charleston SC?',
    a: `With Star Cleaning SC, a deep clean costs ${range(small.deep)} for a 1 bed / 1 bath home up to 1,200 sq ft, ${range(typicalHome.deep)} for a typical 3 bed / 2.5 bath home of 1,500–1,850 sq ft, and ${range(large.deep)} for a 4 bed / 3 bath home of 2,601–3,000 sq ft. It is a flat rate by home size, not by the hour, and supplies are included.`,
  },
  {
    q: 'Is a one-time deep clean more expensive than the first clean of a recurring plan?',
    a: 'No. At Star Cleaning SC the one-time deep clean and the Initial Deep Clean that starts a weekly, bi-weekly or monthly plan cost the same. After that first visit, recurring visits are priced per visit by square footage.',
  },
  {
    q: 'Why does a deep clean cost more than a regular cleaning?',
    a: 'It takes two to three times longer. On top of the regular checklist, the team hand-wipes baseboards, door frames and sills, scrubs grout and hard-water buildup, dusts ceiling fans, vents and blinds, and cleans under light furniture.',
  },
  {
    q: 'Is a move-out cleaning the same price as a deep clean?',
    a: `No. A move-in or move-out clean is done in an empty home and adds the inside of every cabinet and drawer, the refrigerator, freezer and oven, so it costs more: ${range(typicalHome.move)} for the same 3 bed / 2.5 bath home.`,
  },
  {
    q: 'Do you charge by the hour for deep cleaning?',
    a: 'No. The price is set before the visit by square footage, bedrooms and bathrooms. It does not go up if the clean takes longer than planned.',
  },
  {
    q: 'How often should I get a deep clean?',
    a: 'Once to start, then once or twice a year on top of regular cleaning. Many Lowcountry homes book one after pollen season in spring and one before the holidays.',
  },
];

export default function DeepCleaningCostGuide() {
  const sections = [
    {
      id: 'prices',
      title: 'Deep cleaning prices by home size',
      body: (
        <>
          <P>
            Prices are a flat rate per visit and include all supplies. The exact price depends on the condition of the home and is
            confirmed with you before the visit. Homes over 5,000 sq ft are priced after a free walkthrough.
          </P>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse">
              <caption className="sr-only">Star Cleaning SC deep cleaning prices by home size, in US dollars</caption>
              <thead>
                <tr>
                  <th scope="col" className={th}>Home</th>
                  <th scope="col" className={`${th} text-right`}>Deep clean</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={`${r.size}-${r.home}`}>
                    <th scope="row" className={`${td} font-semibold text-left`}>
                      {r.home}
                      <span className="block text-xs font-medium text-slate-500">{r.size}</span>
                    </th>
                    <td className={`${td} text-right font-bold text-slate-900 whitespace-nowrap`}>{range(r.deep)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>
            Every size, with weekly, bi-weekly and monthly prices, is on our{' '}
            <Link href={PRICES_PATH} className={linkCls}>house cleaning price page</Link>.
          </P>
        </>
      ),
    },
    {
      id: 'compare',
      title: 'Deep clean vs. regular clean vs. move-out: the price difference',
      body: (
        <>
          <P>For the most common home in the area, a 3 bed / 2.5 bath of 1,500–1,850 sq ft:</P>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['Regular clean, bi-weekly', `${range(typical.biweekly)} / visit`, 'Keeps a clean home clean: kitchen, baths, dusting, floors.'],
              ['Deep clean', range(typicalHome.deep), 'The reset: baseboards, grout, fans, vents, blinds, under light furniture.'],
              ['Move-in / move-out', range(typicalHome.move), 'Empty home: inside cabinets, drawers, fridge, freezer and oven.'],
            ].map(([label, price, text]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
                <p className="mt-1 text-xl font-black text-slate-900">{price}</p>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <P>
            Not sure which one you need? Our{' '}
            <Link href="/blog/deep-cleaning-vs-standard-cleaning-north-charleston" className={linkCls}>deep vs. standard cleaning guide</Link>{' '}
            walks through it.
          </P>
        </>
      ),
    },
    {
      id: 'included',
      title: 'What you get for the price',
      body: (
        <>
          <P>{deep.quickAnswer}</P>
          <div className="grid gap-4 sm:grid-cols-3">
            {deep.checklist.map((room) => (
              <div key={room.room} className="rounded-2xl border border-slate-200 p-4">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-2">{room.room}</h3>
                <ul className="space-y-1.5">
                  {room.items.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-2">Not included in a deep clean</h3>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {deep.notIncluded.map((it) => (
                <li key={it} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                  <MinusCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </>
      ),
    },
    {
      id: 'what-changes-the-price',
      title: 'What changes the price of a deep clean',
      body: (
        <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
          {[
            ['Square footage', 'the biggest factor: more floor, more baseboards, more windows.'],
            ['Bedrooms and bathrooms', 'bathrooms take the longest, so a 4 bath home costs more than a 2 bath home of the same size.'],
            ['Condition', 'heavy buildup, a long gap since the last clean or a recent renovation can put the price at the top of the range or above it.'],
            ['Pets', 'more hair on floors, furniture and vents means more time.'],
            ['Extras', 'inside the oven or refrigerator can be added on request.'],
          ].map(([k, v]) => (
            <li key={k} className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-star-blue shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong className="text-slate-900">{k}:</strong> {v}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'worth-it',
      title: 'When a deep clean is worth it',
      body: (
        <>
          <P>
            A deep clean is worth booking when regular cleaning no longer makes the home feel clean: before starting recurring service,
            after a long gap, after pollen season, before guests or the holidays, before listing a home for sale, or after a renovation
            (for heavy construction dust, see{' '}
            <Link href="/services/post-construction-cleaning" className={linkCls}>post-construction cleaning</Link>).
          </P>
          <P>
            If you start a recurring plan, the deep clean is the first visit and every visit after it is faster and cheaper. If you only
            want it once, the price is the same and there is no commitment.
          </P>
        </>
      ),
    },
    {
      id: 'by-area',
      title: 'Deep cleaning across the Charleston area',
      body: (
        <>
          <P>Same prices in every town we serve. Each area page covers the local extras, like pollen, marsh sand or historic trim.</P>
          <ul className="grid gap-2 sm:grid-cols-2 text-sm sm:text-base">
            {LOCATION_ORDER.map((s) => (
              <li key={s}>
                <Link href={`/deep-cleaning-${s}-sc`} className="text-star-blue font-semibold hover:underline">
                  Deep cleaning {inPlace(locationsData[s])}, SC
                </Link>
              </li>
            ))}
          </ul>
        </>
      ),
    },
  ];

  return (
    <GuidePost
      config={config}
      shortAnswer={
        <p>
          A deep cleaning in the Charleston area costs <strong>{range(typicalHome.deep)}</strong> for a typical 3 bed / 2.5 bath home
          of 1,500–1,850 sq ft with Star Cleaning SC, from <strong>{range(small.deep)}</strong> for a small 1 bed / 1 bath home up to{' '}
          <strong>{range(large.deep)}</strong> for a 4 bed / 3 bath home of 2,601–3,000 sq ft. It is a flat rate, supplies included,
          and the one-time price is the same as the first deep clean of a recurring plan. A move-out clean costs more because it adds
          inside cabinets and appliances.
        </p>
      }
      sections={sections}
      faqs={FAQS}
      related={[
        [PRICES_PATH, 'House cleaning prices in Charleston SC: every size and plan'],
        ['/services/deep-cleaning', 'Deep cleaning service: full checklist'],
        ['/blog/how-to-deep-clean-house-step-by-step-charleston-sc', 'How to deep clean a house, step by step'],
        ['/blog/how-much-does-house-cleaning-cost-in-charleston-sc', 'How much does house cleaning cost in Charleston?'],
        ['/blog/how-long-does-house-cleaning-take-charleston-sc', 'How long does a house cleaning take?'],
        ['/reviews', `Star Cleaning SC reviews (${FACTS.rating} stars, ${FACTS.reviewCount} on Google)`],
      ]}
      cta={{ title: 'Get your exact deep clean price.', text: 'Free quote in about a minute. A real person texts or calls you back.', label: 'Get my free quote' }}
    />
  );
}
