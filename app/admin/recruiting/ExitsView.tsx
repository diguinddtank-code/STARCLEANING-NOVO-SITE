"use client";

import React, { useState } from 'react';
import { Check, ExternalLink, Link2, StickyNote } from 'lucide-react';
import { WhatsAppIcon } from '@/components/BrandIcons';
import { LANGS, REASON_PT, RETURN_PT, TIME_PT, type ExitForm, type Lang } from '@/lib/team';
import { Chips, DeleteButton, Empty, Facts, Notes, SearchBox, Sheet, SheetTitle, dayOnly, longDate, normalize, shortDate } from './ui';

const RATES: [keyof ExitForm, string][] = [
  ['rate_pay', 'Pagamento'], ['rate_schedule', 'Horário'], ['rate_training', 'Treinamento'], ['rate_leadership', 'Liderança'],
];
const reason = (r: string) => REASON_PT[r] || r;
const LINK = 'https://www.starcleaningsc.com/exit?lang=';
const MESSAGE: Record<Lang, string> = {
  es: 'Hola. Gracias por tu trabajo en Star Cleaning. ¿Nos ayudas con este formulario de salida? Toma 2 minutos:',
  pt: 'Olá. Obrigado pelo seu trabalho na Star Cleaning. Pode preencher este formulário de saída? Leva 2 minutos:',
  en: 'Hi. Thank you for your work at Star Cleaning. Could you fill out this exit form? It takes 2 minutes:',
};

