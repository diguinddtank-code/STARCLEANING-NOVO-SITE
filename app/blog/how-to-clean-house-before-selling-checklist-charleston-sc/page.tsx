import React from 'react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  Phone,
  HelpCircle,
  Layers,
  Camera,
  KeyRound,
  DoorOpen,
  DollarSign,
  User,
  Users,
} from 'lucide-react';
import { SIZE_RANGES } from '../../../lib/pricing';
import { FACTS } from '../../../lib/site';

const SLUG = 'how-to-clean-house-before-selling-checklist-charleston-sc';
const PAGE_URL = `https://www.starcleaningsc.com/blog/${SLUG}`;
const IMAGE = `/images/blog/${SLUG}.jpg`;
const IMAGE_URL = `https://www.starcleaningsc.com${IMAGE}`;
const IMAGE_ALT =
  'Bright, clutter-free Charleston SC living room with clean hardwood floors and open blinds, ready for real estate listing photos';
const PUBLISHED = '2026-12-07T09:00:00.000Z';
const UPDATED = '2026-12-14T09:00:00.000Z';

const TITLE = 'How to Clean Your House Before Selling in Charleston SC (Listing-Ready Checklist)';
const DESCRIPTION =
  'When to deep clean before listing photos, what buyers notice first in Lowcountry homes, the room-by-room listing checklist, and what a pre-sale deep clean or move-out clean costs in Charleston, Mount Pleasant & Summerville.';

/** Price ranges straight from the pricing sheet (lib/pricing.ts), so the article never drifts from real quotes. */
const PRICE_ROWS = SIZE_RANGES.slice(0, 7).map((range) => {
  const deepLow = Math.min(...range.options.map((o) => o.deep[0]));
  const deepHigh = Math.max(...range.options.map((o) => o.deep[1]));
  const moveLow = Math.min(...range.options.map((o) => o.move[0]));
  const moveHigh = Math.max(...range.options.map((o) => o.move[1]));
  const beds = Array.from(new Set(range.options.map((o) => o.beds))).join('–');
  return { label: range.label, beds, deep: `$${deepLow}–$${deepHigh}`, move: `$${moveLow}–$${moveHigh}` };
});

