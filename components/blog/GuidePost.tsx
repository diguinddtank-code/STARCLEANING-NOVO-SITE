import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Calendar, Clock, MapPin, Sparkles, Layers, ArrowRight, Phone, HelpCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FACTS, formatDate } from '@/lib/site';

/**
 * Shared layout for the answer-first guides: short answer on top, table of contents, sections with
 * their own ids, related links, FAQ and one call to action. Builds the BlogPosting, BreadcrumbList
 * and FAQPage schema from the same data, so what the page shows and what the schema says match.
 */

const SITE = 'https://www.starcleaningsc.com';

export interface GuideFaq { q: string; a: string }
export interface GuideSection { id: string; title: string; body: React.ReactNode }
export interface GuideConfig {
  slug: string;
  title: string;
  /** Visible h1 on two lines. */
  h1: [string, string];
  description: string;
  keywords: string[];
  eyebrow: string;
  intro: string;
  crumb: string;
  image: string;
  imageAlt: string;
  published: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD
  readMinutes: number;
  places?: string;
}

const url = (slug: string) => `${SITE}/blog/${slug}`;

export function guideMetadata(c: GuideConfig): Metadata {
  const img = `${SITE}${c.image}`;
  return {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    alternates: { canonical: url(c.slug) },
    openGraph: {
      title: c.title,
      description: c.description,
      url: url(c.slug),
      siteName: 'Star Cleaning SC',
      images: [{ url: img, alt: c.imageAlt }],
      locale: 'en_US',
      type: 'article',
      publishedTime: `${c.published}T09:00:00.000Z`,
      modifiedTime: `${c.updated ?? c.published}T09:00:00.000Z`,
      authors: ['Star Cleaning SC team'],
    },
    twitter: { card: 'summary_large_image', title: c.title, description: c.description, images: [img] },
  };
}

export const linkCls = 'text-star-blue font-bold hover:underline';

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">{children}</h2>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{children}</p>;
}

export default function GuidePost({
  config: c,
  shortAnswer,
  sections,
  faqs,
  related,
  cta,
  extraSchema = [],
}: {
  config: GuideConfig;
  shortAnswer: React.ReactNode;
  sections: GuideSection[];
  faqs: GuideFaq[];
  related: [string, string][];
  cta: { title: string; text: string; label: string };
  extraSchema?: object[];
}) {
  const pageUrl = url(c.slug);
  const updated = c.updated ?? c.published;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        isPartOf: { '@id': `${SITE}/#website` },
        headline: c.title,
        description: c.description,
        image: `${SITE}${c.image}`,
        datePublished: `${c.published}T09:00:00.000Z`,
        dateModified: `${updated}T09:00:00.000Z`,
        inLanguage: 'en-US',
        mainEntityOfPage: pageUrl,
        author: { '@type': 'Organization', name: 'Star Cleaning SC team', url: SITE },
        publisher: { '@id': `${SITE}/#localbusiness` },
        about: { '@id': `${SITE}/#localbusiness` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
          { '@type': 'ListItem', position: 3, name: c.crumb, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      ...extraSchema,
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />

      <main className="pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6">
          <nav aria-label="Breadcrumb" className="flex items-center text-xs sm:text-sm text-slate-500 gap-2">
            <Link href="/" className="hover:text-star-blue transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-star-blue transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-slate-800 font-medium truncate">{c.crumb}</span>
          </nav>
        </div>

        <header className="max-w-4xl mx-auto px-4 sm:px-6 mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-star-blue text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {c.eyebrow}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-slate-900 tracking-tight leading-tight mb-5">
            {c.h1[0]}{' '}
            <span className="block text-star-blue mt-1">{c.h1[1]}</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-6">{c.intro}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-500 border-y border-slate-200 py-3.5">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <Calendar className="w-4 h-4 text-star-blue" aria-hidden="true" />
              {updated !== c.published ? 'Updated ' : ''}
              <time dateTime={updated}>{formatDate(updated)}</time> &middot; By the Star Cleaning SC team
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-star-blue" aria-hidden="true" />
              {c.readMinutes} min read
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-star-blue" aria-hidden="true" />
              {c.places ?? 'Charleston, Mount Pleasant & Summerville'}
            </span>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-12">
          <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
            <Image src={c.image} alt={c.imageAlt} fill priority className="object-cover" sizes="(max-width: 896px) 100vw, 896px" />
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm border border-slate-100 space-y-10">
            <div className="p-6 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-star-blue font-bold text-sm uppercase tracking-wide">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                Short answer
              </div>
              <div className="text-slate-800 text-sm sm:text-base leading-relaxed">{shortAnswer}</div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h2 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-star-blue" aria-hidden="true" />
                In this guide
              </h2>
              <ol className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600 list-decimal list-inside">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="hover:text-star-blue hover:underline">{s.title}</a>
                  </li>
                ))}
                <li><a href="#faq" className="hover:text-star-blue hover:underline">Frequently asked questions</a></li>
              </ol>
            </div>

            {sections.map((s) => (
              <section key={s.id} id={s.id} className="space-y-4 pt-4 border-t border-slate-100 scroll-mt-28">
                <H2>{s.title}</H2>
                {s.body}
              </section>
            ))}

            <section id="more" className="space-y-3 pt-4 border-t border-slate-100">
              <H2>Related guides</H2>
              <ul className="space-y-2 text-sm sm:text-base">
                {related.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex items-center gap-1.5 text-star-blue font-semibold hover:underline">
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" /> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section id="faq" className="space-y-4 pt-4 border-t border-slate-100 scroll-mt-28">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-star-blue shrink-0" aria-hidden="true" /> Frequently asked questions
              </h2>
              <div className="space-y-3">
                {faqs.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-slate-200 bg-slate-50 p-4 open:bg-white">
                    <summary className="cursor-pointer font-bold text-slate-900 text-sm sm:text-base">{f.q}</summary>
                    <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="rounded-2xl bg-star-dark p-6 sm:p-8 text-white text-center">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">{cta.title}</h2>
              <p className="mt-2 text-blue-100 text-sm sm:text-base">{cta.text}</p>
              <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/quote" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-star-dark hover:bg-blue-50">
                  {cta.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a href={`tel:${FACTS.phoneRaw}`} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-bold hover:bg-white/10">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {FACTS.phone}
                </a>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
