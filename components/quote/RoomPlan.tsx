'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

/**
 * "What we clean, room by room": the plan of a home drawn by hand (SVG). Tapping a room paints it and numbers what is
 * cleaned there; the list on the side says each one, and pointing at a line lights its number. The list is the same one
 * of the estimate the client gets later (CRM, lib/estimateDesign.ts INCLUDED): change both together. Until someone
 * touches it, the plan walks from room to room by itself while on screen (not for who asked for less motion).
 */

type Pin = [x: number, y: number, what: string];
type Room = { id: string; name: string; area: string; pins: Pin[] };

const ROOMS: Room[] = [
  {
    id: 'kitchen',
    name: 'Kitchen',
    area: 'M10 10H340V190H10Z',
    pins: [
      [52, 42, 'Counters and backsplash washed'],
      [148, 42, 'Stovetop and drip pans scrubbed'],
      [283, 78, 'Outside of the appliances cleaned'],
      [313, 32, 'Top of the refrigerator dusted'],
    ],
  },
  {
    id: 'bath',
    name: 'Bathrooms',
    area: 'M440 240H630V430H440Z',
    pins: [
      [540, 395, 'Tub, shower and tiles scrubbed'],
      [471, 268, 'Counters and fixtures sanitized'],
      [511, 268, 'Sinks scrubbed and disinfected'],
      [548, 254, 'Mirrors cleaned'],
    ],
  },
  {
    id: 'bed',
    name: 'Bedrooms',
    area: 'M340 10H630V240H340Z',
    pins: [
      [500, 128, 'Beds made'],
      [474, 48, 'One set of sheets changed'],
    ],
  },
  {
    id: 'rooms',
    name: 'Every room',
    area: 'M10 190H340V430H10Z',
    pins: [
      [186, 310, 'Ceiling fans and light fixtures dusted'],
      [22, 250, 'Blinds, window sills and ledges dusted'],
      [326, 226, 'Moldings and woodwork dusted'],
      [250, 418, 'Baseboards dusted'],
      [24, 206, 'Cobwebs removed'],
      [66, 336, 'Furniture dusted and polished'],
    ],
  },
  {
    id: 'floors',
    name: 'Floors',
    area: 'M340 240H440V430H340Z',
    pins: [
      [372, 268, 'Floors vacuumed and mopped'],
      [390, 362, 'Stairs vacuumed, wood dusted'],
      [421, 262, 'Wastebaskets emptied and relined'],
    ],
  },
];

