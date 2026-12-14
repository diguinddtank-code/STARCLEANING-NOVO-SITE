import React from 'react';

/**
 * Single-colour brand marks (lucide has no brand icons). They draw in
 * currentColor and take a className like lucide icons do, so size/colour
 * are set with the same Tailwind classes (h-4 w-4 text-..., etc.).
 */
type BrandIconProps = React.SVGProps<SVGSVGElement> & { className?: string };

const base = (className?: string) => `brand-icon ${className ?? ''}`.trim();

export const FacebookIcon: React.FC<BrandIconProps> = ({ className, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={base(className)} {...props}>
    <path d="M13.5 22v-8.2h2.75l.42-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.6 22.6 0 0 0 14.3 4c-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.77V22h3.33z" />
  </svg>
);

export const InstagramIcon: React.FC<BrandIconProps> = ({ className, ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" className={base(className)} {...props}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.25" />
    <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
  </svg>
);

export const GoogleIcon: React.FC<BrandIconProps> = ({ className, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={base(className)} {...props}>
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

export const WhatsAppIcon: React.FC<BrandIconProps> = ({ className, ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={base(className)} {...props}>
    <path d="M3.6 20.4l1.25-4.1A8.6 8.6 0 1 1 8 19.35L3.6 20.4z" stroke="currentColor" strokeWidth={1.9} strokeLinejoin="round" />
    <path
      fill="currentColor"
      d="M9.06 7.6c.2 0 .38.1.47.29l.78 1.83c.08.2.05.42-.09.58l-.6.7a.4.4 0 0 0-.05.45 6.2 6.2 0 0 0 2.98 2.97.4.4 0 0 0 .45-.06l.69-.6a.55.55 0 0 1 .58-.09l1.83.79c.19.08.3.27.29.47l-.03.62c-.05.86-.83 1.6-1.83 1.48-3.47-.4-6.1-3.03-6.5-6.5-.11-1 .63-1.78 1.49-1.83l.54-.02z"
    />
  </svg>
);

export const YelpIcon: React.FC<BrandIconProps> = ({ className, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={base(className)} {...props}>
    {/* Five-petal burst: one tall petal on top, four short ones around the base. */}
    <rect x="8.6" y="1" width="4.2" height="11.2" rx="2.1" transform="rotate(-12 10.7 12.2)" />
    <rect x="13.6" y="7.9" width="3.6" height="7.4" rx="1.8" transform="rotate(67 15.4 11.6)" />
    <rect x="13.2" y="14.2" width="3.6" height="7.4" rx="1.8" transform="rotate(-42 15 17.9)" />
    <rect x="8.4" y="14.6" width="3.6" height="7.4" rx="1.8" transform="rotate(10 10.2 18.3)" />
    <rect x="3.6" y="11.5" width="3.6" height="7.4" rx="1.8" transform="rotate(-107 5.4 15.2)" />
  </svg>
);