function SendLink() {
  const [lang, setLang] = useState<Lang>('es');
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINK + lang);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copie o link:', LINK + lang);
    }
  };
  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
      <h2 className="font-black text-slate-900">Mandar o formulário de saída</h2>
      <p className="text-sm text-slate-500 mt-0.5">Escolha o idioma da pessoa e envie.</p>
      <div className="mt-3 flex flex-col sm:flex-row gap-2">
        <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label="Idioma do formulário" className="min-h-12 px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-700">
          {LANGS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
        </select>
        <div className="flex gap-2 flex-1">
          <a href={`https://wa.me/?text=${encodeURIComponent(`${MESSAGE[lang]} ${LINK}${lang}`)}`} target="_blank" rel="noopener noreferrer" className="flex-1 min-h-12 px-3 rounded-xl bg-[#128C4B] hover:bg-[#0f7740] text-white text-sm font-bold flex items-center justify-center gap-2 touch-manipulation"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp</a>
          <button type="button" onClick={copy} className="flex-1 min-h-12 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold flex items-center justify-center gap-2 touch-manipulation">
            {copied ? <><Check className="h-4 w-4 text-emerald-600" aria-hidden="true" /> Copiado</> : <><Link2 className="h-4 w-4" aria-hidden="true" /> Copiar link</>}
          </button>
          <a href={`/exit?lang=${lang}`} target="_blank" rel="noopener noreferrer" aria-label="Ver o formulário" title="Ver o formulário" className="w-12 min-h-12 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-500 flex items-center justify-center shrink-0"><ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function Summary({ rows }: { rows: ExitForm[] }) {
  const count = new Map<string, number>();
  rows.forEach((e) => count.set(e.main_reason, (count.get(e.main_reason) || 0) + 1));
  const reasons = [...count].sort((a, b) => b[1] - a[1] || reason(a[0]).localeCompare(reason(b[0])));
  const top = reasons[0]?.[1] || 1;
  const back = (v: string) => rows.filter((e) => e.would_return === v).length;
  return (
    <div className="grid lg:grid-cols-2 gap-3 sm:gap-4">
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
        <h2 className="font-black text-slate-900 mb-3">Motivo principal de quem saiu</h2>
        <ul className="space-y-2">
          {reasons.map(([r, n]) => (
            <li key={r} title={`${reason(r)}: ${n} de ${rows.length}`} className="grid grid-cols-[8.5rem_1fr_2rem] items-center gap-3 text-sm">
              <span className="text-slate-700 truncate">{reason(r)}</span>
              <span className="h-3"><span className="block h-full rounded-r bg-star-blue" style={{ width: `${(n / top) * 100}%` }} /></span>
              <span className="font-bold text-slate-900 text-right tabular-nums">{n}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
        <h2 className="font-black text-slate-900 mb-3">Nota média, de 1 a 5</h2>
        <ul className="space-y-2">
          {RATES.map(([k, l]) => {
            const v = rows.map((e) => e[k] as number | null).filter((n): n is number => !!n);
            const avg = v.length ? v.reduce((s, n) => s + n, 0) / v.length : 0;
            return (
              <li key={k} title={v.length ? `${l}: ${avg.toFixed(1)} em ${v.length} respostas` : `${l}: sem resposta`} className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-3 text-sm">
                <span className="text-slate-700">{l}</span>
                <span className="h-3 rounded bg-slate-100 overflow-hidden"><span className="block h-full rounded-r bg-star-blue" style={{ width: `${(avg / 5) * 100}%` }} /></span>
                <span className="font-bold text-slate-900 text-right tabular-nums">{v.length ? avg.toFixed(1).replace('.', ',') : '-'}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 pt-3 border-t border-slate-100 text-sm text-slate-600">
          Voltaria a trabalhar aqui: <b className="text-slate-900">{back('yes')}</b> sim, <b className="text-slate-900">{back('maybe')}</b> talvez, <b className="text-slate-900">{back('no')}</b> não.
        </p>
      </section>
    </div>
  );
}

function Answer({ title, text }: { title: string; text: string | null }) {
  if (!text) return null;
  return (
    <div>
      <SheetTitle>{title}</SheetTitle>
      <p className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap break-words">{text}</p>
    </div>
  );
}

export default function ExitsView({ rows, save, remove }: {
  rows: ExitForm[];
  save: (e: ExitForm, status: string, notes: string) => Promise<void>;
  remove: (ids: string[]) => Promise<void>;
}) {
  const [q, setQ] = useState('');
  const [view, setView] = useState<'all' | 'new' | 'reviewed'>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const needle = normalize(q.trim());
  const list = rows
    .filter((e) => view === 'all' || e.status === view)
    .filter((e) => !needle || normalize([e.full_name, reason(e.main_reason), e.comments, e.would_stay, e.notes].join(' ')).includes(needle));
  const open = rows.find((e) => e.id === openId);

  const removeOne = async (e: ExitForm) => {
    if (!window.confirm(`Apagar a resposta de ${e.full_name}? Não dá para desfazer.`)) return;
    await remove([e.id]);
    setOpenId(null);
  };

  return (
    <div className="space-y-4">
      <SendLink />
      {rows.length === 0 ? (
        <Empty title="Nenhuma saída registrada">Quando alguém preencher o formulário, a resposta e os motivos mais comuns aparecem aqui.</Empty>
      ) : (
        <>
          <Summary rows={rows} />
          <SearchBox value={q} onChange={setQ} placeholder="Buscar nome, motivo ou comentário" />
          <Chips<typeof view> label="Situação" value={view} onChange={(v) => setView(v)} items={[
            { value: 'all', label: 'Todas', count: rows.length },
            { value: 'new', label: 'Não lidas', count: rows.filter((e) => e.status === 'new').length },
            { value: 'reviewed', label: 'Lidas', count: rows.filter((e) => e.status === 'reviewed').length },
          ]} />
          {list.length === 0 ? <Empty title="Nada encontrado" /> : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
              {list.map((e) => (
                <button key={e.id} type="button" onClick={() => setOpenId(e.id)} className={`text-left bg-white rounded-2xl border p-4 flex flex-col items-stretch touch-manipulation hover:bg-slate-50/60 transition-colors ${e.status === 'new' ? 'border-blue-400 ring-2 ring-blue-500/10' : 'border-slate-200'}`}>
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-base font-black text-slate-900 truncate">{e.full_name}</span>
                    <span className="text-xs text-slate-500 whitespace-nowrap mt-1">{shortDate(e.created_at)}</span>
                  </span>
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    {e.status === 'new' && <span className="px-2 py-1 rounded-lg border text-[11px] font-bold bg-blue-50 text-blue-700 border-blue-200">Não lida</span>}
                    <span className="px-2 py-1 rounded-lg border text-[11px] font-bold bg-slate-50 text-slate-700 border-slate-200">{reason(e.main_reason)}</span>
                    {e.notes && <span className="px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 flex items-center gap-1"><StickyNote className="h-3 w-3" aria-hidden="true" /> Com anotação</span>}
                  </span>
                  <span className="mt-3 block text-xs text-slate-500">
                    {[TIME_PT[e.time_at_company || ''], e.last_day && `último dia ${dayOnly(e.last_day)}`].filter(Boolean).join(', ')}
                  </span>
                  {(e.comments || e.would_stay) && <span className="mt-2 text-sm text-slate-600 line-clamp-2 shrink-0">{e.comments || e.would_stay}</span>}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {open && (
        <Sheet
          key={open.id}
          title={open.full_name}
          subtitle={`Respondeu em ${longDate(open.created_at)}`}
          onClose={() => setOpenId(null)}
          footer={<>
            <button type="button" onClick={() => save(open, open.status === 'new' ? 'reviewed' : 'new', open.notes || '').catch(() => {})} className="flex-1 min-h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center justify-center gap-2 touch-manipulation">
              {open.status === 'new' ? <><Check className="h-4 w-4" aria-hidden="true" /> Marcar como lida</> : 'Voltar para não lida'}
            </button>
            <DeleteButton onClick={() => removeOne(open)} label="Apagar resposta" />
          </>}
        >
          <div>
            <SheetTitle>Respostas</SheetTitle>
            <Facts rows={[
              ['Motivo principal', reason(open.main_reason)],
              ['Também pesou', (open.other_reasons || []).map(reason).join(', ') || 'Nada mais'],
              ['Último dia', dayOnly(open.last_day)],
              ['Tempo de casa', TIME_PT[open.time_at_company || '']],
              ['Voltaria', RETURN_PT[open.would_return || '']],
              ...RATES.map(([k, l]): [string, React.ReactNode] => [`Nota: ${l.toLowerCase()}`, open[k] ? `${open[k]} de 5` : '']),
            ]} />
          </div>
          <Answer title="O que faria ficar" text={open.would_stay} />
          <Answer title="Comentário" text={open.comments} />
          <Notes initial={open.notes || ''} onSave={(v) => save(open, open.status, v)} />
        </Sheet>
      )}
    </div>
  );
}
