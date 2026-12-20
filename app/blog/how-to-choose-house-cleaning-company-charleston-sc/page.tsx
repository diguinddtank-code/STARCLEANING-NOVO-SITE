import React from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import GuidePost, { guideMetadata, P, linkCls, type GuideConfig, type GuideFaq } from '@/components/blog/GuidePost';
import { SIZE_RANGES } from '@/lib/pricing';
import { range, PRICES_PATH } from '@/lib/pricesPage';
import { ATTRIBUTES } from '@/lib/facts';
import { FACTS } from '@/lib/site';

/**
 * Neutral hiring guide. Star Cleaning SC appears as one option, in its own section near the end.
 * Outside facts were read on their sources on 2026-12-20 (listed on the page). Read them again before editing.
 */

const typical = SIZE_RANGES[2];
const READ_ON = 'December 20, 2026';

const config: GuideConfig = {
  slug: 'how-to-choose-house-cleaning-company-charleston-sc',
  title: 'How to Choose a House Cleaning Service in Charleston SC (2026 Guide)',
  h1: ['How to Choose a House Cleaning Service', 'in Charleston, SC'],
  description:
    'A neutral 2026 guide to hiring a house cleaner in Charleston, Mount Pleasant or Summerville: company vs independent cleaner vs app, what it costs here, 10 questions to ask and the red flags.',
  keywords: [
    'how to choose a house cleaning service charleston sc',
    'how to hire a house cleaner',
    'cleaning company vs independent cleaner',
    'house cleaning cost charleston sc',
    'questions to ask a house cleaner',
    'best house cleaning service charleston sc',
  ],
  eyebrow: 'Hiring Guide · Charleston SC',
  intro:
    'The three ways to hire a cleaner here, what each one costs, the questions that separate a safe choice from a risky one, and which option fits which home.',
  crumb: 'How to Choose a Cleaning Service',
  image: '/images/clean-living-room.jpg',
  imageAlt: 'Bright, tidy living room in a Charleston-area home after a professional house cleaning',
  published: '2026-12-14',
  updated: '2026-12-20',
  readMinutes: 8,
};

export const metadata = guideMetadata(config);

const OPTIONS_TABLE: [string, string, string, string][] = [
  ['How the price is set', 'Usually a flat rate by home size and type of clean', 'Usually by the hour', 'Set by each pro, or an upfront price from the app'],
  ['Who answers if something breaks', 'The company and its insurance', 'The cleaner, if insured; otherwise often you', 'The pro first, then the app’s guarantee, within its limits'],
  ['Background checks', 'Ask if every cleaner is checked', 'Ask, and check yourself', 'Thumbtack checks account owners; ask about the person who comes'],
  ['When the cleaner is sick', 'The company sends someone else', 'The visit is usually skipped', 'You book another pro'],
  ['Taxes and paperwork', 'None for you', 'You may be a household employer (IRS rules)', 'None for you'],
  ['Same person each time', 'Ask; many keep the same team', 'Yes, by default', 'Depends on the pro'],
];

const QUESTIONS = [
  ['Are you insured, and can you send me the certificate?', 'If a cleaner breaks something or gets hurt in your home, someone’s insurance has to pay. Ask for the certificate, not just a yes.'],
  ['Is every person who comes background-checked?', 'On marketplaces the check can cover only the account owner. Ask about the person who will actually be in your home.'],
  ['Are your cleaners employees or contractors?', 'Employees of an insured company are covered by its payroll and workers’ compensation. With a contractor or an individual, ask what happens if they get hurt.'],
  ['Will the same people clean my home every time?', 'A regular team learns your home, your pets and your preferences.'],
  ['Is the price a flat rate or by the hour?', 'A flat rate based on your home lets you compare before you book. Hourly means you learn the total after the job.'],
  ['What exactly is included, and what is not?', 'Ask for the room-by-room checklist and the list of what is extra, like the inside of the oven or fridge.'],
  ['Who brings the supplies?', 'Most companies bring everything. Ask whether the products are safe for pets, marble and hardwood.'],
  ['What happens if something is missed?', 'Look for a written guarantee with a time limit, like a free re-clean within 24 hours.'],
  ['What is the cancellation policy?', 'Know how much notice you need to give, and whether there is a fee.'],
  ['What do your recent Google reviews say?', 'Sort by newest. Read a few lower ones and how the company answered.'],
];

const RED_FLAGS = [
  'No proof of insurance.',
  'A firm price over the phone without asking about your home’s size, bathrooms or condition.',
  'A price far below everyone else’s: the difference usually comes out of insurance, pay or time in your home.',
  'Cash only, no invoice.',
  'No written checklist and no guarantee.',
  'Nobody can tell you who is coming.',
  'Asked to pay outside an app you booked through: that can leave you outside its guarantee.',
];

