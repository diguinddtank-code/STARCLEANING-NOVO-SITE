import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import GuidePost, { guideMetadata, P, linkCls, type GuideConfig, type GuideFaq } from '@/components/blog/GuidePost';
import { SIZE_RANGES } from '@/lib/pricing';
import { range, span, PRICES_PATH } from '@/lib/pricesPage';
import { FACTS } from '@/lib/site';

/**
 * Hourly figures are other people's, read on the pages in SOURCES on 2026-12-27. Update CHECKED and the
 * numbers together. Star Cleaning SC does not charge by the hour; our prices come from lib/pricing.ts.
 */
const CHECKED = 'December 2026';
const CARE = 'https://www.care.com/cost/house-cleaning/';
const CITIES: { name: string; slug: string; low: number; high: number }[] = [
  { name: 'Charleston', slug: 'charleston-sc', low: 20.28, high: 24.88 },
  { name: 'Mount Pleasant', slug: 'mount-pleasant-sc', low: 25.31, high: 30.63 },
  { name: 'Summerville', slug: 'summerville-sc', low: 21.95, high: 24.02 },
  { name: 'North Charleston', slug: 'north-charleston-sc', low: 22.1, high: 26.57 },
  { name: 'Goose Creek', slug: 'goose-creek-sc', low: 23.67, high: 27.0 },
];
const COMPANY = { low: 35, high: 60 };
const chs = CITIES[0];
const usd = (n: number) => `$${n.toFixed(2)}`;
const hours = (h: number, low: number, high: number) => `$${Math.round(low * h)} to $${Math.round(high * h)}`;
const typical = SIZE_RANGES[2]; // 1,500 to 1,850 sq ft

const config: GuideConfig = {
  slug: 'house-cleaner-hourly-rate-charleston-sc',
  title: 'House Cleaner Hourly Rate in Charleston, SC: What 3 Hours Costs',
  h1: ['House cleaner hourly rates', 'in Charleston, SC.'],
  description: `Independent house cleaners in Charleston list about ${usd(chs.low)} to ${usd(chs.high)} an hour on Care.com. See rates by city, what 3 hours costs and if $50 is too much.`,
  keywords: [
    'house cleaner hourly rate charleston sc',
    'how much to pay a house cleaner per hour',
    'how much do house cleaners charge per hour in south carolina',
    'how much to pay a cleaner for 3 hours',
    'is 50 an hour too much for a house cleaner',
  ],
  eyebrow: 'Price guide · Charleston area',
  intro:
    'What cleaners in the Charleston area ask for by the hour, city by city, what a three-hour visit adds up to, and what the hourly number leaves out.',
  crumb: 'House cleaner hourly rate',
  image: '/images/team2.png',
  imageAlt: 'Two Star Cleaning SC team members making a bed in a client’s home',
  published: '2026-12-27',
  readMinutes: 5,
  places: 'Charleston, Mount Pleasant, Summerville & Goose Creek',
};

export const metadata = guideMetadata(config);

const FAQS: GuideFaq[] = [
  {
    q: 'How much do house cleaners charge per hour in Charleston, SC?',
    a: `Independent cleaners on Care.com list an average of ${usd(chs.low)} an hour to start and ${usd(chs.high)} at the top in Charleston (${CHECKED}). Cleaning companies that bill by the hour charge more, because the rate also pays for insurance, payroll taxes, products and equipment. Many companies, Star Cleaning SC included, charge a flat price per visit instead.`,
  },
  {
    q: 'How much should I pay a cleaner for 3 hours?',
    a: `At the Care.com averages for Charleston, three hours from one independent cleaner comes to about ${hours(3, chs.low, chs.high)}. In Mount Pleasant it is about ${hours(3, CITIES[1].low, CITIES[1].high)}. Check whether products, equipment and tip are included, and what happens if the work is not finished in three hours.`,
  },
  {
    q: 'Is $50 an hour too much for a house cleaner?',
    a: `For one independent cleaner in Charleston, yes, it is about twice the top average on Care.com (${usd(chs.high)}). For an insured company it is within the range one local company published for South Carolina, $${COMPANY.low} to $${COMPANY.high} per cleaner per hour. Ask if the rate is per cleaner or for the whole team, because two cleaners at $50 cost $100 an hour.`,
  },
  {
    q: 'Is it better to pay a house cleaner by the hour or a flat rate?',
    a: 'By the hour works for a short, specific list of tasks. A flat rate is easier for regular cleaning of the whole home: you know the cost before the visit, and a slow day does not cost you more.',
  },
  {
    q: 'Does Star Cleaning SC charge by the hour?',
    a: `No. The price is flat per visit, set by the size of the home and the type of clean. A home of 1,500 to 1,850 sq ft costs ${range(typical.biweekly)} per visit bi-weekly, with supplies included. It does not go up if the visit takes longer.`,
  },
];

const ext = { target: '_blank', rel: 'noopener nofollow', className: linkCls };
const th = 'px-3 py-2.5 text-xs font-bold text-slate-600 bg-slate-50 text-left';
const td = 'px-3 py-2.5 text-sm text-slate-700 border-t border-slate-100 tabular-nums';

