'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronRight, FileText } from 'lucide-react';
import clsx from 'clsx';
import Image from 'next/image';
import SectionHead from './SectionHead';

/** What happens after the request: three moments, and the text conversation they turn into, played once when seen */
export default function AfterYouAsk() {
  const box = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const all = typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const play = () => [250, 1300, 2700, 4000].forEach((ms, i) => timers.push(setTimeout(() => setN(i + 1), all ? 0 : ms)));
    if (all) {
      play();
      return () => timers.forEach(clearTimeout);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        play();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const steps: [string, string, number][] = [
    ['Tell us about your home', 'Beds, baths, size and how often. About a minute.', 1],
    ['Get your price by text or call', 'We look at your home and send you one exact price. In business hours, within minutes.', 2],
    ['Pick the day', 'Like the price? Tell us when and you are on the schedule.', 4],
  ];
  const bubble = (i: number, mine = false) =>
    clsx('w-fit max-w-[82%] rounded-[20px] px-4 py-2.5 text-[15px] leading-snug transition-all duration-500 ease-out', mine ? 'ml-auto rounded-br-md bg-star-blue text-white' : 'rounded-bl-md bg-white text-slate-800 shadow-[0_1px_2px_rgb(15_23_42/0.06)]', n >= i ? 'opacity-100' : 'translate-y-3 opacity-0');

  return (
    <div data-motion-skip className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div>
        <SectionHead eyebrow="After you ask" title="Your price comes" accent="to your phone." />
        <ol className="mt-8">
          {steps.map(([title, text, on], i) => (
            <li key={title} className="relative flex gap-5 pb-7 last:pb-0">
              {i < 2 && <span className={clsx('absolute left-[15px] top-9 h-[calc(100%-2.5rem)] w-0.5 origin-top rounded-full bg-star-blue transition-transform duration-700', n > on ? 'scale-y-100' : 'scale-y-0')} />}
              <span className={clsx('grid h-8 w-8 shrink-0 place-items-center rounded-full font-heading text-[15px] font-bold transition-colors duration-500', n >= on ? 'bg-star-blue text-white' : 'bg-slate-200 text-slate-600')}>{i + 1}</span>
              <span>
                <span className="block text-[18px] font-semibold leading-8">{title}</span>
                <span className="block text-[15.5px] leading-relaxed text-slate-600">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <figure ref={box} className="mx-auto w-full max-w-[430px]">
        <div className="rounded-[30px] bg-[#eceef2] p-4 sm:p-5">
          <div className="flex flex-col items-center gap-1.5 pb-4 pt-1">
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-white">
              <Image src="/images/logo-gate.png" alt="" width={140} height={110} sizes="40px" className="h-auto w-[34px]" />
            </span>
            <span className="text-[13px] font-medium text-slate-600">Star Cleaning</span>
          </div>
          <div className="space-y-2.5">
            <p className={bubble(1)}>Hi Emma, it&apos;s Star Cleaning. Thanks for telling us about your home.</p>
            <div className={clsx(bubble(2), 'w-[82%] p-1.5')}>
              <span className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#dbe6f4] text-star-blue">
                  <FileText size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-900">Your estimate</span>
                  <span className="block truncate text-[13px] text-slate-500">3 bed, 2 bath home</span>
                </span>
                <ChevronRight size={17} className="shrink-0 text-slate-400" />
              </span>
            </div>
            <p className={bubble(3, true)}>Looks great. Is Thursday open?</p>
            <p className={bubble(4)}>Yes. Thursday at 9 is yours.</p>
          </div>
        </div>
        <figcaption className="mt-3 text-center text-[13px] text-slate-500">An example of the conversation</figcaption>
      </figure>
    </div>
  );
}