const SOURCES: [string, string][] = [
  ['Care.com: house cleaning cost in Charleston, SC', 'https://www.care.com/cost/house-cleaning/charleston-sc'],
  ['IRS Publication 926, Household Employer’s Tax Guide', 'https://www.irs.gov/publications/p926'],
  ['Thumbtack safety and background checks', 'https://www.thumbtack.com/safety'],
  ['Thumbtack Guarantee', 'https://www.thumbtack.com/guarantee'],
  ['Angi Happiness Guarantee', 'https://www.angi.com/landing/happiness-guarantee'],
  ['Handy home cleaning', 'https://www.handy.com/homecleaning'],
];

const FAQS: GuideFaq[] = [
  {
    q: 'How do I choose a house cleaning service in Charleston SC?',
    a: 'First decide how you want to hire: a cleaning company, an independent cleaner or an app like Thumbtack or Angi. Then ask every option the same questions: proof of insurance, background checks for the person who comes, employees or contractors, the same team each time, flat rate or hourly, the written checklist, the guarantee if something is missed and the cancellation policy. Compare quotes for the same home and the same checklist.',
  },
  {
    q: 'How much does a house cleaner cost in Charleston SC?',
    a: `Independent cleaners listed on Care.com in Charleston start at $20.30 an hour on average (as of December 2026). Companies usually charge a flat rate by home size: for example, Star Cleaning SC charges ${range(typical.biweekly)} per visit bi-weekly for a 1,500–1,850 sq ft home.`,
  },
  {
    q: 'Is it better to hire an independent cleaner or a cleaning company?',
    a: 'An independent cleaner can cost less and you get the same person every time, but you usually carry the risk if they are uninsured or get hurt, there is no backup when they are sick, and the IRS can treat you as a household employer. A company costs more and handles insurance, payroll, backup and a guarantee.',
  },
  {
    q: 'Are Thumbtack and Angi cleaners background-checked?',
    a: 'Thumbtack says new account owners pass a criminal background check, renewed yearly, and that owners answer for their workers. Angi describes its pros as vetted. Ask whether the person who will clean your home was checked.',
  },
  {
    q: 'Do I need to pay taxes if I hire a house cleaner directly?',
    a: 'Possibly. IRS Publication 926 lists housecleaning workers as household workers. If the cleaner is your employee and you pay cash wages above the yearly threshold ($3,100 in 2027), you owe Social Security and Medicare taxes. A cleaner who controls how the work is done is self-employed, not your employee.',
  },
];

