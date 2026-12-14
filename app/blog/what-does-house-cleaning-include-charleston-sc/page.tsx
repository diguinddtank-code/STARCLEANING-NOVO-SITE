import React from 'react';
import Link from 'next/link';
import { Check, X, CheckCircle2, MinusCircle } from 'lucide-react';
import GuidePost, { guideMetadata, P, linkCls, type GuideConfig, type GuideFaq } from '@/components/blog/GuidePost';
import { servicesData } from '@/lib/servicesData';
import { SIZE_RANGES } from '@/lib/pricing';
import { range, PRICES_PATH } from '@/lib/pricesPage';
import { FACTS } from '@/lib/site';

/** The checklists come from lib/servicesData.ts, the same lists the service pages show. */

const regular = servicesData['residential-cleaning'];
const deep = servicesData['deep-cleaning'];
const move = servicesData['move-in-move-out-cleaning'];
const typical = SIZE_RANGES[2];

const config: GuideConfig = {
  slug: 'what-does-house-cleaning-include-charleston-sc',
  title: 'What Does a House Cleaning Include? Room-by-Room Checklist (Charleston SC)',
  h1: ['What Does a House Cleaning Include?', 'The Room-by-Room Checklist'],
  description:
    'Exactly what a professional house cleaning includes in Charleston, Summerville and Mount Pleasant: the room-by-room checklist for a regular clean, what a deep clean and a move-out clean add, and what is not included.',
  keywords: [
    'what does a house cleaning include',
    'house cleaning checklist charleston sc',
    'what do house cleaners do',
    'standard cleaning vs deep cleaning checklist',
    'maid service checklist summerville sc',
    'what is included in a move out cleaning',
  ],
  eyebrow: 'Checklist · Charleston SC',
  intro:
    'The real checklist our teams follow in every room, side by side with what a deep clean and a move-out clean add. So you know what you are paying for before you book.',
  crumb: 'What a House Cleaning Includes',
  image: '/images/clean-bedroom-after.jpg',
  imageAlt: 'Freshly cleaned bedroom with a made bed in a Charleston-area home',
  published: '2026-12-14',
  readMinutes: 6,
};

export const metadata = guideMetadata(config);

type Mark = 'yes' | 'no' | 'request';
const COMPARE: [string, Mark, Mark, Mark][] = [
  ['Counters, sinks and appliance fronts', 'yes', 'yes', 'yes'],
  ['Toilets, showers, tubs and mirrors', 'yes', 'yes', 'yes'],
  ['Dusting, vacuuming and mopping', 'yes', 'yes', 'yes'],
  ['Hand-wiped baseboards, door frames and sills', 'no', 'yes', 'yes'],
  ['Scrubbed grout and hard-water buildup', 'no', 'yes', 'yes'],
  ['Ceiling fans, light fixtures and air vents', 'no', 'yes', 'yes'],
  ['Inside cabinets and drawers', 'no', 'no', 'yes'],
  ['Inside the refrigerator and oven', 'no', 'request', 'yes'],
];

function MarkCell({ m }: { m: Mark }) {
  if (m === 'yes') return <Check className="mx-auto w-5 h-5 text-emerald-600" aria-label="Included" />;
  if (m === 'request') return <span className="text-xs font-bold text-amber-700">On request</span>;
  return <X className="mx-auto w-5 h-5 text-slate-300" aria-label="Not included" />;
}

