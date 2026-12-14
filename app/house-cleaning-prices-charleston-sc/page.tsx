import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Motion from '@/components/motion/Motion';
import SubHero from '@/components/sub/SubHero';
import QuickAnswer from '@/components/sub/QuickAnswer';
import Faq from '@/components/sub/Faq';
import BookSection from '@/components/sub/BookSection';
import StickyCta from '@/components/sub/StickyCta';
import { Eyebrow, Title } from '@/components/sub/ui';
import { abs, BUSINESS_ID, breadcrumbSchema, faqSchema, jsonLd, WEBSITE_ID } from '@/lib/site';
import { servicesData } from '@/lib/servicesData';
import { PRICES_PATH, PRICES_UPDATED, PRICE_ANSWER, PRICE_FACTS, PRICE_FAQS, RECURRING_ROWS, ONE_TIME_ROWS, range } from '@/lib/pricesPage';

const TITLE = 'House Cleaning Prices in Charleston, SC (2026) | Star Cleaning SC';
const DESCRIPTION =
  'Real Star Cleaning SC prices: weekly, bi-weekly and monthly house cleaning per visit, deep cleaning and move-in / move-out cleaning by home size in Charleston, Summerville and Mount Pleasant.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: abs(PRICES_PATH) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: abs(PRICES_PATH), type: 'website', images: [{ url: abs('/images/clean-living-room.jpg') }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [abs('/images/clean-living-room.jpg')] },
};

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'House cleaning prices', path: PRICES_PATH },
];

const offer = (name: string, price: [number, number], unit?: string) => ({
  '@type': 'Offer',
  name,
  priceCurrency: 'USD',
  priceSpecification: {
    '@type': 'PriceSpecification',
    minPrice: price[0],
    maxPrice: price[1],
    priceCurrency: 'USD',
    ...(unit ? { unitText: unit } : {}),
  },
});

const schema = jsonLd([
  {
    '@type': 'WebPage',
    '@id': `${abs(PRICES_PATH)}#webpage`,
    url: abs(PRICES_PATH),
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    dateModified: PRICES_UPDATED,
    inLanguage: 'en-US',
  },
  {
    '@type': 'Service',
    '@id': `${abs(PRICES_PATH)}#recurring`,
    name: 'Recurring house cleaning',
    serviceType: 'House cleaning',
    provider: { '@id': BUSINESS_ID },
    url: abs('/services/residential-cleaning'),
    offers: RECURRING_ROWS.flatMap((r) => [
      offer(`Bi-weekly cleaning, ${r.size}`, [r.biweekly[0], r.biweekly[1]], 'per visit'),
      offer(`Weekly cleaning, ${r.size}`, [r.weekly[0], r.weekly[1]], 'per visit'),
      offer(`Monthly cleaning, ${r.size}`, [r.monthly[0], r.monthly[1]], 'per visit'),
    ]),
  },
  {
    '@type': 'Service',
    '@id': `${abs(PRICES_PATH)}#move`,
    name: 'Move-in / move-out cleaning',
    serviceType: 'Move-out cleaning',
    provider: { '@id': BUSINESS_ID },
    url: abs('/services/move-in-move-out-cleaning'),
    offers: ONE_TIME_ROWS.map((r) => offer(`Move-in / move-out clean, ${r.home}, ${r.size}`, [r.move[0], r.move[1]])),
  },
  {
    '@type': 'Service',
    '@id': `${abs(PRICES_PATH)}#deep`,
    name: 'Deep cleaning (first visit of a plan or one-time)',
    serviceType: 'Deep cleaning',
    provider: { '@id': BUSINESS_ID },
    url: abs('/services/deep-cleaning'),
    offers: ONE_TIME_ROWS.map((r) => offer(`Deep clean, ${r.home}, ${r.size}`, [r.deep[0], r.deep[1]])),
  },
  faqSchema(PRICE_FAQS, PRICES_PATH),
  breadcrumbSchema(crumbs),
]);

const th = 'px-3 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 sm:px-5 sm:text-xs';
const td = 'px-3 py-3 text-[13px] font-semibold tabular-nums text-star-dark sm:px-5 sm:text-[15px]';
const rowHead = 'px-3 py-3 text-left text-[13px] font-bold text-slate-700 sm:px-5 sm:text-[15px]';