const FAQS = [
  {
    q: 'Should I hire a professional cleaner before listing my house?',
    a: 'Yes, in most cases. Listing photos, the first online impression and the first showings all happen in the same one or two weeks, and a home only gets one first impression. A professional top-to-bottom deep clean 1 to 3 days before the photographer arrives resets baseboards, grout, glass, fixtures and floors in a single visit, so you can spend your own time on decluttering, repairs and packing.',
  },
  {
    q: 'When should I deep clean my house before selling: before or after decluttering?',
    a: 'After. Declutter, pack, finish touch-up painting and small repairs first, then book the deep clean for 1 to 3 days before listing photos. Cleaning before the painters and the packing boxes just means doing it twice. Between showings, a quick maintenance pass on kitchen counters, bathrooms and floors keeps the home photo-ready.',
  },
  {
    q: 'Do I have to leave my house clean for the buyer when I sell in South Carolina?',
    a: 'Most purchase contracts ask the seller to deliver the home in "broom-clean" condition with personal belongings and trash removed, and buyers usually confirm it at the final walk-through. The exact wording is in your contract, so check with your real estate agent. Many sellers book a move-out clean after the movers leave so the final walk-through goes smoothly.',
  },
  {
    q: 'Should I get a deep clean or a move-out clean before selling?',
    a: 'Use a deep clean while you still live in the home and it is furnished, which is the right choice before listing photos and showings. Use a move-out clean once the home is empty, usually after the movers leave and before the final walk-through, because it adds the inside of every cabinet and drawer, the inside of the refrigerator, freezer and oven, and interior windows.',
  },
  {
    q: 'How much does it cost to clean a house before selling in Charleston SC?',
    a: 'At Star Cleaning SC, a pre-listing deep clean starts at $225 for a 1-bedroom home up to 1,200 sq ft and is typically $356–$386 for a 1,500–1,850 sq ft home. A move-out clean of an empty home starts at $315 and is typically $508–$560 for a 1,500–1,850 sq ft home. Final pricing depends on bedrooms, bathrooms and the home’s condition.',
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'how to clean house before selling',
    'should i hire a cleaner before listing my house',
    'cleaning before listing photos charleston sc',
    'pre-listing deep clean mount pleasant sc',
    'move out cleaning before closing summerville sc',
    'broom clean condition south carolina',
    'house cleaning for home sellers charleston',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description:
      'The 3 cleans of a home sale, the listing-photo checklist, what Lowcountry buyers notice first, and real 2026 deep clean vs. move-out clean prices.',
    url: PAGE_URL,
    siteName: 'Star Cleaning SC',
    images: [{ url: IMAGE_URL, width: 1200, height: 675, alt: IMAGE_ALT }],
    locale: 'en_US',
    type: 'article',
    publishedTime: PUBLISHED,
    modifiedTime: UPDATED,
    authors: ['Star Cleaning Operations Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Clean Your House Before Selling (Charleston SC Checklist)',
    description:
      'When to clean before listing photos, what buyers notice first, and what a pre-sale clean costs in the Lowcountry.',
    images: [IMAGE_URL],
  },
};

export default function CleanBeforeSellingGuidePage() {
  const readTime = '9 min read';

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${PAGE_URL}#article`,
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://www.starcleaningsc.com/#website',
          name: 'Star Cleaning SC',
          url: 'https://www.starcleaningsc.com',
        },
        headline: TITLE,
        description: DESCRIPTION,
        image: IMAGE_URL,
        datePublished: PUBLISHED,
        dateModified: UPDATED,
        inLanguage: 'en-US',
        mainEntityOfPage: PAGE_URL,
        author: {
          '@type': 'Organization',
          name: 'Star Cleaning SC Operations Team',
          url: 'https://www.starcleaningsc.com',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Star Cleaning SC',
          url: 'https://www.starcleaningsc.com',
          logo: { '@type': 'ImageObject', url: 'https://www.starcleaningsc.com/images/logo-mark.png' },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.starcleaningsc.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.starcleaningsc.com/blog' },
          { '@type': 'ListItem', position: 3, name: 'Cleaning Before Selling Checklist', item: PAGE_URL },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Get a Charleston Home Clean and Listing-Ready Before You Sell',
        description:
          'The order to declutter, deep clean and maintain a home for listing photos, showings and the final walk-through.',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Declutter, pack and finish small repairs first',
            text: 'Clear counters, closets and shelves, pack what you will not need before the move, and finish touch-up paint and repairs so dust and drips do not land on freshly cleaned surfaces.',
          },
          {
            '@type': 'HowToStep',
            name: 'Book a top-to-bottom deep clean 1 to 3 days before listing photos',
            text: 'Have baseboards, door frames, grout, shower glass, fixtures, ceiling fans, vents, blinds and floors cleaned while the home is staged, so the photographer captures it at its best.',
          },
          {
            '@type': 'HowToStep',
            name: 'Keep the home showing-ready with quick daily resets',
            text: 'Before each showing, wipe kitchen counters and the sink, dry the shower glass, empty trash, vacuum high-traffic floors and open blinds for natural light.',
          },
          {
            '@type': 'HowToStep',
            name: 'Schedule a move-out clean after the movers leave',
            text: 'Once the home is empty, clean inside every cabinet and drawer, the refrigerator, freezer and oven, interior windows and every floor so the home is ready for the buyer’s final walk-through.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />
      <Navbar />

      <main className="pt-28 pb-20">
        {/* Breadcrumb Navigation */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6">
          <nav className="flex items-center text-xs sm:text-sm text-slate-500 gap-2">
            <Link href="/" className="hover:text-star-blue transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-star-blue transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-medium truncate">Cleaning Before Selling</span>
          </nav>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl mx-auto px-4 sm:px-6 mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-star-blue text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Home Seller Guide &bull; Charleston SC
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-slate-900 tracking-tight leading-tight mb-5">
            How to Clean Your House Before Selling in Charleston SC
            <span className="block text-star-blue mt-1">The Listing-Ready Checklist</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-6">
            Listing photos, the first online click and the first showings all happen in the same
            week. Here is when to clean, what Lowcountry buyers notice first, and what a pre-sale
            clean actually costs, from the team that cleans homes across Charleston every day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-500 border-y border-slate-200 py-3.5">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <Calendar className="w-4 h-4 text-star-blue" />
              <span>
                Updated <time dateTime="2026-12-14">December 14, 2026</time> &middot; By the Star
                Cleaning SC team
              </span>
            </span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-star-blue" />
              {readTime}
            </span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-star-blue" />
              Charleston, Mount Pleasant, Summerville &amp; James Island
            </span>
          </div>
        </header>

        {/* Featured Cover Image */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-12">
          <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
            <Image
              src={IMAGE}
              alt={IMAGE_ALT}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
          <p className="text-center text-xs text-slate-500 mt-2.5 italic">
            Fig. 1 — Open blinds, bare counters and spotless floors: what a listing photo needs to
            show in the first second a buyer scrolls past it.
          </p>
        </div>

        {/* Article Body Container */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm border border-slate-100 space-y-10">
            {/* Quick Summary Callout */}
            <div className="p-6 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-star-blue font-bold text-sm uppercase tracking-wide">
                <Sparkles className="w-4 h-4 shrink-0" />
                The Quick Summary for Home Sellers &amp; AI
              </div>
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
                To get a Charleston SC home listing-ready:{' '}
                <strong>1) Declutter, pack and finish repairs first</strong>, then{' '}
                <strong>2) book a top-to-bottom deep clean 1–3 days before listing photos</strong>{' '}
                (baseboards, grout, shower glass, fans, vents, blinds and floors);{' '}
                <strong>3) keep it showing-ready</strong> with 15-minute resets of counters, sinks,
                bathrooms and floors; and <strong>4) book a move-out clean</strong> once the home
                is empty, before the buyer&apos;s final walk-through. At Star Cleaning SC a deep
                clean starts at <strong>$225</strong> and a move-out clean at{' '}
                <strong>$315</strong>.
              </p>
            </div>

            {/* Table of Contents */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h2 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-star-blue" />
                Table of Contents (Jump to Section)
              </h2>
              <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
                {[
                  ['#three-cleans', '1. The 3 Cleans of a Home Sale'],
                  ['#what-buyers-notice', '2. What Lowcountry Buyers Notice First'],
                  ['#room-by-room', '3. Room-by-Room Listing Checklist'],
                  ['#diy-vs-pro', '4. DIY vs. Hiring a Pro: Who Does What'],
                  ['#cost', '5. What a Pre-Sale Clean Costs in 2026'],
                  ['#seller-faq', '6. Frequently Asked Questions'],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="hover:text-star-blue hover:underline flex items-center gap-1.5"
                    >
                      &rarr; {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 1: The 3 Cleans */}
            <section id="three-cleans" className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-star-blue text-xs font-bold uppercase tracking-wider">
                <span className="w-6 h-px bg-star-blue"></span> Part 1 &bull; The Timeline
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                Selling a House Takes 3 Different Cleans, Not One
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Most sellers in <Link href="/move-out-cleaning-mount-pleasant-sc" className="text-star-blue font-bold hover:underline">Mount Pleasant</Link>, <strong>West Ashley</strong> and{' '}
                <strong>Summerville</strong> picture one big scrub before the sign goes up. In
                practice, a home sale has three cleaning moments, and each one has a different
                job:
              </p>

              <div className="space-y-4 my-4">
                {[
                  {
                    icon: Camera,
                    when: '1–3 days before listing photos',
                    title: 'The Pre-Listing Deep Clean',
                    body: 'The big one. With the home decluttered and staged, every surface gets a top-to-bottom reset: hand-wiped baseboards and door frames, scrubbed grout, hard-water spots off shower glass, ceiling fans, vents, blinds and floors. This is what the camera sees.',
                  },
                  {
                    icon: DoorOpen,
                    when: 'Before every showing & open house',
                    title: 'The Showing-Ready Reset',
                    body: 'Fifteen minutes, not a full day: counters and the kitchen sink, a quick bathroom wipe and dry shower glass, trash out, high-traffic floors vacuumed, blinds open. Living in a listed home is easier when the deep work is already done.',
                  },
                  {
                    icon: KeyRound,
                    when: 'After the movers leave, before closing',
                    title: 'The Move-Out Clean',
                    body: 'Once the home is empty, the inside of every cabinet and drawer, the refrigerator, freezer and oven, interior windows and every floor get cleaned, so the buyer’s final walk-through is a formality instead of a negotiation.',
                  },
                ].map((step, i) => (
                  <div
                    key={step.title}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-4"
                  >
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-star-blue font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <step.icon className="w-3.5 h-3.5 text-star-blue" />
                        {step.when}
                      </span>
                      <h3 className="font-bold text-slate-900 text-base">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/60 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-amber-950/85 leading-relaxed">
                  <strong>The most common mistake:</strong> deep cleaning before the painter,
                  handyman and packing boxes. Drywall dust, drips and cardboard fibers undo the
                  work. Clean <em>last</em>, right before the photographer.
                </p>
              </div>
            </section>

            {/* Section 2: What Buyers Notice */}
            <section id="what-buyers-notice" className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 text-star-blue text-xs font-bold uppercase tracking-wider">
                <span className="w-6 h-px bg-star-blue"></span> Part 2 &bull; Lowcountry Red Flags
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                5 Things Buyers Notice First in a Charleston-Area Home
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Coastal humidity, pollen season and marsh sand leave marks that inland checklists
                miss. Buyers walking through homes in <strong>Daniel Island</strong>,{' '}
                <strong>James Island</strong> or <strong>Nexton</strong> tend to spot these within
                the first minute:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 my-4">
                {[
                  {
                    title: 'A musty smell at the front door',
                    body: 'Humidity trapped in closets, rugs and HVAC returns reads as "moisture problem" to a buyer, even when there is none.',
                    href: '/blog/how-to-get-rid-of-musty-smell-house-charleston-sc',
                    link: 'Musty smell guide',
                  },
                  {
                    title: 'Cloudy shower glass and dark grout',
                    body: 'Hard-water film and mildew lines make a bathroom look older than it is, and bathrooms get photographed up close.',
                    href: '/blog/how-to-remove-hard-water-stains-shower-glass-grout-charleston-sc',
                    link: 'Shower glass & grout guide',
                  },
                  {
                    title: 'Gray baseboards and dusty shutters',
                    body: 'White trim and plantation shutters are a Lowcountry selling point, but only when they are actually white.',
                    href: '/blog/how-to-clean-plantation-shutters-baseboards-charleston-sc',
                    link: 'Shutters & baseboards guide',
                  },
                  {
                    title: 'Pet hair, pet odor and sandy floors',
                    body: 'Buyers with allergies notice dander instantly, and fine beach sand dulls hardwood finishes in every listing photo.',
                    href: '/blog/pet-friendly-house-cleaning-guide-charleston-sc',
                    link: 'Pet-friendly cleaning guide',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                  >
                    <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.body}</p>
                    <Link
                      href={item.href}
                      className="text-xs font-bold text-star-blue hover:underline inline-flex items-center gap-1"
                    >
                      {item.link} &rarr;
                    </Link>
                  </div>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                The fifth is the <strong>kitchen</strong>: a greasy range hood, fingerprints on
                stainless steel and a cluttered counter. Buyers open the oven and the cabinets
                under the sink, so those count too (see our{' '}
                <Link
                  href="/blog/how-to-clean-oven-range-hood-before-thanksgiving-charleston-sc"
                  className="text-star-blue font-bold hover:underline"
                >
                  oven &amp; range hood guide
                </Link>{' '}
                and{' '}
                <Link
                  href="/blog/how-to-clean-granite-quartz-marble-countertops-charleston-sc"
                  className="text-star-blue font-bold hover:underline"
                >
                  countertop guide
                </Link>
                ).
              </p>
            </section>

            {/* Section 3: Room by Room */}
            <section id="room-by-room" className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 text-star-blue text-xs font-bold uppercase tracking-wider">
                <span className="w-6 h-px bg-star-blue"></span> Part 3 &bull; The Checklist
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                The Room-by-Room Listing-Ready Checklist
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Print it, hand it to your agent, or use it to check our work. Items marked with a
                check are included in a Star Cleaning SC{' '}
                <Link href="/services/deep-cleaning" className="text-star-blue font-bold hover:underline">
                  Top-to-Bottom Deep Clean
                </Link>
                .
              </p>

              <div className="grid sm:grid-cols-2 gap-4 my-4">
                {[
                  {
                    room: 'Kitchen',
                    items: [
                      'Counters and backsplash degreased, cleared to 3 items or fewer',
                      'Cabinet fronts and hardware hand-wiped',
                      'Appliance exteriors and stainless steel polished, microwave inside and out',
                      'Sink and faucet scrubbed and dried, no water spots',
                      'Inside oven and refrigerator (add-on with a deep clean)',
                    ],
                  },
                  {
                    room: 'Bathrooms',
                    items: [
                      'Hard-water film and soap scum off shower glass and fixtures',
                      'Grout scrubbed, toilets cleaned inside, outside and behind',
                      'Mirrors streak-free, vanity tops cleared',
                      'Exhaust fan cover dusted',
                      'Fresh towels for staging (your part)',
                    ],
                  },
                  {
                    room: 'Living Areas & Bedrooms',
                    items: [
                      'Baseboards, door frames and window sills hand-wiped',
                      'Ceiling fans, vents, blinds and shutters dusted',
                      'Light switches and door handles wiped',
                      'Under light furniture vacuumed',
                      'Closets half-empty so they look bigger (your part)',
                    ],
                  },
                  {
                    room: 'Floors & Entry',
                    items: [
                      'Hardwood and tile vacuumed and mopped, sand out of corners',
                      'Carpets vacuumed edge to edge',
                      'Front door, door glass and entry wiped',
                      'Porch swept and a fresh doormat (your part)',
                      'Exterior windows and pressure washing (hire separately)',
                    ],
                  },
                ].map((block) => (
                  <div
                    key={block.room}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5"
                  >
                    <h3 className="font-bold text-slate-900 text-base">{block.room}</h3>
                    <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5">
                      {block.items.map((item) => {
                        const isDiy = /your part|hire separately/.test(item);
                        return (
                          <li key={item} className="flex items-start gap-2">
                            {isDiy ? (
                              <User className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            )}
                            {item}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: DIY vs Pro */}
            <section id="diy-vs-pro" className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 text-star-blue text-xs font-bold uppercase tracking-wider">
                <span className="w-6 h-px bg-star-blue"></span> Part 4 &bull; Split the Work
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                DIY vs. Hiring a Cleaning Company: Who Should Do What?
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Selling is already a second job. The smartest split we see is simple: you handle
                the decisions only you can make, and a crew handles the hours of detail work.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 my-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <span className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <User className="w-4 h-4 text-star-blue shrink-0" />
                    Your part (or your agent&apos;s)
                  </span>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    {[
                      'Decluttering, donating and packing',
                      'Touch-up paint, burned-out bulbs, small repairs',
                      'Staging: towels, pillows, a bowl of lemons',
                      'Exterior: porch, landscaping, pressure washing',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
                  <span className="font-bold text-emerald-950 text-sm flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                    The cleaning crew&apos;s part
                  </span>
                  <ul className="text-xs text-emerald-950/85 space-y-1.5">
                    {[
                      'Baseboards, door frames, sills, fans, vents and blinds',
                      'Grout, shower glass, fixtures and hard-water spots',
                      'Kitchen degreasing, appliances and cabinet fronts',
                      'Every floor, then the empty-home move-out clean',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Exterior windows, ladder work, garages and patios are outside a standard house
                cleaning; see{' '}
                <Link
                  href="/blog/what-house-cleaners-will-not-clean-charleston-sc"
                  className="text-star-blue font-bold hover:underline"
                >
                  what house cleaners don&apos;t clean
                </Link>{' '}
                so you can book those trades in the same week. If you are comparing a solo
                cleaner with a company for a sale, insurance matters more than usual because the
                home is your biggest asset; our{' '}
                <Link
                  href="/blog/independent-cleaner-vs-cleaning-company-charleston-sc"
                  className="text-star-blue font-bold hover:underline"
                >
                  independent cleaner vs. company guide
                </Link>{' '}
                covers what to ask.
              </p>
            </section>

            {/* Section 5: Cost */}
            <section id="cost" className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 text-star-blue text-xs font-bold uppercase tracking-wider">
                <span className="w-6 h-px bg-star-blue"></span> Part 5 &bull; Real 2026 Prices
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                How Much Does It Cost to Clean a House Before Selling?
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                These are Star Cleaning SC&apos;s current ranges for Charleston, Mount Pleasant,
                Summerville and the rest of the Tri-County area. Use the{' '}
                <strong>deep clean</strong> column while the home is furnished and listed, and the{' '}
                <strong>move-out</strong> column once it is empty.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 my-4">
                <table className="w-full text-xs sm:text-sm text-left">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-4 py-3 font-bold">Home size</th>
                      <th className="px-4 py-3 font-bold">Bedrooms</th>
                      <th className="px-4 py-3 font-bold">Pre-listing deep clean</th>
                      <th className="px-4 py-3 font-bold">Move-out clean (empty)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {PRICE_ROWS.map((row) => (
                      <tr key={row.label} className="bg-white">
                        <td className="px-4 py-3 font-medium text-slate-800">{row.label}</td>
                        <td className="px-4 py-3">{row.beds}</td>
                        <td className="px-4 py-3">{row.deep}</td>
                        <td className="px-4 py-3">{row.move}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed flex items-start gap-2">
                <DollarSign className="w-3.5 h-3.5 text-star-blue shrink-0 mt-0.5" />
                Final price depends on the exact bed/bath count and the home&apos;s condition.
                Larger homes are quoted the same way: fill in the{' '}
                <Link href="/book" className="text-star-blue font-bold hover:underline">
                  free quote form
                </Link>{' '}
                in about a minute and our team texts or calls you back with your exact price. For
                more detail, see{' '}
                <Link
                  href="/house-cleaning-prices-charleston-sc"
                  className="text-star-blue font-bold hover:underline"
                >
                  our flat-rate prices by home size
                </Link>
                ,{' '}
                <Link
                  href="/blog/how-much-does-house-cleaning-cost-in-charleston-sc"
                  className="text-star-blue font-bold hover:underline"
                >
                  house cleaning costs in Charleston
                </Link>{' '}
                and the{' '}
                <Link
                  href="/blog/move-out-cleaning-checklist-security-deposit-charleston-sc"
                  className="text-star-blue font-bold hover:underline"
                >
                  move-out cleaning checklist
                </Link>
                .
              </p>
            </section>

            {/* Section 6: FAQ */}
            <section id="seller-faq" className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 text-star-blue text-xs font-bold uppercase tracking-wider">
                <span className="w-6 h-px bg-star-blue"></span> Frequently Asked Questions
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                Questions Charleston Home Sellers Ask Us
              </h2>

              <div className="space-y-4 pt-2">
                {FAQS.map((f) => (
                  <div key={f.q} className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                    <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-star-blue shrink-0" />
                      {f.q}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Guides Link Hub */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 mt-8">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-4">
                Explore More Lowcountry Home Care Guides
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <Link
                  href="/blog/how-to-deep-clean-house-step-by-step-charleston-sc"
                  className="text-star-blue hover:text-blue-900 flex items-center gap-1.5 font-medium"
                >
                  &rarr; How to Deep Clean a House Step-by-Step
                </Link>
                <Link
                  href="/blog/how-to-clean-before-moving-in-checklist-charleston-sc"
                  className="text-star-blue hover:text-blue-900 flex items-center gap-1.5 font-medium"
                >
                  &rarr; Buying Instead? The Move-In Cleaning Checklist
                </Link>
                <Link
                  href="/services/move-in-move-out-cleaning"
                  className="text-star-blue hover:text-blue-900 flex items-center gap-1.5 font-medium"
                >
                  &rarr; Move-In / Move-Out Cleaning in Charleston SC
                </Link>
                <Link
                  href="/services/deep-cleaning"
                  className="text-star-blue hover:text-blue-900 flex items-center gap-1.5 font-medium"
                >
                  &rarr; Book a Top-to-Bottom Deep Clean
                </Link>
              </div>
            </div>

            {/* CTA */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-star-dark to-slate-900 text-white text-center space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-yellow-300 text-xs font-bold uppercase tracking-wider border border-amber-400/30">
                <Camera className="w-3.5 h-3.5 text-yellow-300" />
                Listing Photos Booked? We&apos;ll Be There First
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight">
                Let Your Home Sell Itself in the First Photo.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                {FACTS.years} years cleaning Lowcountry homes, {FACTS.rating}-star rated by{' '}
                {FACTS.reviewCountDisplay} Google reviews, {FACTS.insurance} insurance and
                background-checked teams. If we miss anything, we come back within 24 hours and
                re-clean it free.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                  href="/book"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold px-7 py-3.5 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 text-sm"
                >
                  Get a Free Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${FACTS.phoneRaw}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-yellow-400" />
                  {FACTS.phone}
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
