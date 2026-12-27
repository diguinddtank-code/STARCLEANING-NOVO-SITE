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
import { locationsData, inPlace, deepPath } from '@/lib/locationsData';
import { servicesData, SERVICE_ORDER } from '@/lib/servicesData';
import { homeReviews } from '@/data/reviews';
import { SIZE_RANGES } from '@/lib/pricing';
import { range, PRICES_PATH } from '@/lib/pricesPage';
import { abs, BUSINESS_ID, breadcrumbSchema, faqSchema, webPageSchema, jsonLd, priceSpec, formatDate } from '@/lib/site';
import { serviceCityPagesFor, type ServiceCityData } from '@/lib/serviceCity';

const INCLUDED: Record<string, string> = {
  'move-in-move-out-cleaning': 'a move-out clean',
  'post-construction-cleaning': 'post-construction cleaning',
  'vacation-rental-airbnb-cleaning': 'an Airbnb turnover',
};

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
  const cityWhere = inPlace(l);
  const where = d.place?.where ?? cityWhere;
  const placeName = d.place?.name ?? l.name;
  const area = d.place?.entity ?? cityAreaServed(l);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: s.name, path: `/services/${d.service}` },
    { name: d.crumb, path: d.path },
  ];
  const review = homeReviews.find((r) => r.author === s.reviewAuthors[0]);
  const faqs = d.faqs;
  const others = serviceCityPagesFor(d.city).filter((p) => p !== d);

  const schema = jsonLd([
    webPageSchema({ path: d.path, name: d.metaTitle, description: d.metaDescription, image: s.heroImage.src, about: [area], updated: d.updated }),
    {
      '@type': 'Service',
      '@id': `${abs(d.path)}#service`,
      name: `${s.name} ${where}, SC`,
      serviceType: s.serviceType,
      description: d.answer,
      url: abs(d.path),
      provider: { '@id': BUSINESS_ID },
      areaServed: area,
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
        <SubHero crumbs={crumbs} eyebrow={d.eyebrow} title={d.h1} lead={d.lead} image={s.heroImage} watermark={placeName} card={s.card} review={review} />
        <QuickAnswer question={d.question} answer={d.answer} facts={s.facts} updated={d.updated} />

        <Motion as="section" className="bg-[#F7F4EF] py-20 lg:py-28" aria-labelledby="sc-spots">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Eyebrow>{d.place ? placeName : `${l.name} homes`}</Eyebrow>
              <Title id="sc-spots" lead={d.spotsTitle} />
            </div>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="block w-full border-collapse text-left text-sm sm:table">
                <caption className="sr-only">{d.spotsTitle}</caption>
                <thead className="hidden sm:table-header-group">
                  <tr className="bg-slate-50 text-xs font-bold text-slate-600">
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">Where</th>
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">Why it matters</th>
                    <th scope="col" className="px-2.5 py-2.5 sm:px-4">What we do</th>
                  </tr>
                </thead>
                <tbody className="block sm:table-row-group">
                  {d.spots.map((x) => (
                    <tr key={x.spot} className="block border-t border-slate-100 p-4 align-top first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
                      <th scope="row" className="block text-base font-semibold text-slate-900 sm:table-cell sm:px-4 sm:py-3 sm:text-sm">{x.spot}</th>
                      <td className="mt-1 block text-slate-600 sm:table-cell sm:px-4 sm:py-3">{x.why}</td>
                      <td className="mt-2 block font-medium text-slate-800 sm:table-cell sm:px-4 sm:py-3 sm:font-normal sm:text-slate-700">{x.what}</td>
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
          title={`What is included in ${INCLUDED[d.service]}`}
          accent={`${where}?`}
          intro="The exact checklist the team follows, and what is not included."
          rooms={s.checklist}
          notIncluded={s.notIncluded}
        />
        <ReviewWall authors={s.reviewAuthors} count={3} place={d.place ? undefined : l.name} />
        <Faq faqs={faqs} title={s.shortName} accent={`${where}.`} />
        <LinkHub
          title="More"
          accent={`${where}.`}
          groups={[
            {
              heading: `Cleaning ${cityWhere}`,
              links: [
                { label: `House cleaning ${cityWhere}, SC`, href: `/locations/${l.slug}` },
                { label: `Deep cleaning ${cityWhere}, SC`, href: deepPath(l.slug) },
                ...others.map((p) => ({ label: p.crumb, href: p.path })),
              ],
            },
            { heading: s.name, links: [{ label: `${s.name}: the full guide`, href: `/services/${d.service}` }, { label: 'House cleaning prices by home size', href: PRICES_PATH }] },
            { heading: 'Other services', links: SERVICE_ORDER.filter((k) => k !== d.service).map((k) => ({ label: servicesData[k].name, href: `/services/${k}` })) },
          ]}
          blog={d.blog}
        />
        {d.sources && (
          <section className="bg-white pb-12" aria-label="Sources">
            <p className="mx-auto max-w-7xl px-4 text-xs leading-relaxed text-slate-500 sm:px-6 lg:px-8">
              Local facts checked {formatDate(d.updated)}:{' '}
              {d.sources.map((x, i) => (
                <React.Fragment key={x.href}>
                  {i > 0 && ' · '}
                  <a href={x.href} rel="noopener" target="_blank" className="underline underline-offset-2">{x.label}</a>
                </React.Fragment>
              ))}
            </p>
          </section>
        )}
        <BookSection place={d.place ? undefined : l.name} service={s.shortName} />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
