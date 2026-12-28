import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck } from 'lucide-react';
import Motion from '@/components/motion/Motion';
import { Eyebrow, Title } from './ui';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SubHero from './SubHero';
import Ticker from './Ticker';
import QuickAnswer from './QuickAnswer';
import ReviewWall from './ReviewWall';
import Faq from './Faq';
import LinkHub from './LinkHub';
import BookSection from './BookSection';
import StickyCta from './StickyCta';
import { cityAreaServed } from './LocationPage';
import { locationsData, LOCATION_ORDER, DEEP_ORDER, inPlace } from '@/lib/locationsData';
import { servicesData, SERVICE_ORDER } from '@/lib/servicesData';
import { homeReviews } from '@/data/reviews';
import { abs, BUSINESS_ID, breadcrumbSchema, faqSchema, webPageSchema, jsonLd, priceSpec } from '@/lib/site';
import { deepLocal } from '@/lib/deepLocal';
import { SIZE_RANGES } from '@/lib/pricing';
import { range, BEDROOM_ROWS, PRICES_PATH } from '@/lib/pricesPage';

const deep = servicesData['deep-cleaning'];
const typical = SIZE_RANGES[2]; // 1,500–1,850 sq ft
const TYPICAL_DEEP = range(typical.options[0].deep);

function titles(slug: string) {
  const l = locationsData[slug];
  const where = inPlace(l);
  const prep = where.split(' ')[0];
  return {
    title: `Deep Cleaning ${prep} ${l.name}, SC | ${deepLocal[slug].hook} | Star Cleaning`,
    description: `Deep cleaning ${where}, SC: ${deepLocal[slug].spots.slice(0, 2).map((x) => x.spot.toLowerCase()).join('; ')}. Flat price by home size, free re-clean within 24 hours.`,
  };
}

export function deepCityMetadata(slug: string): Metadata {
  const { title, description } = titles(slug);
  const path = `/deep-cleaning-${slug}-sc`;
  return {
    title: { absolute: title },
    description: description.length > 160 ? `${description.slice(0, 157)}…` : description,
    alternates: { canonical: abs(path) },
    openGraph: { title, description, url: abs(path), type: 'website', images: [{ url: abs(deep.heroImage.src), alt: deep.heroImage.alt }] },
    twitter: { card: 'summary_large_image', title, description, images: [abs(deep.heroImage.src)] },
  };
}

