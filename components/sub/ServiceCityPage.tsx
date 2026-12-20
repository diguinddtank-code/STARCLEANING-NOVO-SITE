import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Motion from '@/components/motion/Motion';
import SubHero from './SubHero';
import QuickAnswer from './QuickAnswer';
import RoomChecklist from './RoomChecklist';
import ReviewWall from './ReviewWall';
import Faq from './Faq';
import LinkHub from './LinkHub';
import BookSection from './BookSection';
import StickyCta from './StickyCta';
import { Eyebrow, Title } from './ui';
import { cityAreaServed } from './LocationPage';
import { locationsData, inPlace } from '@/lib/locationsData';
import { servicesData, SERVICE_ORDER } from '@/lib/servicesData';
import { homeReviews } from '@/data/reviews';
import { SIZE_RANGES } from '@/lib/pricing';
import { range, PRICES_PATH } from '@/lib/pricesPage';
import { abs, BUSINESS_ID, breadcrumbSchema, faqSchema, webPageSchema, jsonLd, priceSpec } from '@/lib/site';
import { SERVICE_CITY_PAGES, type ServiceCityData } from '@/lib/serviceCity';

const ROWS = SIZE_RANGES.slice(0, 9);
const minMax = (pairs: readonly (readonly [number, number])[]) =>
  range([Math.min(...pairs.map((p) => p[0])), Math.max(...pairs.map((p) => p[1]))] as const);

export function serviceCityMetadata(d: ServiceCityData): Metadata {
  const s = servicesData[d.service];
  return {
    title: { absolute: d.metaTitle },
    description: d.metaDescription,
    alternates: { canonical: abs(d.path) },
    openGraph: { title: d.metaTitle, description: d.metaDescription, url: abs(d.path), type: 'website', images: [{ url: abs(s.heroImage.src), alt: s.heroImage.alt }] },
    twitter: { card: 'summary_large_image', title: d.metaTitle, description: d.metaDescription, images: [abs(s.heroImage.src)] },
  };
}

