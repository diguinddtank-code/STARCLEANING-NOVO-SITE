import React from 'react';
import Link from 'next/link';
import { CheckCircle2, MapPin } from 'lucide-react';
import Motion from '@/components/motion/Motion';
import { Eyebrow, Title } from './ui';
import { SIZE_RANGES, money } from '@/lib/pricing';
import { range, PRICES_PATH } from '@/lib/pricesPage';
import { ATTRIBUTES, ADD_ONS, attr } from '@/lib/facts';
import { inPlace, type LocationData } from '@/lib/locationsData';

/**
 * Answer-first blocks of a city page: each one is headed by a real question and answers it on its
 * own, so search engines and AI assistants can quote it. Prices come from lib/pricing.ts.
 */

const ROWS = SIZE_RANGES.slice(0, 9);
const minMax = (pairs: readonly (readonly [number, number])[]) =>
  range([Math.min(...pairs.map((p) => p[0])), Math.max(...pairs.map((p) => p[1]))] as const);

const th = 'px-2.5 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500';
const td = 'px-2.5 py-2.5 text-slate-700 tabular-nums';

export function CityPrices({ l }: { l: LocationData }) {
  const typical = SIZE_RANGES[2];
  return (
    <Motion as="section" className="bg-[#F7F4EF] py-20 lg:py-28" aria-labelledby="city-prices">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Prices</Eyebrow>
            <Title id="city-prices" lead={`How much does house cleaning cost ${inPlace(l)}?`} />
            <p data-anim="up" className="mt-6 text-base leading-relaxed text-slate-700">
              A flat rate per visit, set by the size of the home and the type of clean, not by the hour. For a typical
              1,500–1,850 sq ft home {inPlace(l)}, recurring cleaning costs {range(typical.biweekly)} per visit bi-weekly and{' '}
              {range(typical.weekly)} weekly. A deep clean, for the first visit or a one-time clean, costs{' '}
              {range(typical.options[0].deep)} for a 3 bed / 2.5 bath home of that size. Prices are the same across our
              service area.
            </p>
            <p data-anim="up" className="mt-4 text-sm leading-relaxed text-slate-600">
              No contract. Military families get 10% off. Extras: {ADD_ONS.map((a) => `${a.name.toLowerCase()} ${money(a.price)}`).join(', ')}.
            </p>
            <p data-anim="up" className="mt-4 text-sm">
              <Link href={PRICES_PATH} className="font-semibold text-star-blue underline underline-offset-4">
                Every size and bed/bath combination
              </Link>
            </p>
          </div>
          <div className="space-y-8 lg:col-span-7">
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full border-collapse text-xs sm:text-sm">
                <caption className="px-3 pt-3 text-left text-sm font-bold text-star-dark">Recurring cleaning, per visit</caption>
                <thead>
                  <tr className="bg-slate-50">
                    <th scope="col" className={th}>Home size</th>
                    <th scope="col" className={th}>Weekly</th>
                    <th scope="col" className={th}>Bi-weekly</th>
                    <th scope="col" className={th}>Monthly</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.label} className="border-t border-slate-100">
                      <th scope="row" className="px-2.5 py-2.5 text-left font-semibold text-slate-800">{r.label}</th>
                      <td className={td}>{range(r.weekly)}</td>
                      <td className={td}>{range(r.biweekly)}</td>
                      <td className={td}>{range(r.monthly)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full border-collapse text-xs sm:text-sm">
                <caption className="px-3 pt-3 text-left text-sm font-bold text-star-dark">One-time cleaning, by home size</caption>
                <thead>
                  <tr className="bg-slate-50">
                    <th scope="col" className={th}>Home size</th>
                    <th scope="col" className={th}>Deep clean</th>
                    <th scope="col" className={th}>Move-in / move-out</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.label} className="border-t border-slate-100">
                      <th scope="row" className="px-2.5 py-2.5 text-left font-semibold text-slate-800">{r.label}</th>
                      <td className={td}>{minMax(r.options.map((o) => o.deep))}</td>
                      <td className={td}>{minMax(r.options.map((o) => o.move))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-slate-100 px-3 py-2.5 text-xs text-slate-500">
                The range within a size depends on bedrooms and bathrooms. Homes over 5,000 sq ft are quoted after a walkthrough.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Motion>
  );
}