export default function RoomPlan() {
  const [at, setAt] = useState(0);
  const [hot, setHot] = useState(-1);
  const [auto, setAuto] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const tabs = useRef<HTMLDivElement>(null);
  // On a phone the names scroll sideways: the one on is always in view
  useEffect(() => {
    const row = tabs.current;
    const el = row?.children[at] as HTMLElement | undefined;
    if (row && el && row.scrollWidth > row.clientWidth) row.scrollTo({ left: el.offsetLeft - row.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [at]);

  useEffect(() => {
    const el = box.current;
    // Only beside its list (a computer): on a phone the page would move under the finger
    if (!el || typeof IntersectionObserver === 'undefined' || !window.matchMedia('(min-width: 1024px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting && !touched.current), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setAt((n) => (n + 1) % ROOMS.length), 3600);
    return () => clearInterval(t);
  }, [auto]);

  const go = (i: number) => {
    touched.current = true;
    setAuto(false);
    setHot(-1);
    setAt(i);
  };
  const room = ROOMS[at];

  return (
    <div ref={box} data-motion-skip className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
      <svg viewBox="0 0 640 440" className="w-full select-none" role="group" aria-label="Plan of a home. Pick a room to see what is cleaned there.">
        <rect x="10" y="10" width="620" height="420" rx="6" fill="#fff" />
        {ROOMS.map((r, i) => (
          <path
            key={r.id}
            d={r.area}
            onClick={() => go(i)}
            className="cursor-pointer transition-[fill] duration-500"
            style={{ fill: i === at ? '#dbe6f4' : '#fff' }}
            onMouseEnter={(e) => i !== at && (e.currentTarget.style.fill = '#f0f5fb')}
            onMouseLeave={(e) => i !== at && (e.currentTarget.style.fill = '#fff')}
          />
        ))}
        <g pointerEvents="none">
          <Furniture />
          <Walls />
          {room.pins.map(([x, y, what], i) => (
            <g key={room.id + what} className="qp-pin" style={{ animationDelay: `${120 + i * 70}ms`, transformOrigin: `${x}px ${y}px` }}>
              <circle cx={x} cy={y} r={hot === i ? 17 : 13} className="transition-all duration-200" fill="#004aad" stroke="#fff" strokeWidth="3" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#fff">
                {i + 1}
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="min-w-0">
        <div ref={tabs} className="-mx-4 flex gap-5 overflow-x-auto px-4 [mask-image:linear-gradient(90deg,transparent,#000_20px,#000_calc(100%-44px),transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-y-1 sm:overflow-visible sm:px-0 sm:[mask-image:none]" role="tablist" aria-label="Rooms">
          {ROOMS.map((r, i) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={i === at}
              onClick={() => go(i)}
              className={clsx('relative h-11 shrink-0 whitespace-nowrap text-[15.5px] transition', i === at ? 'font-semibold text-slate-900' : 'text-slate-500 hover:text-slate-900')}
            >
              {r.name}
              <span className={clsx('absolute inset-x-0 bottom-1 h-0.5 origin-left rounded-full bg-star-blue transition-transform duration-300', i === at ? 'scale-x-100' : 'scale-x-0')} />
            </button>
          ))}
        </div>
        {/* As tall as the longest room, so the page never jumps */}
        <ol key={room.id} className="mt-4 lg:min-h-[300px]" onMouseLeave={() => setHot(-1)}>
          {room.pins.map(([, , what], i) => (
            <li key={what} onMouseEnter={() => setHot(i)} className="qp-row flex items-center gap-3.5 border-b border-slate-900/[0.07] py-3 text-[16px] text-slate-800" style={{ animationDelay: `${120 + i * 55}ms` }}>
              <span className="w-4 shrink-0 font-heading text-[15px] font-bold tabular-nums text-star-blue">{i + 1}</span>
              {what}
            </li>
          ))}
        </ol>
      </div>
      <style>{`.qp-pin{animation:qp-pin .42s cubic-bezier(.3,1.5,.5,1) both}@keyframes qp-pin{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}.qp-row{animation:qp-row .4s cubic-bezier(.2,.8,.2,1) both}@keyframes qp-row{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media (max-width:639px){.qp-pin circle{r:17px}.qp-pin text{font-size:19px;transform:translateY(1.5px)}}@media (prefers-reduced-motion:reduce){.qp-pin,.qp-row{animation:none}}`}</style>
    </div>
  );
}

/** Thick lines with the doors left open */
function Walls() {
  return (
    <g fill="none" stroke="#20242e" strokeWidth="7" strokeLinecap="square">
      <path d="M200 430H10V10H630V430H372" />
      <path d="M10 190H96M168 190H340" />
      <path d="M340 10V190M340 300V430" />
      <path d="M340 240H352M424 240H630" />
      <path d="M440 240V292M440 352V430" />
      {/* Windows */}
      <g stroke="#fff" strokeWidth="3">
        <path d="M10 236V300M100 10H196M460 10H540M630 300V360" />
      </g>
      {/* Doors, half open */}
      <g stroke="#a7adba" strokeWidth="1.6" strokeLinecap="round">
        <path d="M96 190V262M96 262A72 72 0 0 0 168 190" />
        <path d="M352 240V168M352 168A72 72 0 0 1 424 240" />
        <path d="M440 292H500M500 292A60 60 0 0 1 440 352" />
        <path d="M200 430V372M200 372A58 58 0 0 1 258 430" opacity="0" />
      </g>
    </g>
  );
}

function Furniture() {
  const line = { fill: '#fff', stroke: '#8d94a3', strokeWidth: 1.8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  return (
    <g {...line}>
      {/* Kitchen: counter, stove, sink, refrigerator, table */}
      <rect x="18" y="18" width="244" height="46" rx="3" />
      <rect x="122" y="18" width="52" height="46" />
      <circle cx="136" cy="31" r="6.5" />
      <circle cx="160" cy="31" r="6.5" />
      <circle cx="136" cy="51" r="6.5" />
      <circle cx="160" cy="51" r="6.5" />
      <rect x="194" y="25" width="50" height="30" rx="7" />
      <path d="M219 21V37" />
      <rect x="268" y="18" width="62" height="58" rx="4" />
      <path d="M268 67H330M276 72H292" />
      <circle cx="238" cy="134" r="27" />
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x="227" y="93" width="22" height="13" rx="5" transform={`rotate(${a + 45} 238 134)`} />
      ))}
      {/* Living room: rug, sofa, coffee table, TV, plant, fan */}
      <rect x="92" y="262" width="178" height="112" rx="6" strokeDasharray="2 5" />
      <rect x="28" y="266" width="54" height="106" rx="10" />
      <path d="M42 266V372M42 319H82" />
      <rect x="118" y="296" width="42" height="46" rx="5" />
      <rect x="316" y="272" width="13" height="92" rx="3" />
      <path d="M312 288V348" />
      <circle cx="42" cy="404" r="12" />
      <path d="M42 404C34 394 32 390 34 384M42 404C50 394 54 392 58 393M42 404C42 392 44 388 47 382" />
      <g opacity=".75" strokeDasharray="4 4">
        <circle cx="222" cy="318" r="28" />
      </g>
      <path d="M222 318L222 296M222 318L241 329M222 318L203 329" />
      <circle cx="222" cy="318" r="4" />
      {/* Bedroom: bed, tables, dresser */}
      <rect x="436" y="20" width="128" height="150" rx="8" />
      <rect x="447" y="30" width="48" height="30" rx="8" />
      <rect x="505" y="30" width="48" height="30" rx="8" />
      <path d="M436 84H564M436 98C470 104 530 92 564 98" />
      <rect x="398" y="20" width="30" height="30" rx="3" />
      <circle cx="413" cy="35" r="8" />
      <rect x="572" y="20" width="30" height="30" rx="3" />
      <circle cx="587" cy="35" r="8" />
      <rect x="596" y="116" width="26" height="92" rx="3" />
      <path d="M596 162H622M609 134V144M609 180V190" />
      {/* Bathroom: vanity, toilet, tub */}
      <rect x="456" y="248" width="104" height="36" rx="4" />
      <ellipse cx="511" cy="268" rx="20" ry="11" />
      <rect x="584" y="248" width="30" height="13" rx="3" />
      <ellipse cx="599" cy="275" rx="12" ry="15" />
      <rect x="452" y="368" width="170" height="54" rx="8" />
      <rect x="461" y="376" width="152" height="38" rx="19" />
      <circle cx="600" cy="395" r="3" />
      {/* Hall: stairs and basket */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M352 ${314 + i * 14}H430`} />
      ))}
      <path d="M352 306V424M430 306V424M391 412V324M385 332L391 323L397 332" />
      <circle cx="421" cy="262" r="10" />
      <circle cx="421" cy="262" r="6" />
    </g>
  );
}