const sections = [
  {
    id: 'by-city',
    title: 'Hourly rates by city',
    body: (
      <>
        <P>
          Care.com publishes the average starting rate and the average top rate that cleaners list in each city. These are independent
          cleaners setting their own price, not companies.
        </P>
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full border-collapse">
            <caption className="sr-only">Average hourly rates listed by independent house cleaners, by city</caption>
            <thead>
              <tr>
                <th scope="col" className={th}>City</th>
                <th scope="col" className={th}>Per hour</th>
                <th scope="col" className={th}>3-hour visit</th>
              </tr>
            </thead>
            <tbody>
              {CITIES.map((c) => (
                <tr key={c.slug}>
                  <th scope="row" className={`${td} text-left font-semibold`}>
                    <a href={`${CARE}${c.slug}`} {...ext}>{c.name}</a>
                  </th>
                  <td className={td}>{usd(c.low)} to {usd(c.high)}</td>
                  <td className={`${td} font-bold text-slate-900`}>{hours(3, c.low, c.high)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          Source: Care.com, rates reported by cleaners listed there, read in {CHECKED}. The 3-hour column is our multiplication.
        </p>
      </>
    ),
  },
  {
    id: 'fifty-an-hour',
    title: 'Is $50 an hour too much?',
    body: (
      <>
        <P>
          It depends on who sends the bill. For one independent cleaner in Charleston, $50 is about twice the top average on Care.com. For a
          company, it is normal: one local company’s{' '}
          <a href="https://harborhomecleaners.com/blog/how-much-do-house-cleaners-charge-per-hour-sc" {...ext}>published guide</a> puts
          South Carolina companies at ${COMPANY.low} to ${COMPANY.high} per cleaner per hour (December 2025).
        </P>
        <P>
          The question to ask is <strong>per cleaner, or for the team?</strong> Two cleaners for two hours at $50 each is $200, not $100.
        </P>
      </>
    ),
  },
  {
    id: 'what-it-leaves-out',
    title: 'What the hourly number leaves out',
    body: (
      <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
        {[
          ['Products and equipment', 'ask who brings the vacuum and the products. With an independent cleaner it is often you.'],
          ['Insurance', 'ask for proof. Without it, a broken countertop or an injury in your home becomes your problem.'],
          ['Extra time', 'three hours is an estimate. If the bathrooms take longer, either the bill grows or the list does not get finished.'],
          ['A backup', 'if one person is sick, the visit is usually canceled.'],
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
    id: 'taxes',
    title: 'When you become the employer',
    body: (
      <>
        <P>
          This one surprises people. If you control what the cleaner does and how they do it, the IRS can treat them as your household employee.
          For 2027, once you pay one household employee <strong>$3,100 or more in cash wages</strong>, you generally have to withhold and
          pay Social Security and Medicare tax (<a href="https://www.irs.gov/taxtopics/tc756" {...ext}>IRS Topic 756</a>).
        </P>
        <P>
          At $75 a visit every other week, that is about $1,950 a year. Weekly, it is about $3,900, over the line. A cleaner who runs their
          own business, or a cleaning company, handles their own taxes. If you are not sure which case is yours, ask a tax professional.
        </P>
      </>
    ),
  },
  {
    id: 'flat-rate',
    title: 'What a flat price looks like',
    body: (
      <>
        <P>
          Star Cleaning SC does not bill by the hour. The price is set by the size of the home before the first visit, and it includes the
          team, the products, the equipment and {FACTS.insurance} insurance.
        </P>
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full border-collapse">
            <caption className="sr-only">Star Cleaning SC flat prices per visit by home size</caption>
            <thead>
              <tr>
                <th scope="col" className={th}>Home size</th>
                <th scope="col" className={th}>Weekly</th>
                <th scope="col" className={th}>Bi-weekly</th>
                <th scope="col" className={th}>Deep clean</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_RANGES.slice(0, 6).map((r, i) => (
                <tr key={r.label}>
                  <th scope="row" className={`${td} text-left font-semibold`}>{r.label}</th>
                  <td className={td}>{range(r.weekly)}</td>
                  <td className={td}>{range(r.biweekly)}</td>
                  <td className={td}>{span('deep', i, i)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P>
          Larger homes, monthly visits and move-out cleans are on the <Link href={PRICES_PATH} className={linkCls}>full price page</Link>.
          Every recurring plan starts with a deep clean, so the first visit costs more than the next ones.
        </P>
      </>
    ),
  },
  {
    id: 'which-one',
    title: 'Which one should you choose?',
    body: (
      <P>
        If you want the lowest price and you are fine managing the person, the products and the schedule yourself, an independent cleaner by
        the hour can be a good deal. If you want a fixed cost, insurance and a visit that happens even when someone is sick, a company with a
        flat rate fits better. Our guide on{' '}
        <Link href="/blog/independent-cleaner-vs-cleaning-company-charleston-sc" className={linkCls}>independent cleaners and companies</Link>{' '}
        goes through both sides.
      </P>
    ),
  },
];

export default function HourlyRateGuide() {
  return (
    <GuidePost
      config={config}
      shortAnswer={
        <p>
          Independent house cleaners in Charleston, SC list an average of <strong>{usd(chs.low)} to {usd(chs.high)} an hour</strong> on
          Care.com ({CHECKED}), so a three-hour visit from one cleaner is about <strong>{hours(3, chs.low, chs.high)}</strong>. Companies
          that bill by the hour charge more per cleaner. Star Cleaning SC charges a flat price instead:{' '}
          <strong>{range(typical.biweekly)}</strong> per bi-weekly visit for a 1,500 to 1,850 sq ft home, supplies included.
        </p>
      }
      sections={sections}
      faqs={FAQS}
      related={[
        ['/blog/how-much-does-house-cleaning-cost-in-charleston-sc', 'How much does house cleaning cost in Charleston?'],
        [PRICES_PATH, 'House cleaning prices by home size'],
        ['/blog/how-long-does-house-cleaning-take-charleston-sc', 'How long does a house cleaning take?'],
        ['/blog/do-you-tip-house-cleaners-charleston-sc', 'Do you tip house cleaners?'],
      ]}
      cta={{ title: 'Know the price before the visit.', text: 'Free quote in about a minute. A real person texts or calls you back.', label: 'Get my free quote' }}
    />
  );
}
