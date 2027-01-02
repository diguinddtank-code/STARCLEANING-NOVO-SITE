"use client";

import React from 'react';
import { Check, TriangleAlert, type LucideIcon } from 'lucide-react';
import { LANGS, type Lang } from '@/lib/team';

/* Fields shared by the job application (/careers) and the exit form (/exit). */

const labelClass = 'block text-xs font-bold text-gray-700 mb-1.5 ml-1 uppercase tracking-wider';
export const boxClass =
  'w-full bg-gray-50 border rounded-xl text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00b4db]/50 focus:border-[#00b4db] transition-all text-base sm:text-sm font-medium shadow-sm';

export function FieldError({ id, children }: { id?: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 ml-1 flex items-center gap-1.5 text-xs font-bold text-red-600">
      <TriangleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {children}
    </p>
  );
}

const Star = () => <span className="text-blue-500" aria-hidden="true">*</span>;

type Change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

export function InputGroup({ label, name, type = 'text', icon: Icon, placeholder, value, onChange, required = false, error, autoComplete }: {
  label: string; name: string; type?: string; icon: LucideIcon; placeholder?: string; value: string; onChange: Change;
  required?: boolean; error?: string; autoComplete?: string;
}) {
  return (
    <div className="mb-4" data-field={name}>
      <label htmlFor={`f-${name}`} className={labelClass}>{label} {required && <Star />}</label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Icon className="h-[1em] w-[1em] shrink-0 text-gray-400" aria-hidden="true" />
        </div>
        <input
          id={`f-${name}`}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `e-${name}` : undefined}
          className={`${boxClass} min-h-12 pl-11 pr-4 py-3 ${error ? 'border-red-400' : 'border-gray-200'}`}
        />
      </div>
      <FieldError id={`e-${name}`}>{error}</FieldError>
    </div>
  );
}

export function TextGroup({ label, name, placeholder, value, onChange, required = false, error, rows = 3 }: {
  label: string; name: string; placeholder?: string; value: string; onChange: Change; required?: boolean; error?: string; rows?: number;
}) {
  return (
    <div className="mb-4" data-field={name}>
      <label htmlFor={`f-${name}`} className={labelClass}>{label} {required && <Star />}</label>
      <textarea
        id={`f-${name}`}
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `e-${name}` : undefined}
        className={`${boxClass} px-4 py-3 resize-none ${error ? 'border-red-400' : 'border-gray-200'}`}
      />
      <FieldError id={`e-${name}`}>{error}</FieldError>
    </div>
  );
}

const COLS: Record<number, string> = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-1 sm:grid-cols-3' };

/** One choice (radio) or several (checkbox, pass an array as value). */
export function ChoiceGroup({ label, name, options, value, onChange, required = false, cols = 1, error }: {
  label: string; name: string; options: { label: string; value: string }[]; value: string | string[]; onChange: Change;
  required?: boolean; cols?: 1 | 2 | 3; error?: string;
}) {
  const many = Array.isArray(value);
  return (
    <fieldset className="mb-4 min-w-0" data-field={name} aria-describedby={error ? `e-${name}` : undefined}>
      <legend className={labelClass}>{label} {required && <Star />}</legend>
      <div className={`grid gap-2 ${COLS[cols]}`}>
        {options.map((o) => {
          const on = many ? value.includes(o.value) : value === o.value;
          return (
            <label
              key={o.value}
              className={`relative min-h-12 p-3 rounded-xl border-2 cursor-pointer transition-colors duration-200 flex items-center gap-2.5 touch-manipulation select-none focus-within:ring-2 focus-within:ring-[#00b4db]/50 ${
                on ? 'border-[#00b4db] bg-blue-50/40 shadow-sm' : error ? 'border-red-200 bg-red-50/30' : 'border-gray-100 bg-gray-50 hover:border-gray-200 hover:bg-gray-100/60'
              }`}
            >
              <input type={many ? 'checkbox' : 'radio'} name={name} value={o.value} checked={on} onChange={onChange} className="sr-only" />
              <span className={`w-4 h-4 ${many ? 'rounded' : 'rounded-full'} border-2 flex items-center justify-center shrink-0 ${on ? 'border-[#00b4db] bg-[#00b4db] text-white' : 'border-gray-300 bg-white'}`}>
                {on && <Check className="h-2.5 w-2.5" strokeWidth={4} aria-hidden="true" />}
              </span>
              <span className={`min-w-0 break-words text-sm font-bold leading-tight ${on ? 'text-gray-900' : 'text-gray-600'}`}>{o.label}</span>
            </label>
          );
        })}
      </div>
      <FieldError id={`e-${name}`}>{error}</FieldError>
    </fieldset>
  );
}

export function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="flex bg-gray-100 p-1 rounded-xl shadow-inner w-full max-w-[320px]" role="group" aria-label="Idioma / Language">
      {LANGS.map((l) => (
        <button
          key={l.value}
          type="button"
          onClick={() => setLang(l.value)}
          aria-pressed={lang === l.value}
          lang={l.value}
          className={`flex-1 min-h-10 text-xs font-bold rounded-lg border transition-colors touch-manipulation ${
            lang === l.value ? 'bg-white text-blue-600 shadow-sm border-gray-200/50' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

/** Brings the first field with a problem to the middle of the screen. */
export function goToField(root: HTMLElement | null, name: string) {
  requestAnimationFrame(() => {
    const el = root?.querySelector<HTMLElement>(`[data-field="${name}"]`);
    if (!el) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
    el.querySelector<HTMLElement>('input, textarea')?.focus({ preventScroll: true });
  });
}
