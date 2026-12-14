import React from 'react';
import PromoClient from './PromoClient';

export const metadata = {
  title: 'Holiday Cleaning Special - Get a Free Quote | Star Cleaning SC',
  description: 'Get your home guest-ready for Christmas and New Year with our Holiday Cleaning Special in Charleston & Summerville, SC. Claim 20% off your first deep clean.',
  alternates: {
    canonical: 'https://www.starcleaningsc.com/promo-quote',
  },
};

export default function PromoQuotePage() {
  return <PromoClient />;
}