// The generic deep-clean sections (statement, compare table, steps, full checklist, team) live on
// /services/deep-cleaning only, so the eight city pages are local content (lib/deepLocal.ts), not near-copies.
export default function DeepCleanCityPage({ slug }: { slug: string }) {
  const l = locationsData[slug];
  const idx = LOCATION_ORDER.indexOf(slug);
  const where = inPlace(l);
  const path = `/deep-cleaning-${slug}-sc`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Deep cleaning', path: '/services/deep-cleaning' },
    { name: `${l.name}, SC`, path },
  ];
  const review = homeReviews.find((r) => r.author === 'Amanda Weatherford');
  const d = deepLocal[slug];
  const answer = `A deep clean ${where} is a one-time, top-to-bottom reset: everything in a regular clean plus baseboards, door frames, sills, grout, hard water, ceiling fans, vents, blinds and under light furniture. In ${l.name} homes the team also focuses on ${d.spots[0].spot.toLowerCase()}. For a typical 1,500–1,850 sq ft, 3 bed / 2.5 bath home it costs ${TYPICAL_DEEP}.`;
  const faqs = [...d.faqs, deep.faqs[0]];

  const schema = jsonLd([
    webPageSchema({ path, name: titles(slug).title, description: titles(slug).description, image: deep.heroImage.src, about: [cityAreaServed(l)], updated: d.updated }),
    {
      '@type': 'Service',
      '@id': `${abs(path)}#service`,
      name: `Deep cleaning ${where}, SC`,
      serviceType: 'Deep cleaning',
      description: answer,
      url: abs(path),
      provider: { '@id': BUSINESS_ID },
      areaServed: cityAreaServed(l),
      isRelatedTo: { '@id': `${abs('/services/deep-cleaning')}#service` },
      offers: { '@type': 'Offer', ...priceSpec('deep-cleaning') },
    },
    faqSchema(faqs, path),
    breadcrumbSchema(crumbs),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <Navbar />
      <main>
        <SubHero
          crumbs={crumbs}
          eyebrow={`Deep cleaning · ${l.tagline}`}
          title={[`Deep cleaning ${where.split(' ')[0]}`, `${l.name}, SC.`]}
          lead={`${l.deep.headline}: a top-to-bottom reset built around what ${l.name} homes go through, with a free re-clean if anything is missed.`}
          image={deep.heroImage}
          watermark="Deep Clean"
          card={deep.card}
          review={review}
        />
        <Ticker items={['Baseboards', 'Grout', 'Ceiling fans', 'Blinds', 'Air vents', 'Door frames', 'Under furniture', 'Hard water', ...l.landmarks]} />
        <QuickAnswer question={`What does a deep clean ${where} include?`} answer={answer} facts={deep.facts} updated={d.updated} />

        <Motion as="section" className="bg-[#F7F4EF] py-20 lg:py-28" aria-labelledby="deep-spots">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Eyebrow>{`${l.name} homes`}</Eyebrow>
              <Title id="deep-spots" lead={`Where does dirt build up in ${l.name} homes?`} />
              <p data-anim="up" className="mt-6 text-base leading-relaxed text-slate-700">{l.deep.headline}. Here is where it hides and what the deep clean does about it.</p>
            </div>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <caption className="sr-only">{`Where dirt builds up in ${l.name} homes, and what a deep clean does`}</caption>
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 sm:text-xs">
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">Where</th>
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">Why here</th>
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">What the deep clean does</th>
                  </tr>
                </thead>
                <tbody>
                  {d.spots.map((x) => (
                    <tr key={x.spot} className="border-t border-slate-100 align-top">
                      <th scope="row" className="px-2.5 py-3 font-semibold text-slate-900 sm:px-4">{x.spot}</th>
                      <td className="px-2.5 py-3 text-slate-600 sm:px-4">{x.why}</td>
                      <td className="px-2.5 py-3 text-slate-700 sm:px-4">{x.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Motion>

        <Motion as="section" className="bg-white py-20 lg:py-28" aria-labelledby="deep-when">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div>
              <Eyebrow>When to book</Eyebrow>
              <Title id="deep-when" lead={`When should you book a deep clean ${where}?`} />
              <ul className="mt-8 space-y-3">
                {d.when.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                    <CalendarCheck className="mt-1 h-5 w-5 shrink-0 text-star-blue" aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>Price</Eyebrow>
              <Title id="deep-price" lead={`How much does a deep clean cost ${where}?`} />
              <p data-anim="up" className="mt-6 text-base leading-relaxed text-slate-700">
                {TYPICAL_DEEP} for a typical 1,500–1,850 sq ft, 3 bed / 2.5 bath home {where}. The price is flat, set by size and
                bed/bath count.
              </p>
              {slug === 'summerville' && (
                <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <caption className="px-3 pt-3 text-left text-sm font-bold text-star-dark">Deep cleaning prices in Summerville, by bedrooms</caption>
                    <thead>
                      <tr className="text-[11px] font-bold text-slate-600 sm:text-xs">
                        <th scope="col" className="px-3 py-2.5">Home</th>
                        <th scope="col" className="px-3 py-2.5">Size</th>
                        <th scope="col" className="px-3 py-2.5">Deep clean</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BEDROOM_ROWS.map((r) => (
                        <tr key={r.beds} className="border-t border-slate-100">
                          <th scope="row" className="px-3 py-2.5 font-semibold text-slate-900">{`${r.beds} bedroom${r.beds > 1 ? 's' : ''}`}</th>
                          <td className="px-3 py-2.5 text-slate-600">{r.size}</td>
                          <td className="whitespace-nowrap px-3 py-2.5 font-semibold tabular-nums text-star-dark">{r.deep}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p data-anim="up" className="mt-4 text-sm leading-relaxed">
                <Link href={PRICES_PATH} className="font-semibold text-star-blue underline underline-offset-4">Deep clean prices for every home size</Link>
                {' · '}
                <Link href="/services/deep-cleaning" className="font-semibold text-star-blue underline underline-offset-4">The full room-by-room checklist</Link>
              </p>
            </div>
          </div>
        </Motion>

        <ReviewWall count={3} start={idx * 2 + 1} />
        <Faq faqs={faqs} title="Deep cleaning" accent={`${where}.`} />
        <LinkHub
          title="Deep cleaning"
          accent="across the Lowcountry."
          groups={[
            { heading: 'Deep cleaning in other areas', links: DEEP_ORDER.filter((k) => k !== slug).map((k) => ({ label: `Deep cleaning ${inPlace(locationsData[k])}`, href: `/deep-cleaning-${k}-sc` })) },
            { heading: `More ${where}`, links: [{ label: `House cleaning ${where}, SC`, href: `/locations/${slug}` }, { label: 'Deep cleaning: the full guide', href: '/services/deep-cleaning' }] },
            { heading: 'Other services', links: SERVICE_ORDER.filter((k) => k !== 'deep-cleaning').map((k) => ({ label: servicesData[k].name, href: `/services/${k}` })) },
          ]}
          blog={deep.blog}
        />
        <BookSection place={l.name} service="Deep cleaning" />
      </main>
      <Footer />
      <StickyCta label="Book my deep clean" />
    </>
  );
}