export function CityAreas({ l }: { l: LocationData }) {
  if (!l.senior) return null;
  return (
    <Motion as="section" className="bg-white py-20 lg:py-28" aria-labelledby="city-areas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Eyebrow>Neighborhoods</Eyebrow>
          <Title id="city-areas" lead={`Which ${l.name} neighborhoods do you clean?`} />
          <p data-anim="up" className="mt-6 text-base leading-relaxed text-slate-700">
            We clean homes across {l.name} (ZIP {l.zips.join(', ')}). Some of the neighborhoods we clean, and what each one
            asks of a cleaning.
          </p>
        </div>
        <ul data-anim="stagger" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {l.senior.areas.map((a) => (
            <li key={a.name} className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-5">
              <h3 className="flex items-center gap-2 font-bold text-star-dark">
                <MapPin className="h-4 w-4 shrink-0 text-star-blue" aria-hidden="true" />
                {a.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.note}</p>
            </li>
          ))}
        </ul>
        {l.senior.alsoServe.length > 0 && (
          <p data-anim="up" className="mt-8 text-sm leading-relaxed text-slate-600">
            We also clean homes in{' '}
            {l.senior.alsoServe.map((t, i) => (
              <React.Fragment key={t.name}>
                {i > 0 && ', '}
                <strong className="text-slate-800">{t.name}</strong> ({t.zip}), {t.note}
              </React.Fragment>
            ))}
            .
          </p>
        )}
      </div>
    </Motion>
  );
}

/**
 * Every city page except Summerville (our home base) uses this instead of the full price tables, checklist and
 * policy list. Those blocks were word for word the same on nine pages; the full versions live on the Summerville
 * page, the price page and the service page, and this links to them.
 */
export function CityEssentials({ l }: { l: LocationData }) {
  const typical = SIZE_RANGES[2];
  const where = inPlace(l);
  return (
    <Motion as="section" className="bg-[#F7F4EF] py-20 lg:py-28" aria-labelledby="city-prices">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-6">
          <Eyebrow>Prices</Eyebrow>
          <Title id="city-prices" lead={`How much does house cleaning cost ${where}?`} />
          <p data-anim="up" className="mt-6 text-base leading-relaxed text-slate-700">
            For a 1,500–1,850 sq ft home {where}: {range(typical.biweekly)} per visit bi-weekly, {range(typical.weekly)} weekly,
            and {range(typical.options[0].deep)} for a deep clean with 3 bedrooms and 2.5 baths. Flat rate, no contract, 10% off
            for military families.
          </p>
          <p data-anim="up" className="mt-4 text-sm">
            <Link href={PRICES_PATH} className="font-semibold text-star-blue underline underline-offset-4">
              Prices for every home size
            </Link>
          </p>
        </div>
        <ul className="space-y-3 lg:col-span-6">
          {[
            { label: `Added for ${l.name} homes`, text: `${l.checklistExtra.standard}.`, href: '/services/residential-cleaning', link: 'See the full checklist' },
            { label: 'Same team', text: attr('same-team').sentence },
            { label: 'If something is missed', text: 'Tell us within 24 hours and we re-clean it, free.' },
          ].map((x) => (
            <li key={x.label} className="flex items-start gap-3 rounded-xl bg-white p-5 text-base leading-relaxed text-slate-700">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>
                <strong className="block text-slate-900">{x.label}</strong>
                {x.text}{' '}
                {x.href && (
                  <Link href={x.href} className="font-semibold text-star-blue underline underline-offset-4">
                    {x.link}
                  </Link>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Motion>
  );
}

const POLICY_KEYS = ['guarantee', 'cancellation', 'insurance', 'team', 'same-team', 'supplies', 'quote', 'languages'];

export function CityPolicies({ l }: { l: LocationData }) {
  return (
    <Motion as="section" className="bg-[#F7F4EF] py-20 lg:py-28" aria-labelledby="city-policies">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <Eyebrow>Policies</Eyebrow>
          <Title id="city-policies" lead="What if something is missed?" />
          <p data-anim="up" className="mt-6 text-base leading-relaxed text-slate-700">
            Call or text within 24 hours and we come back to re-clean it, free. These are the policies for every {l.name} home.
          </p>
        </div>
        <ul className="space-y-3 lg:col-span-7">
          {ATTRIBUTES.filter((a) => POLICY_KEYS.includes(a.key)).map((a) => (
            <li key={a.key} className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>
                <strong className="text-slate-900">{a.label}.</strong> {a.sentence}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Motion>
  );
}