export default function ChooseCleaningServiceGuide() {
  const sections = [
    {
      id: 'options',
      title: 'Your three options: company, independent cleaner or app',
      body: (
        <>
          <P>
            In the Charleston area you can hire a cleaning company (local or a national franchise), an independent cleaner who works
            on their own, or book through an app or marketplace such as Thumbtack or Angi. None is right for everyone.
          </P>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-[11px] leading-snug sm:text-sm">
              <caption className="sr-only">Cleaning company, independent cleaner and app compared</caption>
              <thead>
                <tr className="bg-slate-50 text-left text-[11px] font-bold text-slate-600 sm:text-xs">
                  <th scope="col" className="px-1.5 py-2 sm:px-2.5"><span className="sr-only">Question</span></th>
                  <th scope="col" className="px-1.5 py-2 sm:px-2.5">Company</th>
                  <th scope="col" className="px-1.5 py-2 sm:px-2.5">Independent</th>
                  <th scope="col" className="px-1.5 py-2 sm:px-2.5">App</th>
                </tr>
              </thead>
              <tbody>
                {OPTIONS_TABLE.map(([row, a, b, c]) => (
                  <tr key={row} className="border-t border-slate-100 align-top">
                    <th scope="row" className="px-1.5 py-2 text-left font-semibold text-slate-800 sm:px-2.5">{row}</th>
                    <td className="px-1.5 py-2 text-slate-600 sm:px-2.5">{a}</td>
                    <td className="px-1.5 py-2 text-slate-600 sm:px-2.5">{b}</td>
                    <td className="px-1.5 py-2 text-slate-600 sm:px-2.5">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>
            Detailed comparisons:{' '}
            <Link href="/local-vs-franchise-house-cleaning-charleston-sc" className={linkCls}>local company or franchise</Link>,{' '}
            <Link href="/cleaning-company-vs-thumbtack-angi-handy-charleston-sc" className={linkCls}>company or app (Thumbtack, Angi, Handy)</Link> and{' '}
            <Link href="/blog/independent-cleaner-vs-cleaning-company-charleston-sc" className={linkCls}>independent cleaner or company</Link>.
          </P>
        </>
      ),
    },
    {
      id: 'cost',
      title: 'What house cleaning costs in Charleston',
      body: (
        <>
          <P>
            <strong className="text-slate-900">Independent cleaners:</strong> the average starting rate on Care.com in Charleston is
            $20.30 an hour, as of December 2026. Hours depend on the size and condition of the home, and supplies may or may not be
            included.
          </P>
          <P>
            <strong className="text-slate-900">Companies:</strong> most quote a flat rate by home size and type of clean, and some
            publish it. As one example, Star Cleaning SC charges {range(typical.biweekly)} per visit bi-weekly for a 1,500–1,850 sq ft
            home and {range(typical.options[0].deep)} for a deep clean of a 3 bed / 2.5 bath home of that size (
            <Link href={PRICES_PATH} className={linkCls}>all sizes</Link>). The national franchises we checked give prices by quote or
            in-home estimate.
          </P>
          <P>
            To compare fairly, send every option the same details: square feet, bedrooms, bathrooms, pets, how often and when it was
            last cleaned well.
          </P>
        </>
      ),
    },
    {
      id: 'questions',
      title: '10 questions to ask before you hire',
      body: (
        <ol className="space-y-4">
          {QUESTIONS.map(([q, why], i) => (
            <li key={q} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-star-blue text-xs font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">{q}</h3>
                <p className="mt-1 text-slate-600 text-sm sm:text-base leading-relaxed">{why}</p>
              </div>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'red-flags',
      title: 'Red flags: when to walk away',
      body: (
        <ul className="space-y-2.5">
          {RED_FLAGS.map((r) => (
            <li key={r} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'which',
      title: 'Which option fits your home?',
      body: (
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['An independent cleaner', 'You want the lowest hourly price and one person you know, you are fine handling insurance and taxes, and a skipped visit when they are sick is not a problem.'],
            ['An app or marketplace', 'You need a one-time job soon, want to compare several pros in one place, and will book and pay inside the app so its guarantee applies.'],
            ['A cleaning company', 'You want a regular plan with the same team, one place that answers for insurance, backup and re-cleans, and a price you can check before you book.'],
          ].map(([t, x]) => (
            <div key={t} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">{t}</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{x}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'star',
      title: 'Where Star Cleaning SC fits',
      body: (
        <>
          <P>
            We are one of the local companies, so here are our own answers to the questions above. Compare them with anyone else you
            are considering.
          </P>
          <ul className="space-y-2">
            {ATTRIBUTES.filter((a) => ['insurance', 'team', 'same-team', 'price', 'guarantee', 'cancellation', 'supplies', 'languages'].includes(a.key)).map((a) => (
              <li key={a.key} className="flex items-start gap-2 text-sm sm:text-base text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{a.sentence}</span>
              </li>
            ))}
          </ul>
          <P>
            Reviews: <Link href="/reviews" className={linkCls}>{FACTS.rating} stars from {FACTS.reviewCount} Google reviews</Link>.
          </P>
        </>
      ),
    },
    {
      id: 'sources',
      title: 'Sources',
      body: (
        <>
          <P>Outside facts on this page were read on their sources on {READ_ON}. Terms change: check them before you book.</P>
          <ul className="space-y-1.5 text-sm">
            {SOURCES.map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-star-blue font-semibold hover:underline">{label}</a>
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
          In Charleston you can hire a <strong>cleaning company</strong>, an <strong>independent cleaner</strong> or book through an{' '}
          <strong>app</strong> like Thumbtack or Angi. Independent cleaners here start around <strong>$20.30 an hour</strong> on
          average (Care.com, December 2026); companies usually charge a <strong>flat rate by home size</strong>. Whichever you pick,
          ask for proof of insurance, a background check on the person who actually comes, who covers when they are sick, the written
          checklist, the guarantee if something is missed and the cancellation policy.
        </p>
      }
      sections={sections}
      faqs={FAQS}
      related={[
        ['/best-house-cleaning-charleston-sc', 'Best house cleaning in Charleston: how to compare'],
        ['/best-house-cleaning-summerville-sc', 'Best house cleaning in Summerville'],
        ['/best-house-cleaning-mount-pleasant-sc', 'Best house cleaning in Mount Pleasant'],
        ['/blog/what-does-house-cleaning-include-charleston-sc', 'What a house cleaning includes, room by room'],
        ['/blog/what-happens-behind-the-scenes-house-cleaning-charleston-sc', 'What happens behind the scenes of your house cleaning'],
        [PRICES_PATH, 'House cleaning prices in Charleston by home size'],
      ]}
      cta={{ title: 'Ask us all ten.', text: 'Free quote in about a minute. A real person texts or calls you back.', label: 'Get my free quote' }}
    />
  );
}
