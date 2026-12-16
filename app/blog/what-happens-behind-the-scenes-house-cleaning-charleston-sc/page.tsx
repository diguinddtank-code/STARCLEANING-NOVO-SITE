import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import GuidePost, { guideMetadata, P, linkCls, type GuideConfig, type GuideFaq } from '@/components/blog/GuidePost';
import { FACTS } from '@/lib/site';
import { SOFTWARE } from '@/lib/businessConfig';

const config: GuideConfig = {
  slug: 'what-happens-behind-the-scenes-house-cleaning-charleston-sc',
  title: 'What Happens Behind the Scenes of Your House Cleaning (Charleston SC)',
  h1: ['What Happens Behind the Scenes', 'of Your House Cleaning'],
  description:
    'How a Charleston cleaning company plans your visit: the quote, the team, the notes about your home, the schedule and what happens if something is missed.',
  keywords: [
    'how does a house cleaning service work',
    'how do cleaning companies schedule clients',
    'what to expect from a cleaning service charleston sc',
    'same house cleaner every time',
    'recurring house cleaning charleston sc',
  ],
  eyebrow: 'How we work',
  intro: 'You see a clean house. Here is the part you do not see: how your visit is priced, planned and remembered, from the first message to the next cleaning.',
  crumb: 'Behind the scenes',
  image: '/images/fullteam.png',
  imageAlt: 'The Star Cleaning SC team in uniform',
  published: '2026-12-16',
  readMinutes: 4,
};

export const metadata = guideMetadata(config);

const NOTES = [
  'How to get in: a spare key, garage code or lockbox, and how you want the house locked after.',
  'Pets: their names, where they stay during the visit and which door must stay closed.',
  'Surfaces that need care, such as marble, heart-pine floors or an acrylic shower pan.',
  'Your priorities: extra time in the kitchen, a room to skip, anything fragile.',
];

const FAQS: GuideFaq[] = [
  {
    q: 'How does a house cleaning service work?',
    a: 'You send the size of your home and the type of clean, get a flat-rate price, pick a day, and tell the company how to get in and what matters to you. The team arrives with all supplies, works through a room-by-room checklist and locks up. With a recurring plan, the visit repeats every week, every two weeks or every month.',
  },
  {
    q: 'Will the same cleaners come every time?',
    a: 'Recurring clients of Star Cleaning SC keep the same trusted team whenever possible. The notes about your home are saved with your visit, so if someone new has to step in, they do not start from zero.',
  },
  {
    q: 'What software does Star Cleaning SC use?',
    a: `We use ${SOFTWARE.name}, software for residential cleaning companies, for our schedule, quotes and the notes about each home. It was built inside our own company, so we are not a neutral reviewer.`,
  },
  {
    q: 'What if something is missed?',
    a: 'Tell us within 24 hours and we come back to re-clean the area for free.',
  },
];

export default function BehindTheScenesGuide() {
  const sections = [
    {
      id: 'quote',
      title: 'Before the visit: one price, based on your home',
      body: (
        <P>
          A quote starts with square feet, bedrooms, bathrooms and the type of clean. We charge a flat rate, not by the hour, so you
          know the price before anyone arrives. See{' '}
          <Link href="/house-cleaning-prices-charleston-sc" className={linkCls}>our prices by home size</Link>. The first visit of a
          recurring plan is usually a deep clean, because it takes longer to bring a home to that level than to keep it there.
        </P>
      ),
    },
    {
      id: 'notes',
      title: 'The notes that make the second visit better than the first',
      body: (
        <>
          <P>Most problems in house cleaning are not about cleaning. They are about something nobody wrote down. So we write it down once:</P>
          <ul className="space-y-2.5">
            {NOTES.map((n) => (
              <li key={n} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          <P>
            Not sure what to tell us? Our{' '}
            <Link href="/blog/how-to-prepare-for-house-cleaners-checklist-charleston-sc" className={linkCls}>15-minute preparation checklist</Link>{' '}
            covers it.
          </P>
        </>
      ),
    },
    {
      id: 'schedule',
      title: 'How the schedule keeps your day and your team',
      body: (
        <>
          <P>
            A recurring cleaning is a promise that repeats: same day, same team whenever possible, every one, two or four weeks. Add
            holidays, school breaks and the drive from Summerville to Mount Pleasant, and a paper calendar stops working quickly.
          </P>
          <P>
            We plan ours in{' '}
            <a href={SOFTWARE.url} target="_blank" rel="noopener" className={linkCls}>{SOFTWARE.name}</a>, software made for residential
            cleaning companies. It keeps the recurring schedule, the quotes and the notes about each home in one place. To be open
            about it: it was built inside our own company, out of problems we had on our own busy days.
          </P>
          <P>
            The software organizes the day. People still do the work, and when you call or text, you talk to our team.
          </P>
        </>
      ),
    },
    {
      id: 'after',
      title: 'After the visit: what happens if something is missed',
      body: (
        <P>
          Tell us within 24 hours and we come back to re-clean that area for free. If your priorities change, say so once and we update
          the notes for the next visits. You can read what clients say on our <Link href="/reviews" className={linkCls}>reviews page</Link>{' '}
          ({FACTS.rating} stars from {FACTS.reviewCount} Google reviews).
        </P>
      ),
    },
    {
      id: 'ask',
      title: 'What to ask any cleaning company about this',
      body: (
        <P>
          Ask who is coming, where your access code and notes are kept, and what happens when your regular cleaner is sick. A company
          with a clear answer has a system. The other questions worth asking are in{' '}
          <Link href="/blog/how-to-choose-house-cleaning-company-charleston-sc" className={linkCls}>how to choose a house cleaning company</Link>.
        </P>
      ),
    },
  ];

  return (
    <GuidePost
      config={config}
      shortAnswer={
        <p>
          Behind every visit there are four steps: <strong>a flat-rate quote</strong> based on your home, <strong>notes</strong> on
          access, pets and priorities, <strong>a recurring schedule</strong> that keeps the same team whenever possible, and{' '}
          <strong>a free re-clean within 24 hours</strong> if anything is missed.
        </p>
      }
      sections={sections}
      faqs={FAQS}
      related={[
        ['/blog/how-to-choose-house-cleaning-company-charleston-sc', 'How to choose a house cleaning company: 10 questions'],
        ['/blog/first-recurring-clean-charleston-summerville-sc', 'What to expect from your first recurring clean'],
        ['/blog/should-you-stay-home-during-house-cleaning-charleston-sc', 'Should you stay home during a house cleaning?'],
      ]}
      cta={{ title: 'See how it works in your home.', text: 'Free quote in about a minute. A real person answers.', label: 'Get my free quote' }}
    />
  );
}
