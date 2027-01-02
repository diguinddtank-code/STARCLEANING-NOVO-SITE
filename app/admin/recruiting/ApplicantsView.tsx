"use client";

import React, { useMemo, useState } from 'react';
import { Ban, Briefcase, CalendarCheck, Car, Copy, IdCard, MapPin, Phone, StickyNote, TriangleAlert } from 'lucide-react';
import { WhatsAppIcon } from '@/components/BrandIcons';
import type { Applicant } from '@/lib/team';
import { Chips, DeleteButton, Empty, Facts, Notes, SearchBox, Sheet, SheetTitle, isTodayDate, longDate, normalize, shortDate } from './ui';

export const STAGES = [
  { value: 'new', label: 'Novo', plural: 'Novos', tone: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'contacted', label: 'Chamado', plural: 'Chamados', tone: 'bg-amber-50 text-amber-800 border-amber-200' },
  { value: 'interview', label: 'Entrevista', plural: 'Entrevista', tone: 'bg-violet-50 text-violet-700 border-violet-200' },
  { value: 'hired', label: 'Contratado', plural: 'Contratados', tone: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'declined', label: 'Recusado', plural: 'Recusados', tone: 'bg-slate-100 text-slate-600 border-slate-200' },
];
const stageOf = (a: Applicant) => STAGES.find((s) => s.value === a.status) || STAGES[0];

// Applications from before September 2026 are the old list.
const CUTOFF = new Date('2026-09-01T00:00:00');
export const isOld = (a: Applicant) => new Date(a.created_at) < CUTOFF;

const VALUES: Record<string, string> = {
  '1_plus_years': 'Mais de 1 ano', less_than_1_year: 'Menos de 1 ano', none: 'Sem experiência',
  full_time: 'Tempo integral', part_time: 'Meio período', no: 'Não', yes: 'Sim', more_or_less: 'Mais ou menos',
  immediately: 'Imediatamente', within_2_weeks: 'Em até 2 semanas', more_than_2_weeks: 'Mais de 2 semanas',
};
const say = (v?: string | null) => (v ? VALUES[v] || v.replace(/_/g, ' ') : '');
const LANG_PT: Record<string, string> = { es: 'Espanhol', pt: 'Português', en: 'Inglês' };

const digits = (p?: string | null) => (p || '').replace(/\D/g, '');
const key10 = (p?: string | null) => digits(p).slice(-10);
function waLink(a: Applicant) {
  const d = digits(a.phone);
  const first = (a.full_name || '').trim().split(/\s+/)[0];
  const text = a.language_used === 'es' ? `Hola ${first}, ¿cómo estás? Te escribo de Star Cleaning SC por tu solicitud de trabajo.`
    : a.language_used === 'en' ? `Hi ${first}, this is Star Cleaning SC about your job application.`
    : `Olá ${first}, tudo bem? Sou da equipe da Star Cleaning SC, sobre a sua candidatura.`;
  return `https://wa.me/${d.length === 10 ? '1' + d : d}?text=${encodeURIComponent(text)}`;
}

