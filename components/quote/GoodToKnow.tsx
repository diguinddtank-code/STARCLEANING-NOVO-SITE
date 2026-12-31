import { Plus } from 'lucide-react';
import SectionHead from './SectionHead';

/** The doubts someone has before asking for a price. Every answer is a fact of the site (lib/facts.ts, FAQ). */
const QUESTIONS: [string, string][] = [
  ['Will I see the price here?', 'No. Every home is different, so we look at yours and text or call you with one exact price. In business hours that takes minutes.'],
  ['Do I need a card to ask?', 'No card and no commitment. You decide after you see the price.'],
  ['What is different on the first visit?', 'With a regular plan, the first visit is a deep clean. After that, each visit keeps your home that way.'],
  ['Do I need to be home?', 'No. Most of our clients give us a key, a garage code or a lockbox code.'],
  ['Can I stop or change the plan?', 'Yes. There is no contract. To cancel or reschedule a visit, give us 24 hours\u2019 notice.'],
];

export default function GoodToKnow() {
  return (
    <div data-motion-skip className="grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.35fr]">
      <div>
        <SectionHead eyebrow="Before you ask" title="Good to" accent="know." />
        <a href="#quote-form" className="mt-8 hidden lg:inline-flex items-center justify-center px-8 py-4 bg-star-blue hover:bg-star-dark text-white font-bold rounded-xl shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.985]">
          Get my price
        </a>
      </div>
      <div>
        {QUESTIONS.map(([q, a], i) => (
          <details key={q} name="quote-questions" open={i === 0} className="group border-b border-slate-200 first:border-t">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] sm:text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
              {q}
              <Plus className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="max-w-[56ch] pb-6 text-base leading-relaxed text-slate-600">{a}</p>
          </details>
        ))}
        <a href="#quote-form" className="mt-8 flex lg:hidden items-center justify-center px-8 py-4 bg-star-blue text-white font-bold rounded-xl shadow-md active:scale-[0.985]">
          Get my price
        </a>
      </div>
    </div>
  );
}