export default function PricesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <Navbar />
      <main>
        <SubHero
          crumbs={crumbs}
          eyebrow="Prices · Updated December 2026"
          title={['House cleaning prices', 'in Charleston, SC.']}
          lead="Our real prices, by home size and type of clean. Flat rate per visit, supplies included, no hourly surprises."
          image={{ src: '/images/clean-living-room.jpg', alt: 'Bright, tidy living room after a Star Cleaning SC visit' }}
          watermark="Prices"
          card="Flat rate · Supplies included"
        />

        <QuickAnswer question="How much does house cleaning cost with Star Cleaning SC?" answer={PRICE_ANSWER} facts={PRICE_FACTS} updated={PRICES_UPDATED} />

        <Motion as="section" className="cv bg-[#F7F4EF] py-16 lg:py-24" aria-labelledby="recurring-title">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>Recurring cleaning</Eyebrow>
            <Title id="recurring-title" lead="Price per visit," accent="by home size." />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Same team, same checklist every visit.{' '}
              <Link prefetch={false} href="/services/residential-cleaning" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">
                What a recurring visit includes
              </Link>
              . The first visit of every plan is a deep clean (next table).
            </p>
            <div data-anim="up" className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-[0_30px_60px_-40px_rgba(0,40,85,0.4)] ring-1 ring-star-dark/5">
              <table className="w-full text-center">
                <caption className="sr-only">Star Cleaning SC recurring house cleaning prices per visit by home size, in US dollars</caption>
                <thead>
                  <tr className="border-b border-slate-100">
                    <th scope="col" className={`${th} text-left`}>Home size</th>
                    <th scope="col" className={`${th} bg-star-blue text-white`}>Bi-weekly</th>
                    <th scope="col" className={th}>Weekly</th>
                    <th scope="col" className={th}>Monthly</th>
                  </tr>
                </thead>
                <tbody>
                  {RECURRING_ROWS.map((r) => (
                    <tr key={r.size} className="border-b border-slate-100 last:border-0">
                      <th scope="row" className={rowHead}>{r.size}</th>
                      <td className={`${td} bg-star-blue/[0.06]`}>{range(r.biweekly)}</td>
                      <td className={td}>{range(r.weekly)}</td>
                      <td className={td}>{range(r.monthly)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">Homes over 5,000 sq ft are priced after a free walkthrough. Bi-weekly is what most families choose.</p>
          </div>
        </Motion>

        <Motion as="section" className="cv bg-white py-16 lg:py-24" aria-labelledby="onetime-title">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>Deep, move-in and move-out</Eyebrow>
            <Title id="onetime-title" lead="One-time cleans," accent="by home." />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              <strong className="text-slate-800">Deep clean</strong> is the same price as the first visit of a recurring plan or as a one-time{' '}
              <Link prefetch={false} href="/services/deep-cleaning" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">
                deep clean
              </Link>{' '}
              without a plan.{' '}
              <strong className="text-slate-800">Move-in / move-out</strong> includes inside cabinets, oven and fridge on an{' '}
              <Link prefetch={false} href="/services/move-in-move-out-cleaning" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">
                empty home
              </Link>
              .
            </p>
            <div data-anim="up" className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-[0_30px_60px_-40px_rgba(0,40,85,0.4)] ring-1 ring-star-dark/10">
              <table className="w-full text-center">
                <caption className="sr-only">Star Cleaning SC deep cleaning and move-in / move-out cleaning prices by home, in US dollars</caption>
                <thead>
                  <tr className="border-b border-slate-100">
                    <th scope="col" className={`${th} text-left`}>Home</th>
                    <th scope="col" className={th}>Deep clean (first or one-time)</th>
                    <th scope="col" className={`${th} bg-star-blue text-white`}>Move-in / move-out</th>
                  </tr>
                </thead>
                <tbody>
                  {ONE_TIME_ROWS.map((r) => (
                    <tr key={`${r.size}-${r.home}`} className="border-b border-slate-100 last:border-0">
                      <th scope="row" className={rowHead}>
                        <span className="block">{r.home}</span>
                        <span className="block text-[11px] font-medium text-slate-500 sm:text-xs">{r.size}</span>
                      </th>
                      <td className={td}>{range(r.deep)}</td>
                      <td className={`${td} bg-star-blue/[0.06]`}>{range(r.move)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Motion>

        <Motion as="section" className="cv bg-[#F7F4EF] py-16 lg:py-24" aria-labelledby="included-title">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>Always included</Eyebrow>
            <Title id="included-title" lead="What every price" accent="already covers." />
            <ul data-anim="stagger" className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'All supplies and equipment: HEPA vacuums, color-coded microfiber, pet-safe and stone-safe products',
                'A background-checked, insured team ($2M general liability)',
                'A room-by-room checklist on every visit',
                'Free re-clean within 24 hours if anything on the checklist is missed',
                'No hourly billing: the price is agreed before the first visit',
                `Kitchen, bathrooms, bedrooms and living areas (see the ${servicesData['residential-cleaning'].name.toLowerCase()} checklist)`,
              ].map((t) => (
                <li key={t} className="rounded-2xl bg-white p-5 text-[15px] font-medium leading-relaxed text-slate-700 ring-1 ring-star-dark/5">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-600">
              The full list, room by room:{' '}
              <Link prefetch={false} href="/blog/what-does-house-cleaning-include-charleston-sc" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">
                what a house cleaning includes
              </Link>
              . Deep clean prices explained:{' '}
              <Link prefetch={false} href="/blog/deep-cleaning-cost-charleston-sc" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">
                how much a deep cleaning costs
              </Link>
              .
            </p>
          </div>
        </Motion>

        <Faq faqs={PRICE_FAQS} title="Price" accent="questions, answered." />
        <BookSection service="House cleaning" />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
