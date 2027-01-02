import type { Metadata } from 'next';
import RecruitingClient from './RecruitingClient';

export const metadata: Metadata = {
  title: { absolute: 'Painel da equipe | Star Cleaning SC' },
  robots: { index: false, follow: false },
};

export default function RecruitingPage() {
  return <RecruitingClient />;
}