function RoomList({ rooms }: { rooms: { room: string; items: string[] }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {rooms.map((room) => (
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
  );
}

const FAQS: GuideFaq[] = [
  {
    q: 'What does a standard house cleaning include?',
    a: 'A standard (regular) house cleaning covers the kitchen, bathrooms, bedrooms and living areas: counters, backsplashes and the sink, the outside of the fridge, oven and dishwasher, the inside and outside of the microwave, cabinet fronts, toilets, showers, tubs and glass doors, mirrors and vanities, dusting of reachable surfaces, emptying trash, vacuuming carpets and stairs, mopping hard floors, and making beds when fresh linens are left out.',
  },
  {
    q: 'What does a deep cleaning include that a regular cleaning does not?',
    a: 'A deep clean adds hand-wiped baseboards, door frames and window sills, scrubbed grout, hard-water and soap-scum removal, ceiling fans, light fixtures and air vents, blinds and shutters, cleaning under light furniture, cabinet exteriors degreased by hand and the inside of the microwave and oven glass. The inside of the refrigerator can be added on request.',
  },
  {
    q: 'Do house cleaners clean inside the fridge and oven?',
    a: 'Not on a regular visit. Inside the refrigerator or oven can be added to a deep clean on request, and both are always included in a move-in or move-out clean.',
  },
  {
    q: 'What do house cleaners not clean?',
    a: 'Professional cleaners usually do not shampoo carpets, wash exterior windows or anything that needs a high ladder, move heavy furniture or appliances, remediate mold or clean biohazards. Our guide to what house cleaners will not clean explains why.',
  },
  {
    q: 'Do I need to be home during the cleaning?',
    a: 'No. Most clients give us a spare key, garage code or lockbox access, then go to work or run errands and come back to a clean house. Every team member is background-checked.',
  },
  {
    q: 'Can I change what is on the checklist?',
    a: 'Yes. Tell us your priorities when you book, for example extra time in the kitchen or skipping a room, and we note them for your team.',
  },
];

export default function WhatHouseCleaningIncludesGuide() {
  const sections = [
    {
      id: 'regular',
      title: 'What a regular house cleaning includes, room by room',
      body: (
        <>
          <P>
            This is the checklist for a weekly, bi-weekly or monthly visit. It keeps a home that is already clean in that state. We
            bring all supplies, and anything missed is re-cleaned free within 24 hours.
          </P>
          <RoomList rooms={regular.checklist} />
        </>
      ),
    },
    {
      id: 'compare',
      title: 'Regular vs. deep vs. move-out: side by side',
      body: (
        <>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-xs sm:text-sm">
              <caption className="sr-only">What a regular, deep and move-out cleaning include</caption>
              <thead>
                <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th scope="col" className="px-2.5 sm:px-3 py-2.5 text-left">Task</th>
                  <th scope="col" className="px-1 sm:px-2 py-2.5 text-center">Regular</th>
                  <th scope="col" className="px-1 sm:px-2 py-2.5 text-center">Deep</th>
                  <th scope="col" className="px-1 sm:px-2 py-2.5 text-center">Move-out</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([task, r, d, m]) => (
                  <tr key={task} className="border-t border-slate-100">
                    <th scope="row" className="px-2.5 sm:px-3 py-2.5 text-left font-medium text-slate-700">{task}</th>
                    <td className="px-1 sm:px-2 py-2.5 text-center"><MarkCell m={r} /></td>
                    <td className="px-1 sm:px-2 py-2.5 text-center"><MarkCell m={d} /></td>
                    <td className="px-1 sm:px-2 py-2.5 text-center"><MarkCell m={m} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>
            The move-out column assumes an empty home. For the reasoning behind each level, see{' '}
            <Link href="/blog/deep-cleaning-vs-standard-cleaning-north-charleston" className={linkCls}>deep vs. standard cleaning</Link>.
          </P>
        </>
      ),
    },
    {
      id: 'deep',
      title: 'What a deep clean adds',
      body: (
        <>
          <P>
            A deep clean is the reset: everything in a regular visit plus the detail work. It is the first visit of every recurring
            plan, and it takes two to three times longer.
          </P>
          <RoomList rooms={deep.checklist} />
          <P>
            Full details on the <Link href="/services/deep-cleaning" className={linkCls}>deep cleaning page</Link>, and prices by home
            size in <Link href="/blog/deep-cleaning-cost-charleston-sc" className={linkCls}>how much a deep clean costs</Link>.
          </P>
        </>
      ),
    },
    {
      id: 'move-out',
      title: 'What a move-in or move-out clean adds',
      body: (
        <>
          <P>
            Moving cleans are done in an empty home, so the team can reach inside every cabinet, drawer and appliance.
          </P>
          <RoomList rooms={move.checklist} />
          <P>
            Renting? Use our{' '}
            <Link href="/blog/move-out-cleaning-checklist-security-deposit-charleston-sc" className={linkCls}>security deposit checklist</Link>{' '}
            or see the <Link href="/services/move-in-move-out-cleaning" className={linkCls}>move-in / move-out service</Link>.
          </P>
        </>
      ),
    },
    {
      id: 'not-included',
      title: 'What is not included',
      body: (
        <>
          <ul className="grid gap-2 sm:grid-cols-2">
            {Array.from(new Set([...regular.notIncluded, ...deep.notIncluded])).map((it) => (
              <li key={it} className="flex items-start gap-2 text-sm sm:text-base text-slate-600">
                <MinusCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                {it}
              </li>
            ))}
          </ul>
          <P>
            Why these are left out, and who to call for them:{' '}
            <Link href="/blog/what-house-cleaners-will-not-clean-charleston-sc" className={linkCls}>what house cleaners will not clean</Link>.
          </P>
        </>
      ),
    },
    {
      id: 'lowcountry',
      title: 'The Lowcountry extras',
      body: (
        <P>
          Homes here have their own problems, and every Star Cleaning SC area page adds a local item to the checklist: pine pollen on
          sills and vents in Summerville, marsh sand by the door on the islands, historic trim and heart-pine floors downtown. See{' '}
          <Link href="/locations/summerville" className={linkCls}>Summerville</Link>,{' '}
          <Link href="/locations/mount-pleasant" className={linkCls}>Mount Pleasant</Link> and{' '}
          <Link href="/locations/charleston" className={linkCls}>Charleston</Link>, and our guides on{' '}
          <Link href="/blog/how-to-remove-hard-water-stains-shower-glass-grout-charleston-sc" className={linkCls}>hard water</Link> and{' '}
          <Link href="/blog/how-to-get-rid-of-musty-smell-house-charleston-sc" className={linkCls}>humidity and musty smells</Link>.
        </P>
      ),
    },
    {
      id: 'cost-and-time',
      title: 'How long it takes and what it costs',
      body: (
        <P>
          A regular clean of a typical 1,500–1,850 sq ft home costs {range(typical.biweekly)} per visit bi-weekly with Star Cleaning
          SC; a deep clean of a 3 bed / 2.5 bath home of that size costs {range(typical.options[0].deep)}. Every size is on our{' '}
          <Link href={PRICES_PATH} className={linkCls}>price page</Link>, and times by home size are in{' '}
          <Link href="/blog/how-long-does-house-cleaning-take-charleston-sc" className={linkCls}>how long a house cleaning takes</Link>.
          To get the most out of each visit, take 15 minutes to{' '}
          <Link href="/blog/how-to-prepare-for-house-cleaners-checklist-charleston-sc" className={linkCls}>prepare for your cleaners</Link>.
        </P>
      ),
    },
  ];

  return (
    <GuidePost
      config={config}
      shortAnswer={
        <p>
          A regular house cleaning includes the <strong>kitchen</strong> (counters, sink, appliance fronts, microwave, cabinet fronts),
          the <strong>bathrooms</strong> (toilets, showers, tubs, glass, mirrors, vanities) and the <strong>bedrooms and living
          areas</strong> (dusting, trash, vacuuming, mopping, making beds). A <strong>deep clean</strong> adds baseboards, door frames,
          grout, hard water, ceiling fans, vents and blinds. A <strong>move-out clean</strong> adds the inside of cabinets, drawers,
          fridge and oven in an empty home. Carpet shampooing, exterior windows and heavy furniture are not included.
        </p>
      }
      sections={sections}
      faqs={FAQS}
      related={[
        ['/services/residential-cleaning', 'Recurring house cleaning: weekly, bi-weekly, monthly'],
        ['/blog/what-house-cleaners-will-not-clean-charleston-sc', 'What house cleaners will not clean'],
        ['/blog/how-to-choose-house-cleaning-company-charleston-sc', 'How to choose a house cleaning company: 10 questions'],
        ['/blog/do-house-cleaners-bring-their-own-supplies-charleston-sc', 'Do house cleaners bring their own supplies?'],
        ['/blog/how-often-should-you-have-your-house-cleaned-charleston-sc', 'How often should you have your house cleaned?'],
        ['/reviews', `Star Cleaning SC reviews (${FACTS.rating} stars, ${FACTS.reviewCount} on Google)`],
      ]}
      cta={{ title: 'Want this checklist in your home?', text: 'Free quote in about a minute. A real person texts or calls you back.', label: 'Get my free quote' }}
    />
  );
}
