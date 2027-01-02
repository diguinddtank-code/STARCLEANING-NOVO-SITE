"use client";

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Eye, EyeOff, Loader2, LogOut, RefreshCw, TriangleAlert, X } from 'lucide-react';
import { deleteRecords, loadPanel, saveRecord, type Applicant, type ExitForm, type PanelKind } from '@/lib/team';
import ApplicantsView, { isOld } from './ApplicantsView';
import ExitsView from './ExitsView';

// Kept only until the tab closes, so a page reload does not ask for the password again.
const KEY = 'star_team_pin';

export default function RecruitingClient() {
  const [pin, setPin] = useState('');
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<PanelKind>('application');
  const [applications, setApplications] = useState<Applicant[]>([]);
  const [exits, setExits] = useState<ExitForm[]>([]);

  const load = useCallback(async (p: string) => {
    setBusy(true);
    try {
      const d = await loadPanel(p);
      setApplications(d.applications);
      setExits(d.exits);
      setReady(true);
      setError('');
      sessionStorage.setItem(KEY, p);
    } catch (e) {
      setError((e as Error).message);
      if ((e as Error).message === 'Senha incorreta.') { sessionStorage.removeItem(KEY); setReady(false); }
    } finally {
      setBusy(false);
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    if (window.location.hash === '#saidas') setTab('exit');
    const saved = sessionStorage.getItem(KEY);
    if (saved) { setPin(saved); load(saved); } else setChecking(false);
  }, [load]);

  const act = async (fn: () => Promise<void>) => {
    try { await fn(); setError(''); } catch (e) { setError((e as Error).message); throw e; }
  };
  const pick = (t: PanelKind) => { setTab(t); window.history.replaceState(null, '', t === 'exit' ? '#saidas' : window.location.pathname); };

  if (checking) {
    return <div className="min-h-screen bg-slate-100 flex items-center justify-center text-slate-500" role="status"><Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /><span className="sr-only">Carregando</span></div>;
  }

  if (!ready) {
    return (
      <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-sm text-center">
          <Image src="/images/logo-mark.png" alt="Star Cleaning SC" width={150} height={60} priority className="h-14 w-auto mx-auto object-contain mb-4" />
          <h1 className="text-2xl font-black text-slate-900 mb-1">Painel da equipe</h1>
          <p className="text-slate-500 text-sm mb-6">Candidatos e formulários de saída</p>
          <form onSubmit={(e) => { e.preventDefault(); load(pin); }} className="space-y-3">
            <div className="relative">
              <input type={show ? 'text' : 'password'} autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="current-password" value={pin} onChange={(e) => { setPin(e.target.value); setError(''); }} aria-label="Senha do painel" placeholder="Senha" autoFocus className="w-full min-h-14 text-center text-lg px-12 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-blue-600 focus:bg-white text-slate-900" />
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Ocultar senha' : 'Ver senha'} className="absolute right-1.5 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-slate-400 hover:text-slate-600">
                {show ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
            {error && <p role="alert" className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-bold">{error}</p>}
            <button type="submit" disabled={busy || !pin.trim()} className="w-full min-h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 touch-manipulation disabled:opacity-60">
              {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <>Entrar <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
            </button>
          </form>
        </div>
      </main>
    );
  }

  const tabs: { value: PanelKind; label: string; unread: number }[] = [
    { value: 'application', label: 'Candidatos', unread: applications.filter((a) => !isOld(a) && (a.status || 'new') === 'new').length },
    { value: 'exit', label: 'Saídas', unread: exits.filter((e) => e.status === 'new').length },
  ];

  return (
    <div data-motion-skip className="min-h-screen bg-slate-100 text-slate-800 pb-20">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Image src="/images/logo-mark.png" alt="Star Cleaning SC" width={110} height={44} priority className="h-9 w-auto object-contain" />
            <h1 className="text-sm sm:text-base font-black text-slate-900 truncate">Painel da equipe</h1>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => load(pin)} disabled={busy} aria-label="Atualizar" title="Atualizar" className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center touch-manipulation"><RefreshCw className={`h-4 w-4 ${busy ? 'animate-spin text-blue-600' : ''}`} aria-hidden="true" /></button>
            <button type="button" onClick={() => { sessionStorage.removeItem(KEY); setPin(''); setReady(false); setApplications([]); setExits([]); }} aria-label="Sair" title="Sair" className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center touch-manipulation"><LogOut className="h-4 w-4" aria-hidden="true" /></button>
          </div>
        </div>
        <nav aria-label="Partes do painel" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex gap-6">
          {tabs.map((t) => (
            <button key={t.value} type="button" onClick={() => pick(t.value)} aria-current={tab === t.value ? 'page' : undefined} className={`min-h-12 border-b-[3px] font-bold text-sm flex items-center gap-2 touch-manipulation ${tab === t.value ? 'border-star-blue text-star-blue' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              {t.label}
              {t.unread > 0 && <span className="min-w-6 px-1.5 py-0.5 rounded-full bg-star-blue text-white text-[11px] font-black text-center">{t.unread}<span className="sr-only"> para ver</span></span>}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4">
        {tab === 'application' ? (
          <ApplicantsView
            rows={applications}
            save={(a, status, notes) => act(async () => { await saveRecord(pin, 'application', a.id, status, notes); setApplications((p) => p.map((x) => (x.id === a.id ? { ...x, status, notes } : x))); })}
            remove={(ids) => act(async () => { await deleteRecords(pin, 'application', ids); setApplications((p) => p.filter((x) => !ids.includes(x.id))); }).catch(() => {})}
          />
        ) : (
          <ExitsView
            rows={exits}
            save={(x, status, notes) => act(async () => { await saveRecord(pin, 'exit', x.id, status, notes); setExits((p) => p.map((y) => (y.id === x.id ? { ...y, status, notes } : y))); })}
            remove={(ids) => act(async () => { await deleteRecords(pin, 'exit', ids); setExits((p) => p.filter((y) => !ids.includes(y.id))); }).catch(() => {})}
          />
        )}
      </main>

      {error && (
        <div role="alert" className="fixed z-[60] bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:w-96 p-3 pl-4 rounded-2xl bg-red-700 text-white text-sm font-bold shadow-xl flex items-center gap-3">
          <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" /> <span className="flex-1">{error}</span>
          <button type="button" onClick={() => setError('')} aria-label="Fechar aviso" className="w-10 h-10 flex items-center justify-center"><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>
      )}
    </div>
  );
}
