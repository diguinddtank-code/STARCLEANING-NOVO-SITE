import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Motion from '@/components/motion/Motion';
import SubHero from '@/components/sub/SubHero';
import QuickAnswer from '@/components/sub/QuickAnswer';
import BookSection from '@/components/sub/BookSection';
import StickyCta from '@/components/sub/StickyCta';
import { Eyebrow, Title, Stars, GoogleG } from '@/components/sub/ui';
import { ArrowUpRight } from 'lucide-react';
import { homeReviews } from '@/data/reviews';
import { abs, BUSINESS_ID, FACTS, WEBSITE_ID, breadcrumbSchema, jsonLd } from '@/lib/site';
import { BUSINESS_CONFIG } from '@/lib/businessConfig';

const PATH = '/reviews';
const UPDATED = BUSINESS_CONFIG.reviewsVerifiedOn;
const TITLE = `Star Cleaning SC Reviews: ${FACTS.rating} Stars from ${FACTS.reviewCount} Google Reviews`;
const DESCRIPTION = `What Charleston-area clients say about Star Cleaning SC: ${FACTS.rating} out of 5 from ${FACTS.reviewCount} Google reviews. Real reviews, word for word, with a link to the Google profile.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: abs(PATH) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: abs(PATH), type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const MONTHS: Record<string, string> = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
const isoMonth = (d?: string) => {
  const [mon, year] = (d ?? '').split(' ');
  return MONTHS[mon] && year ? `${year}-${MONTHS[mon]}-01` : undefined;
};

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Reviews', path: PATH },
];

// Themes read from the reviews on this page (not a survey): keep in line with data/reviews.ts.
const ANSWER = `Star Cleaning SC is rated ${FACTS.rating} out of 5 from ${FACTS.reviewCount} Google reviews (checked ${new Date(`${UPDATED}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}). In the reviews below, clients most often mention how thorough and detailed the cleaning is, a friendly and respectful team, deep cleans that make the home feel new, and staying on for recurring service after the first visit.`;

const FACTS_ROW = [
  { label: 'Google rating', value: `${FACTS.rating} out of 5` },
  { label: 'Google reviews', value: String(FACTS.reviewCount) },
  { label: 'Guarantee', value: 'Free re-clean in 24h' },
  { label: 'Since', value: `${FACTS.years} years` },
];

const schema = jsonLd([
  {
    '@type': 'WebPage',
    '@id': `${abs(PATH)}#webpage`,
    url: abs(PATH),
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    dateModified: UPDATED,
    inLanguage: 'en-US',
  },
  ...homeReviews.map((r) => ({
    '@type': 'Review',
    itemReviewed: { '@id': BUSINESS_ID },
    author: { '@type': 'Person', name: r.author },
    reviewBody: r.text,
    reviewRating: { '@type': 'Rating', ratingValue: r.rating ?? 5, bestRating: 5 },
    ...(isoMonth(r.date) ? { datePublished: isoMonth(r.date) } : {}),
    publisher: { '@type': 'Organization', name: 'Google' },
  })),
  breadcrumbSchema(crumbs),
]);

export default function ReviewsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <Navbar />
      <main>
        <SubHero
          crumbs={crumbs}
          eyebrow="Real Google reviews"
          title={['What our clients', 'say about us.']}
          lead={`${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews from families across Charleston, Summerville and the Lowcountry. Every review here is copied word for word from our Google profile.`}
          image={{ src: '/images/team-complete.png', alt: 'The Star Cleaning SC team' }}
          watermark="Reviews"
          card={`${FACTS.rating} on Google`}
        />

        <QuickAnswer question="Is Star Cleaning SC any good?" answer={ANSWER} facts={FACTS_ROW} updated={UPDATED} />

        <Motion as="section" className="cv bg-[#F7F4EF] py-16 lg:py-24" aria-labelledby="all-reviews-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>From our Google profile</Eyebrow>
                <Title id="all-reviews-title" lead="In their" accent="own words." />
              </div>
              <a
                href={BUSINESS_CONFIG.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-3 text-sm font-bold text-star-dark ring-1 ring-star-dark/10 transition-colors hover:bg-star-blue hover:text-white"
              >
                <GoogleG className="h-4 w-4" /> Read all {FACTS.reviewCount} on Google <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div data-anim="stagger" className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
              {homeReviews.map((r) => (
                <figure key={r.author} className="mb-5 break-inside-avoid rounded-[1.5rem] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,40,85,0.35)] ring-1 ring-star-dark/5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <Stars className="h-4 w-4" />
                    <GoogleG className="h-5 w-5" />
                  </div>
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-slate-700">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-star-blue/10 font-serif text-sm font-semibold text-star-blue">{r.author.charAt(0)}</span>
                    <span>
                      <span className="block text-sm font-bold text-star-dark">{r.author}</span>
                      <span className="block text-xs text-slate-500">Google review{r.date ? ` · ${r.date}` : ''}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Some long reviews are shortened at the end of a sentence (marked with an ellipsis). Dates are the month Google shows for each review.
            </p>
          </div>
        </Motion>

        <BookSection />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
