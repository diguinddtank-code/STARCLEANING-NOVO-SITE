import React from 'react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { Calendar, Clock, MapPin, Sparkles, Layers, CheckCircle2, AlertTriangle, ArrowRight, Phone, HelpCircle } from 'lucide-react';
import { FACTS } from '../../../lib/site';

const SLUG = 'how-to-choose-house-cleaning-company-charleston-sc';
const PAGE_URL = `https://www.starcleaningsc.com/blog/${SLUG}`;
const IMAGE = '/images/clean-living-room.jpg';
const IMAGE_URL = `https://www.starcleaningsc.com${IMAGE}`;
const IMAGE_ALT = 'Bright, tidy living room in a Charleston-area home after a professional house cleaning';
const PUBLISHED = '2026-12-14T09:00:00.000Z';

const TITLE = 'How to Choose a House Cleaning Company in Charleston SC: 10 Questions to Ask';
const DESCRIPTION =
  'The 10 questions to ask before you hire a house cleaner in Charleston, Mount Pleasant or Summerville: insurance, background checks, same team, flat rate vs hourly, checklist, guarantee, reviews, and the red flags to walk away from.';

const QUESTIONS = [
  {
    id: 'insurance',
    q: 'Are you insured, and can you send me the certificate?',
    why: 'If a cleaner breaks something or gets hurt in your home, the company’s insurance should cover it, not yours. Ask for the certificate of insurance, not just a "yes".',
    star: `Star Cleaning SC carries ${FACTS.insurance} insurance and is licensed and bonded.`,
  },
  {
    id: 'background',
    q: 'Is every cleaner background-checked?',
    why: 'Someone will be in your home, often while you are at work. A real company checks every team member before the first job, not only the owner.',
    star: 'Every Star Cleaning SC team member is background-checked before joining the team.',
  },
  {
    id: 'same-team',
    q: 'Will the same people clean my home every time?',
    why: 'A regular team learns your home, your pets and your preferences, and you are not handing your key to a stranger every visit.',
    star: 'Recurring clients keep the same trusted team on every visit whenever possible.',
  },
  {
    id: 'flat-rate',
    q: 'Is the price a flat rate or by the hour?',
    why: 'Hourly billing means you only find out the price after the job. A flat rate based on your home’s size and the type of clean lets you compare companies before you book.',
    star: 'Star Cleaning SC charges a flat rate per visit, set by square footage, bedrooms, bathrooms and the type of clean.',
  },
  {
    id: 'checklist',
    q: 'What exactly is included, and what is not?',
    why: 'A standard clean, a deep clean and a move-out clean are very different jobs. Ask for the room-by-room checklist and the list of what is not included (for example inside the oven on a regular visit).',
    star: 'Every Star Cleaning SC service page shows the full room-by-room checklist and what is not included.',
  },
  {
    id: 'supplies',
    q: 'Do you bring your own supplies and equipment?',
    why: 'Most companies bring everything; some independent cleaners expect you to supply products and a vacuum. Ask too whether their products are safe for pets, marble and hardwood.',
    star: 'Star Cleaning SC brings all supplies: HEPA vacuums, color-coded microfiber, pet-safe and stone-safe products.',
  },
  {
    id: 'guarantee',
    q: 'What happens if something is missed?',
    why: 'Look for a written guarantee with a time limit. "Just call us" is not a guarantee.',
    star: `${FACTS.guarantee}.`,
  },
  {
    id: 'reviews',
    q: 'What do your Google reviews say, and how recent are they?',
    why: 'Look at the rating, the number of reviews and how recent they are. Read a few lower ones and how the company answered. Dozens of reviews posted in the same week are a warning sign.',
    star: `Star Cleaning SC is rated ${FACTS.rating} stars from ${FACTS.reviewCount} Google reviews.`,
  },
  {
    id: 'local',
    q: 'Do you know Lowcountry homes?',
    why: 'Charleston homes have their own problems: hard water on shower glass, humidity and mildew, pollen season, marsh sand, heart-pine floors and marble in historic houses. Ask how they clean them.',
    star: `Star Cleaning SC has cleaned Lowcountry homes for ${FACTS.years} years and writes guides on these exact problems (see the links below).`,
  },
  {
    id: 'contact',
    q: 'How do I reach you, and how fast do you answer?',
    why: 'Before you hire, text or call and see how long it takes to get a real person. That is how fast they will answer when you need to reschedule.',
    star: `Star Cleaning SC answers by text or phone at ${FACTS.phone}, ${FACTS.hours}.`,
  },
];