const scoreTone = (n: number) => (n >= 80 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : n >= 50 ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-red-50 text-red-700 border-red-200');

function Tag({ icon: Icon, ok, children }: { icon: typeof Car; ok?: boolean; children: React.ReactNode }) {
  const tone = ok === undefined ? 'bg-slate-50 border-slate-100 text-slate-700' : ok ? 'bg-emerald-50/70 border-emerald-100 text-emerald-800' : 'bg-red-50/70 border-red-100 text-red-700';
  return (
    <span className={`p-2 rounded-xl flex items-center gap-2 border min-w-0 ${tone}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> <span className="truncate font-medium">{children}</span>
    </span>
  );
}

export default function ApplicantsView({ rows, save, remove }: {
  rows: Applicant[];
  save: (a: Applicant, status: string, notes: string) => Promise<void>;
  remove: (ids: string[]) => Promise<void>;
}) {
  const [period, setPeriod] = useState<'new' | 'old' | 'all'>('new');
  const [stage, setStage] = useState('all');
  const [sort, setSort] = useState<'recent' | 'score'>('recent');
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const times = useMemo(() => {
    const m = new Map<string, number>();
    rows.forEach((a) => { const k = key10(a.phone); if (k.length === 10) m.set(k, (m.get(k) || 0) + 1); });
    return m;
  }, [rows]);

  const base = rows.filter((a) => period === 'all' || (period === 'old') === isOld(a));
  const counts = Object.fromEntries(STAGES.map((s) => [s.value, base.filter((a) => stageOf(a).value === s.value).length]));
  const needle = normalize(q.trim());
  const list = base
    .filter((a) => stage === 'all' || stageOf(a).value === stage)
    .filter((a) => !needle || normalize(`${a.full_name} ${a.city || ''} ${a.notes || ''}`).includes(needle) || (digits(needle).length > 2 && digits(a.phone).includes(digits(needle))))
    .sort((a, b) => (sort === 'score' ? (b.qualification_score || 0) - (a.qualification_score || 0) : 0) || b.created_at.localeCompare(a.created_at));
  const open = rows.find((a) => a.id === openId);

  const removeOne = async (a: Applicant) => {
    if (!window.confirm(`Apagar a candidatura de ${a.full_name}? Não dá para desfazer.`)) return;
    await remove([a.id]);
    setOpenId(null);
  };
  const removeList = async () => {
    const typed = window.prompt(`Isto apaga de vez as ${list.length} candidaturas que estão na tela. Para confirmar, digite APAGAR.`);
    if (typed?.trim().toUpperCase() === 'APAGAR') await remove(list.map((a) => a.id));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {[
          ['Para chamar', counts.new, 'text-blue-600'],
          ['Nota 80 ou mais', base.filter((a) => (a.qualification_score || 0) >= 80).length, 'text-emerald-600'],
          ['Contratados', counts.hired, 'text-slate-900'],
        ].map(([l, n, c]) => (
          <div key={l} className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 text-center">
            <p className={`text-2xl sm:text-3xl font-black leading-none ${c}`}>{n}</p>
            <p className="text-[11px] sm:text-xs font-bold text-slate-500 mt-1.5">{l}</p>
          </div>
        ))}
      </div>

      <SearchBox value={q} onChange={setQ} placeholder="Buscar nome, telefone, cidade ou anotação" />

      <div className="grid grid-cols-2 gap-2 sm:flex">
        <select value={period} onChange={(e) => { setPeriod(e.target.value as typeof period); setStage('all'); }} aria-label="Período" className="min-h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700">
          <option value="new">Desde setembro</option>
          <option value="old">Até agosto</option>
          <option value="all">Todo o período</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Ordem" className="min-h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700">
          <option value="recent">Mais recentes</option>
          <option value="score">Maior nota</option>
        </select>
      </div>

      <Chips label="Etapa" value={stage} onChange={setStage} items={[{ value: 'all', label: 'Todos', count: base.length }, ...STAGES.map((s) => ({ value: s.value, label: s.plural, count: counts[s.value] }))]} />

      {list.length === 0 ? (
        <Empty title={q ? `Nada encontrado para "${q}"` : 'Nenhum candidato aqui'}>{q ? undefined : 'Quem se candidatar em /careers aparece nesta lista.'}</Empty>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {list.map((a) => {
            const s = stageOf(a), score = a.qualification_score || 0, again = times.get(key10(a.phone)) || 0;
            return (
              <article key={a.id} className={`bg-white rounded-2xl border flex flex-col overflow-hidden ${isTodayDate(a.created_at) ? 'border-blue-400 ring-2 ring-blue-500/10' : 'border-slate-200'}`}>
                <button type="button" onClick={() => setOpenId(a.id)} className="text-left p-4 flex-1 touch-manipulation hover:bg-slate-50/60 transition-colors">
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block text-base font-black text-slate-900 truncate">{a.full_name || 'Sem nome'}</span>
                      <span className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" /> <span className="truncate">{a.city || 'Sem cidade'}</span>
                        <span aria-hidden="true">&bull;</span> <span className="whitespace-nowrap">{shortDate(a.created_at)}</span>
                      </span>
                    </span>
                    <span className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center shrink-0 font-black border ${scoreTone(score)}`}>
                      <span className="text-base leading-none">{score}</span> <span className="text-[10px] font-bold">pontos</span>
                    </span>
                  </span>
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    <span className={`px-2 py-1 rounded-lg border text-[11px] font-bold ${s.tone}`}>{s.label}</span>
                    {again > 1 && <span className="px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 flex items-center gap-1"><Copy className="h-3 w-3" aria-hidden="true" /> Aplicou {again} vezes</span>}
                    {a.notes && <span className="px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 flex items-center gap-1"><StickyNote className="h-3 w-3" aria-hidden="true" /> Com anotação</span>}
                  </span>
                  <span className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <Tag icon={Briefcase}>{say(a.experience) || 'Não informado'}</Tag>
                    <Tag icon={a.has_transport ? Car : Ban} ok={!!a.has_transport}>{a.has_transport ? 'Carro próprio' : 'Sem carro'}</Tag>
                    <Tag icon={a.work_auth ? IdCard : TriangleAlert} ok={!!a.work_auth}>{a.work_auth ? 'Autorizado EUA' : 'Sem autorização'}</Tag>
                    <Tag icon={CalendarCheck}>{say(a.start_date) || 'Não informado'}</Tag>
                  </span>
                </button>
                <div className="p-3 border-t border-slate-100 bg-slate-50 flex gap-2">
                  <a href={waLink(a)} target="_blank" rel="noopener noreferrer" className="flex-1 min-h-11 bg-[#128C4B] hover:bg-[#0f7740] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 touch-manipulation">
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp
                  </a>
                  <a href={`tel:${digits(a.phone)}`} className="flex-1 min-h-11 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-sm rounded-xl flex items-center justify-center gap-2 touch-manipulation">
                    <Phone className="h-4 w-4" aria-hidden="true" /> Ligar
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {list.length > 0 && (
        <p className="pt-6 text-center">
          <button type="button" onClick={removeList} className="min-h-11 px-4 text-xs font-bold text-slate-400 hover:text-red-600 underline underline-offset-4">Apagar todas as {list.length} desta tela</button>
        </p>
      )}

      {open && (
        <Sheet
          key={open.id}
          title={open.full_name || 'Candidato'}
          subtitle={longDate(open.created_at)}
          onClose={() => setOpenId(null)}
          footer={<>
            <a href={waLink(open)} target="_blank" rel="noopener noreferrer" className="flex-1 min-h-12 bg-[#128C4B] hover:bg-[#0f7740] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 touch-manipulation"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp</a>
            <a href={`tel:${digits(open.phone)}`} className="flex-1 min-h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 touch-manipulation"><Phone className="h-4 w-4" aria-hidden="true" /> Ligar</a>
            <DeleteButton onClick={() => removeOne(open)} label="Apagar candidatura" />
          </>}
        >
          <div>
            <SheetTitle>Etapa</SheetTitle>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" role="group" aria-label="Etapa">
              {STAGES.map((s) => (
                <button key={s.value} type="button" aria-pressed={stageOf(open).value === s.value} onClick={() => save(open, s.value, open.notes || '').catch(() => {})} className={`min-h-11 rounded-xl border-2 text-sm font-bold touch-manipulation transition-colors ${stageOf(open).value === s.value ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{s.label}</button>
              ))}
            </div>
          </div>
          <Notes initial={open.notes || ''} onSave={(v) => save(open, stageOf(open).value, v)} />
          <div>
            <SheetTitle>Respostas</SheetTitle>
            <Facts rows={[
              ['Nota', `${open.qualification_score || 0} de 100`],
              ['Telefone', open.phone],
              ['Cidade', open.city],
              ['Experiência', say(open.experience)],
              ['Disponibilidade', say(open.availability)],
              ['Pode começar', say(open.start_date)],
              ['Carro próprio', open.has_transport ? 'Sim' : 'Não'],
              ['Trabalha sozinho', open.comfortable_solo ? 'Sim' : 'Prefere equipe'],
              ['Segue checklist', say(open.detail_oriented)],
              ['Autorização nos EUA', open.work_auth ? 'Sim' : 'Não'],
              ['Respondeu em', LANG_PT[open.language_used || ''] || ''],
            ]} />
          </div>
          {open.why_us && (
            <div>
              <SheetTitle>Por que quer trabalhar aqui</SheetTitle>
              <p className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap break-words">{open.why_us}</p>
            </div>
          )}
        </Sheet>
      )}
    </div>
  );
}
