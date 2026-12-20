import React from 'react';
import type { Metadata } from 'next';
import { Check, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Motion from '@/components/motion/Motion';
import SubHero from './SubHero';
import QuickAnswer from './QuickAnswer';
import StackTable from './StackTable';
import ReviewWall from './ReviewWall';
import Faq from './Faq';
import LinkHub from './LinkHub';
import BookSection from './BookSection';
import StickyCta from './StickyCta';
import { Eyebrow, Title } from './ui';
import { BUSINESS_CONFIG } from '@/lib/businessConfig';
import { abs, BUSINESS_ID, breadcrumbSchema, cityEntity, faqSchema, formatDate, jsonLd, webPageSchema } from '@/lib/site';
import { GUIDES_UPDATED, type GuidePageData } from '@/lib/guidePages';

export function guidePageMetadata(g: GuidePageData): Metadata {
  return {
    title: { absolute: g.metaTitle },
    description: g.metaDescription,
    alternates: { canonical: abs(g.path) },
    openGraph: { title: g.metaTitle, description: g.metaDescription, url: abs(g.path), type: 'website', images: [{ url: abs(g.image.src), alt: g.image.alt }] },
    twitter: { card: 'summary_large_image', title: g.metaTitle, description: g.metaDescription, images: [abs(g.image.src)] },
  };
}

/** Decision page: "best house cleaning in <city>" and "local or franchise". Content in lib/guidePages.ts. */
export default function GuidePage({ data: g }: { data: GuidePageData }) {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: g.crumb, path: g.path },
  ];
  const schema = jsonLd([
    {
      ...webPageSchema({ path: g.path, name: g.metaTitle, description: g.metaDescription, image: g.image.src, about: [{ '@id': BUSINESS_ID }, cityEntity(g.city)] }),
      dateModified: g.updated ?? GUIDES_UPDATED,
      ...(g.sources ? { citation: g.sources.map((s) => s.href) } : {}),
    },
    faqSchema(g.faqs, g.path),
    breadcrumbSchema(crumbs),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <Navbar />
      <main>
        <SubHero crumbs={crumbs} eyebrow={g.eyebrow} title={g.h1} lead={g.lead} image={g.image} watermark={g.watermark} />
        <QuickAnswer question={g.question} answer={g.answer} facts={g.facts} updated={g.updated ?? GUIDES_UPDATED} />

        <Motion as="section" className="cv bg-[#F7F4EF] py-16 lg:py-24" aria-labelledby="compare-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>{g.table.eyebrow}</Eyebrow>
            <Title id="compare-title" lead={g.table.title[0]} accent={g.table.title[1]} />
            <p className="mb-8 mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{g.table.intro}</p>
            <StackTable caption={g.table.caption} columns={g.table.columns} rows={g.table.rows} highlight={g.table.highlight} />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">
              {g.table.note}{' '}
              <a href={BUSINESS_CONFIG.googleMapsShareUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">
                See our Google profile
              </a>
              .
            </p>
            {g.sources && (
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                Sources, read on {formatDate(g.updated ?? GUIDES_UPDATED)}:{' '}
                {g.sources.map((s, i) => (
                  <React.Fragment key={s.href}>
                    {i > 0 && ', '}
                    <a href={s.href} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4">
                      {s.label}
                    </a>
                  </React.Fragment>
                ))}
                .
              </p>
            )}
          </div>
        </Motion>

        <Motion as="section" className="cv bg-white py-16 lg:py-24" aria-labelledby="local-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>{g.local.eyebrow}</Eyebrow>
            <Title id="local-title" lead={g.local.title[0]} accent={g.local.title[1]} />
            <div data-anim="stagger" className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {g.local.items.map((it) => (
                <div key={it.title} className="border-t border-star-dark/10 pt-5">
                  <h3 className="font-serif text-2xl font-medium text-star-dark">{it.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Motion>

        <Motion as="section" className="cv bg-[#F7F4EF] py-16 lg:py-24" aria-labelledby="fit-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Eyebrow>Is it a match?</Eyebrow>
            <Title id="fit-title" lead="When to choose us," accent="and when not to." />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                { title: 'Star Cleaning SC is a good fit if', items: g.fit.yes, ok: true },
                { title: 'Choose someone else if', items: g.fit.no, ok: false },
              ].map((c) => (
                <div key={c.title} data-anim="up" className="rounded-[1.75rem] bg-white p-6 ring-1 ring-star-dark/5 sm:p-8">
                  <h3 className="font-serif text-2xl font-medium text-star-dark">{c.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {c.items.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                        {c.ok ? <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" /> : <X className="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />}
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Motion>

        <ReviewWall authors={g.reviewAuthors} count={6} />
        <Faq faqs={g.faqs} />
        <LinkHub title="Keep comparing," accent="then decide." groups={g.links} blog={g.blog} />
        <BookSection />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
