import type { Metadata } from 'next';
import ExitForm from '@/components/team/ExitForm';

// Sent by the office to people leaving the team. Not linked from the site, not in the sitemap.
export const metadata: Metadata = {
  title: { absolute: 'Exit form | Star Cleaning SC' },
  description: 'For Star Cleaning SC team members.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.starcleaningsc.com/exit' },
};

export default function ExitPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-slate-50 px-4 py-8 sm:py-12 flex justify-center items-start">
      <ExitForm />
    </main>
  );
}