const RED_FLAGS = [
  'No proof of insurance, or "you don’t need it, we’re careful".',
  'A firm price over the phone without asking the size of your home, bedrooms, bathrooms or the last time it was cleaned.',
  'A price far below everyone else’s: the difference usually comes out of insurance, pay or time in your home.',
  'Cash only, no invoice or receipt.',
  'No written checklist and no guarantee.',
  'A different stranger every visit, and nobody can tell you who is coming.',
];

const FAQS = [
  {
    q: 'How do I choose a good house cleaning company in Charleston SC?',
    a: 'Ask ten questions before you book: proof of insurance, background checks for every cleaner, whether the same team comes every time, flat rate or hourly, the written checklist and what is not included, who brings supplies, the guarantee if something is missed, recent Google reviews, experience with Lowcountry homes, and how fast they answer. A company that answers all ten clearly and in writing is usually a safe choice.',
  },
  {
    q: 'Is it better to hire an independent cleaner or a cleaning company?',
    a: 'An independent cleaner can cost less, but you usually take on more risk: no backup if they are sick, often no insurance, and you may be responsible if they get hurt in your home. A company costs a little more and includes insurance, background checks, a replacement team and a guarantee. Our full comparison is in the independent cleaner vs cleaning company guide.',
  },
  {
    q: 'How much should a house cleaning cost in Charleston?',
    a: 'It depends on the home size and the type of clean. As an example, Star Cleaning SC charges a flat rate per visit by square footage; our price page lists every size for weekly, bi-weekly, monthly, deep and move-in / move-out cleaning.',
  },
  {
    q: 'What should I do before the first cleaning?',
    a: 'Pick up clutter from floors and counters, secure valuables and pets, tell the team about anything fragile or off-limits, and leave access instructions. Our 15-minute checklist on preparing for house cleaners covers the rest.',
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'how to choose a house cleaning company charleston sc',
    'questions to ask a house cleaner',
    'best house cleaning service charleston sc',
    'house cleaners mount pleasant sc',
    'maid service summerville sc',
    'hiring a cleaning company checklist',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Star Cleaning SC',
    images: [{ url: IMAGE_URL, alt: IMAGE_ALT }],
    locale: 'en_US',
    type: 'article',
    publishedTime: PUBLISHED,
    modifiedTime: PUBLISHED,
    authors: ['Star Cleaning SC team'],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [IMAGE_URL] },
};

