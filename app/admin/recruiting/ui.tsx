"use client";

import React, { useEffect, useRef, useState } from 'react';
import { format, formatDistanceToNow, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CircleX, Loader2, Search, Trash2, X } from 'lucide-react';

/* Pieces shared by the two tabs of the panel. */

export const isTodayDate = (s?: string | null) => !!s && isToday(new Date(s));

export function shortDate(s?: string | null) {
  if (!s) return '';
  const d = new Date(s);
  return isToday(d) ? `Hoje ${format(d, 'HH:mm')}` : format(d, 'dd/MM/yy');
}
export function longDate(s?: string | null) {
  if (!s) return '';
  const d = new Date(s);
  return `${format(d, "dd/MM/yyyy 'às' HH:mm")} (${formatDistanceToNow(d, { locale: ptBR, addSuffix: true })})`;
}
/** 2027-01-08 -> 08/01/2027, without the time zone moving it a day. */
export const dayOnly = (s?: string | null) => (s ? s.split('-').reverse().join('/') : '');

export const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div className="relative">
      <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full min-h-12 pl-10 pr-11 bg-white border border-slate-200 rounded-2xl text-base sm:text-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Limpar busca" className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-600">
          <CircleX className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function Chips<T extends string = string>({ items, value, onChange, label }: { items: { value: T; label: string; count: number }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide touch-pan-x -mx-3 px-3 sm:mx-0 sm:px-0">
      {items.map((i) => (
        <button
          key={i.value}
          type="button"
          onClick={() => onChange(i.value)}
          aria-pressed={value === i.value}
          className={`min-h-10 px-3.5 rounded-xl font-bold text-xs whitespace-nowrap transition-colors touch-manipulation border ${
            value === i.value ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {i.label} <span className="opacity-70">({i.count})</span>
        </button>
      ))}
    </div>
  );
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center">
      <h3 className="text-base font-black text-slate-800 mb-1">{title}</h3>
      {children && <p className="text-sm text-slate-500 max-w-md mx-auto">{children}</p>}
    </div>
  );
}

/** Bottom sheet on phones, dialog on larger screens. */
export function Sheet({ title, subtitle, onClose, children, footer }: { title: string; subtitle?: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab' || !box.current) return;
      const f = box.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), textarea, input, select');
      if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === box.current)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', key);
      before?.focus?.();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-slate-950/70" onClick={onClose} />
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className="relative w-full max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92dvh] sm:max-h-[86vh] flex flex-col overflow-hidden outline-none animate-slide-in-bottom">
        <div className="px-5 sm:px-8 pt-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug break-words">{title}</h2>
            {subtitle && <p className="text-slate-500 text-xs mt-1">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar" className="w-11 h-11 -mr-2 -mt-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 touch-manipulation">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 sm:px-8 py-5 overflow-y-auto overscroll-contain space-y-6">{children}</div>
        {footer && <div className="px-5 sm:px-8 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-slate-100 bg-slate-50 flex items-center gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function SheetTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">{children}</h3>;
}

export function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="rounded-2xl border border-slate-200 divide-y divide-slate-100 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 px-4 py-2.5">
          <dt className="text-slate-500">{k}</dt>
          <dd className="font-bold text-slate-800 text-right">{v || 'Não informado'}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Notes({ initial, onSave }: { initial: string; onSave: (v: string) => Promise<void> }) {
  const [v, setV] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try { await onSave(v); setSaved(v); } catch { /* the panel shows the message */ } finally { setBusy(false); }
  };
  return (
    <div>
      <SheetTitle>Anotações da equipe</SheetTitle>
      <textarea value={v} onChange={(e) => setV(e.target.value)} rows={3} maxLength={4000} aria-label="Anotações da equipe" placeholder="Só quem entra no painel vê" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-base sm:text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
      {v !== saved && (
        <button type="button" onClick={save} disabled={busy} className="mt-2 min-h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center gap-2 touch-manipulation disabled:opacity-60">
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Salvar anotação
        </button>
      )}
    </div>
  );
}

export function DeleteButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="w-11 h-11 bg-white text-red-600 hover:bg-red-50 rounded-xl border border-red-200 flex items-center justify-center shrink-0 touch-manipulation">
      <Trash2 className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
