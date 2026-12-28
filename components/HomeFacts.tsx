import React from 'react';
import Link from 'next/link';
import { MapPin, Star, ShieldCheck, RotateCcw, CalendarDays, Clock3, Sparkles, UserRound } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/businessConfig';
import { FACTS } from '@/lib/site';

/**
 * "At a glance" block on the home: the plain facts (who, where, rating, insurance, guarantee) in
 * text, so a visitor and an AI assistant get the same short, quotable answer. No prices here:
 * the home receives ad traffic, which goes through the quote form first.
 */
export default function HomeFacts() {
  const facts = [
    { icon: UserRound, label: 'Who', value: `Veteran-owned, run by ${FACTS.owner}` },
    { icon: MapPin, label: 'Where', value: `Office in ${FACTS.office.neighborhood}, ${FACTS.office.locality}. Serving the Charleston metro` },
    { icon: Star, label: 'Google rating', value: `${FACTS.rating} from ${FACTS.reviewCount} reviews` },
    { icon: CalendarDays, label: 'Experience', value: `${FACTS.years} years in Lowcountry homes` },
    { icon: ShieldCheck, label: 'Protection', value: `${FACTS.insurance}, background-checked team` },
    { icon: RotateCcw, label: 'Guarantee', value: 'Free re-clean within 24 hours' },
    { icon: Sparkles, label: 'Services', value: 'Recurring, deep, move-in/out, Airbnb, office' },
    { icon: Clock3, label: 'Hours', value: BUSINESS_CONFIG.hours.scheduleText },
  ];

  return (
    <section className="bg-white py-16 lg:py-24" aria-labelledby="home-facts-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-star-blue" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-star-blue">At a glance</span>
          </div>
          <h2 id="home-facts-title" className="font-serif text-3xl font-medium leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Star Cleaning SC, <span className="italic text-star-blue">in a few lines.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Star Cleaning SC is a veteran-owned house cleaning company with its office in {FACTS.office.neighborhood}, {FACTS.office.locality}. We clean homes
            across Berkeley, Charleston and Dorchester counties: Charleston, Mount Pleasant, Summerville, North Charleston, Daniel Island, James Island, Johns Island,
            West Ashley, Goose Creek, Hanahan and Ladson. Families book us weekly, bi-weekly or monthly, or for a one-time deep, move-in or
            move-out clean. We are rated {FACTS.rating} stars from {FACTS.reviewCount} Google reviews.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-3 bg-[#FAFAF8] p-5">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-star-blue" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">{label}</dt>
                <dd className="mt-1 text-[15px] font-bold leading-snug text-star-dark">{value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-sm text-slate-500">
          More about us: <Link prefetch={false} href="/about-us" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">our story</Link>,{' '}
          <Link prefetch={false} href="/services" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">services</Link> and{' '}
          <Link prefetch={false} href="/locations" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">service areas</Link>. Comparing companies? What to ask in{' '}
          <Link prefetch={false} href="/best-house-cleaning-summerville-sc" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">Summerville</Link>,{' '}
          <Link prefetch={false} href="/best-house-cleaning-charleston-sc" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">Charleston</Link> and{' '}
          <Link prefetch={false} href="/best-house-cleaning-mount-pleasant-sc" className="font-semibold text-star-blue underline decoration-star-blue/30 underline-offset-4">Mount Pleasant</Link>.
        </p>
      </div>
    </section>
  );
}