export default function ChooseCleaningCompanyGuide() {
  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${PAGE_URL}#article`,
        isPartOf: { '@id': 'https://www.starcleaningsc.com/#website' },
        headline: TITLE,
        description: DESCRIPTION,
        image: IMAGE_URL,
        datePublished: PUBLISHED,
        dateModified: PUBLISHED,
        inLanguage: 'en-US',
        mainEntityOfPage: PAGE_URL,
        author: { '@type': 'Organization', name: 'Star Cleaning SC team', url: 'https://www.starcleaningsc.com' },
        publisher: { '@id': 'https://www.starcleaningsc.com/#localbusiness' },
        about: { '@id': 'https://www.starcleaningsc.com/#localbusiness' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.starcleaningsc.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.starcleaningsc.com/blog' },
          { '@type': 'ListItem', position: 3, name: 'How to Choose a House Cleaning Company', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }} />
      <Navbar />

      <main className="pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6">
          <nav className="flex items-center text-xs sm:text-sm text-slate-500 gap-2">
            <Link href="/" className="hover:text-star-blue transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-star-blue transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-slate-800 font-medium truncate">Choosing a Cleaning Company</span>
          </nav>
        </div>

        <header className="max-w-4xl mx-auto px-4 sm:px-6 mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-star-blue text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Hiring Guide &bull; Charleston SC
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-slate-900 tracking-tight leading-tight mb-5">
            How to Choose a House Cleaning Company in Charleston SC
            <span className="block text-star-blue mt-1">10 Questions to Ask Before You Hire</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-6">
            The questions that separate a safe, reliable cleaning company from a risky one, with the red flags to walk away from.
            Written by a Lowcountry cleaning company, with our own answers next to each question so you can compare.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-500 border-y border-slate-200 py-3.5">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <Calendar className="w-4 h-4 text-star-blue" />
              <time dateTime="2026-12-14">December 14, 2026</time> &middot; By the Star Cleaning SC team
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-star-blue" />
              7 min read
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-star-blue" />
              Charleston, Mount Pleasant &amp; Summerville
            </span>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-12">
          <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
            <Image src={IMAGE} alt={IMAGE_ALT} fill priority className="object-cover" sizes="(max-width: 896px) 100vw, 896px" />
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm border border-slate-100 space-y-10">
            <div className="p-6 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-star-blue font-bold text-sm uppercase tracking-wide">
                <Sparkles className="w-4 h-4 shrink-0" />
                Short answer
              </div>
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
                To choose a house cleaning company in Charleston, ask for <strong>proof of insurance</strong>, confirm{' '}
                <strong>every cleaner is background-checked</strong>, ask whether <strong>the same team</strong> comes each time, get a{' '}
                <strong>flat-rate price</strong> and a <strong>written room-by-room checklist</strong>, check the{' '}
                <strong>guarantee</strong> if something is missed, and read <strong>recent Google reviews</strong>. Walk away from
                cash-only, uninsured or phone-quote-without-questions offers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h2 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-star-blue" />
                The 10 questions
              </h2>
              <ol className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600 list-decimal list-inside">
                {QUESTIONS.map((x) => (
                  <li key={x.id}>
                    <a href={`#${x.id}`} className="hover:text-star-blue hover:underline">{x.q}</a>
                  </li>
                ))}
              </ol>
            </div>

            {QUESTIONS.map((x, i) => (
              <section key={x.id} id={x.id} className="space-y-3 pt-4 border-t border-slate-100 scroll-mt-28">
                <div className="flex items-center gap-2 text-star-blue text-xs font-bold uppercase tracking-wider">
                  <span className="w-6 h-px bg-star-blue"></span> Question {i + 1}
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">{x.q}</h2>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{x.why}</p>
                <p className="flex items-start gap-2 rounded-xl bg-emerald-50/70 border border-emerald-100 p-4 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong className="text-slate-900">How we answer:</strong> {x.star}</span>
                </p>
              </section>
            ))}

            <section id="red-flags" className="space-y-4 pt-4 border-t border-slate-100">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">Red flags: when to walk away</h2>
              <ul className="space-y-2.5">
                {RED_FLAGS.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="cost" className="space-y-4 pt-4 border-t border-slate-100">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">What it should cost</h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                A fair price depends on the size of your home, the number of bathrooms, how often you book and the type of clean. Compare
                flat-rate quotes for the same home and the same checklist. For real numbers, see{' '}
                <Link href="/house-cleaning-prices-charleston-sc" className="text-star-blue font-bold hover:underline">our house cleaning prices</Link>{' '}
                by home size, and the{' '}
                <Link href="/blog/how-much-does-house-cleaning-cost-in-charleston-sc" className="text-star-blue font-bold hover:underline">Charleston house cleaning cost guide</Link>.
              </p>
            </section>

            <section id="more" className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">Related guides</h2>
              <ul className="space-y-2 text-sm sm:text-base">
                {[
                  ['/blog/independent-cleaner-vs-cleaning-company-charleston-sc', 'Independent cleaner vs. cleaning company in Charleston'],
                  ['/blog/what-house-cleaners-will-not-clean-charleston-sc', 'What house cleaners do not clean'],
                  ['/blog/how-to-prepare-for-house-cleaners-checklist-charleston-sc', 'How to prepare for house cleaners (15-minute checklist)'],
                  ['/blog/what-happens-behind-the-scenes-house-cleaning-charleston-sc', 'What happens behind the scenes of your house cleaning'],
                  ['/blog/how-often-should-you-have-your-house-cleaned-charleston-sc', 'How often should you have your house cleaned?'],
                  ['/reviews', `Star Cleaning SC reviews (${FACTS.rating} stars, ${FACTS.reviewCount} on Google)`],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex items-center gap-1.5 text-star-blue font-semibold hover:underline">
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" /> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section id="faq" className="space-y-4 pt-4 border-t border-slate-100">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-star-blue shrink-0" aria-hidden="true" /> Frequently asked questions
              </h2>
              <div className="space-y-3">
                {FAQS.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-slate-200 bg-slate-50 p-4 open:bg-white">
                    <summary className="cursor-pointer font-bold text-slate-900 text-sm sm:text-base">{f.q}</summary>
                    <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="rounded-2xl bg-star-dark p-6 sm:p-8 text-white text-center">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">Ask us all ten.</h2>
              <p className="mt-2 text-blue-100 text-sm sm:text-base">
                Free quote in about a minute, or text and call us. A real person answers.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/quote" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-star-dark hover:bg-blue-50">
                  Get my free quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