export default function ServiceCityPage({ data: d }: { data: ServiceCityData }) {
  const s = servicesData[d.service];
  const l = locationsData[d.city];
  const where = inPlace(l);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: s.name, path: `/services/${d.service}` },
    { name: d.crumb, path: d.path },
  ];
  const review = homeReviews.find((r) => r.author === s.reviewAuthors[0]);
  const faqs = d.faqs;
  const others = SERVICE_CITY_PAGES.filter((p) => p !== d && p.city === d.city);

  const schema = jsonLd([
    webPageSchema({ path: d.path, name: d.metaTitle, description: d.metaDescription, image: s.heroImage.src, about: [cityAreaServed(l)], updated: d.updated }),
    {
      '@type': 'Service',
      '@id': `${abs(d.path)}#service`,
      name: `${s.name} ${where}, SC`,
      serviceType: s.serviceType,
      description: d.answer,
      url: abs(d.path),
      provider: { '@id': BUSINESS_ID },
      areaServed: cityAreaServed(l),
      isRelatedTo: { '@id': `${abs(`/services/${d.service}`)}#service` },
      ...(d.price === 'move' ? { offers: { '@type': 'Offer', ...priceSpec(d.service) } } : {}),
    },
    faqSchema(faqs, d.path),
    breadcrumbSchema(crumbs),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <Navbar />
      <main>
        <SubHero crumbs={crumbs} eyebrow={d.eyebrow} title={d.h1} lead={d.lead} image={s.heroImage} watermark={l.name} card={s.card} review={review} />
        <QuickAnswer question={d.question} answer={d.answer} facts={s.facts} updated={d.updated} />

        <Motion as="section" className="bg-[#F7F4EF] py-20 lg:py-28" aria-labelledby="sc-spots">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Eyebrow>{`${l.name} homes`}</Eyebrow>
              <Title id="sc-spots" lead={d.spotsTitle} />
            </div>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <caption className="sr-only">{d.spotsTitle}</caption>
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 sm:text-xs">
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">Where</th>
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">Why it matters</th>
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">What we do</th>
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

        <Motion as="section" className="bg-white py-20 lg:py-28" aria-labelledby="sc-price">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className={d.price === 'move' ? 'lg:col-span-5' : 'lg:col-span-6'}>
              <Eyebrow>Price</Eyebrow>
              <Title id="sc-price" lead={d.priceQuestion} />
              <p data-anim="up" className="mt-6 text-base leading-relaxed text-slate-700">{d.priceText}</p>
              {d.price === 'move' && (
                <p data-anim="up" className="mt-4 text-sm">
                  <Link href={PRICES_PATH} className="font-semibold text-star-blue underline underline-offset-4">Every size and bed/bath combination</Link>
                </p>
              )}
            </div>
            <div className={d.price === 'move' ? 'lg:col-span-7' : 'lg:col-span-6 lg:pt-10'}>
              {d.price === 'move' ? (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="w-full border-collapse text-xs sm:text-sm">
                    <caption className="px-3 pt-3 text-left text-sm font-bold text-star-dark">Move-in / move-out cleaning, by home size</caption>
                    <thead>
                      <tr className="bg-slate-50">
                        <th scope="col" className="px-3 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">Home size</th>
                        <th scope="col" className="px-3 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ROWS.map((r) => (
                        <tr key={r.label} className="border-t border-slate-100">
                          <th scope="row" className="px-3 py-2.5 text-left font-semibold text-slate-800">{r.label}</th>
                          <td className="px-3 py-2.5 tabular-nums text-slate-700">{minMax(r.options.map((o) => o.move))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="border-t border-slate-100 px-3 py-2.5 text-xs text-slate-500">
                    The range within a size depends on bedrooms and bathrooms. Homes over 5,000 sq ft are quoted after a walkthrough.
                  </p>
                </div>
              ) : (
                <div>
                  <h3 className="font-bold text-star-dark">{d.whenTitle}</h3>
                  <ul className="mt-4 space-y-3">
                    {d.when.map((w) => (
                      <li key={w} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                        <CalendarCheck className="mt-1 h-5 w-5 shrink-0 text-star-blue" aria-hidden="true" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Motion>

        {d.price === 'move' && (
          <Motion as="section" className="bg-[#F7F4EF] py-20 lg:py-28" aria-labelledby="sc-when">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <Eyebrow>When to book</Eyebrow>
              <Title id="sc-when" lead={d.whenTitle} />
              <ul className="mt-8 space-y-3">
                {d.when.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                    <CalendarCheck className="mt-1 h-5 w-5 shrink-0 text-star-blue" aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Motion>
        )}

        <RoomChecklist
          title={`What is included in ${s.name.toLowerCase().startsWith('move') ? 'a move-out clean' : 'post-construction cleaning'}`}
          accent={`${where}?`}
          intro="The exact checklist the team follows, and what is not included."
          rooms={s.checklist}
          notIncluded={s.notIncluded}
        />
        <ReviewWall authors={s.reviewAuthors} count={3} place={l.name} />
        <Faq faqs={faqs} title={s.shortName} accent={`${where}.`} />
        <LinkHub
          title="More"
          accent={`${where}.`}
          groups={[
            {
              heading: `Cleaning ${where}`,
              links: [
                { label: `House cleaning ${where}, SC`, href: `/locations/${l.slug}` },
                { label: `Deep cleaning ${where}, SC`, href: `/deep-cleaning-${l.slug}-sc` },
                ...others.map((p) => ({ label: p.crumb, href: p.path })),
              ],
            },
            { heading: s.name, links: [{ label: `${s.name}: the full guide`, href: `/services/${d.service}` }, { label: 'House cleaning prices by home size', href: PRICES_PATH }] },
            { heading: 'Other services', links: SERVICE_ORDER.filter((k) => k !== d.service).map((k) => ({ label: servicesData[k].name, href: `/services/${k}` })) },
          ]}
          blog={d.blog}
        />
        <BookSection place={l.name} service={s.shortName} />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
