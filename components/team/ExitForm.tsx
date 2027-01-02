"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, CalendarDays, Check, Loader2, Lock, User } from 'lucide-react';
import { ChoiceGroup, FieldError, InputGroup, LangToggle, TextGroup, goToField } from '@/components/team/FormFields';
import { submitExit, type ExitAnswers, type Lang } from '@/lib/team';

const T = {
  es: {
    title: 'Antes de irte', intro: 'Gracias por tu trabajo con nosotros. Tus respuestas nos ayudan a mejorar. Toma unos 2 minutos.',
    privacy: 'Tus respuestas solo las ve la administración de Star Cleaning.',
    step: 'Paso', of: 'de', steps: ['Sobre ti', 'Por qué te vas', 'Para terminar'],
    name: 'Nombre completo', namePh: 'María Pérez', lastDay: 'Último día de trabajo', time: '¿Cuánto tiempo trabajaste aquí?',
    times: { lt_3m: 'Menos de 3 meses', '3_12m': 'De 3 meses a 1 año', '1_3y': 'De 1 a 3 años', gt_3y: 'Más de 3 años' },
    main: 'Motivo principal', also: '¿Algo más influyó? (opcional)',
    reasons: { pay: 'Pago', hours: 'Horario', workload: 'Trabajo muy pesado', distance: 'Distancia', team: 'Equipo', management: 'Jefes', health_family: 'Salud o familia', other_job: 'Otro trabajo', moving: 'Me mudo', other: 'Otro motivo' },
    rate: '¿Cómo fue cada cosa?', rateHelp: '1 es malo, 5 es excelente.',
    rates: { rate_pay: 'Pago', rate_schedule: 'Horario', rate_training: 'Entrenamiento', rate_leadership: 'Trato de los jefes' },
    stay: '¿Qué te habría hecho quedarte?', back: '¿Volverías a trabajar con nosotros?', yes: 'Sí', maybe: 'Tal vez', no: 'No',
    comments: '¿Algo más que quieras contarnos?', optional: 'Opcional', next: 'Continuar', prev: 'Atrás', send: 'Enviar', sending: 'Enviando...',
    need: 'Responde esta pregunta para continuar.', needName: 'Escribe tu nombre completo.',
    fail: 'No se pudo enviar. Revisa tu conexión y toca Enviar otra vez. Tus respuestas siguen aquí.',
    thanks: '¡Gracias!', done: 'Recibimos tus respuestas. Te deseamos lo mejor en lo que sigue.',
  },
  pt: {
    title: 'Antes de você sair', intro: 'Obrigado pelo seu trabalho com a gente. Suas respostas nos ajudam a melhorar. Leva uns 2 minutos.',
    privacy: 'Só a administração da Star Cleaning vê suas respostas.',
    step: 'Passo', of: 'de', steps: ['Sobre você', 'Por que está saindo', 'Para terminar'],
    name: 'Nome completo', namePh: 'Maria Silva', lastDay: 'Último dia de trabalho', time: 'Quanto tempo você trabalhou aqui?',
    times: { lt_3m: 'Menos de 3 meses', '3_12m': 'De 3 meses a 1 ano', '1_3y': 'De 1 a 3 anos', gt_3y: 'Mais de 3 anos' },
    main: 'Motivo principal', also: 'Mais alguma coisa pesou? (opcional)',
    reasons: { pay: 'Pagamento', hours: 'Horário', workload: 'Trabalho muito pesado', distance: 'Distância', team: 'Equipe', management: 'Chefia', health_family: 'Saúde ou família', other_job: 'Outro emprego', moving: 'Vou me mudar', other: 'Outro motivo' },
    rate: 'Como foi cada coisa?', rateHelp: '1 é ruim, 5 é ótimo.',
    rates: { rate_pay: 'Pagamento', rate_schedule: 'Horário', rate_training: 'Treinamento', rate_leadership: 'Tratamento dos chefes' },
    stay: 'O que teria feito você ficar?', back: 'Você voltaria a trabalhar com a gente?', yes: 'Sim', maybe: 'Talvez', no: 'Não',
    comments: 'Quer contar mais alguma coisa?', optional: 'Opcional', next: 'Continuar', prev: 'Voltar', send: 'Enviar', sending: 'Enviando...',
    need: 'Responda esta pergunta para continuar.', needName: 'Escreva seu nome completo.',
    fail: 'Não deu para enviar. Confira sua internet e toque em Enviar de novo. Suas respostas continuam aqui.',
    thanks: 'Obrigado!', done: 'Recebemos suas respostas. Desejamos tudo de bom no seu próximo passo.',
  },
  en: {
    title: 'Before you go', intro: 'Thank you for your work with us. Your answers help us improve. It takes about 2 minutes.',
    privacy: 'Only Star Cleaning management sees your answers.',
    step: 'Step', of: 'of', steps: ['About you', 'Why you are leaving', 'Last questions'],
    name: 'Full name', namePh: 'Jane Smith', lastDay: 'Last day of work', time: 'How long did you work here?',
    times: { lt_3m: 'Less than 3 months', '3_12m': '3 months to 1 year', '1_3y': '1 to 3 years', gt_3y: 'More than 3 years' },
    main: 'Main reason', also: 'Did anything else play a part? (optional)',
    reasons: { pay: 'Pay', hours: 'Schedule', workload: 'Work too heavy', distance: 'Distance', team: 'Team', management: 'Management', health_family: 'Health or family', other_job: 'Another job', moving: 'Moving away', other: 'Another reason' },
    rate: 'How was each of these?', rateHelp: '1 is poor, 5 is great.',
    rates: { rate_pay: 'Pay', rate_schedule: 'Schedule', rate_training: 'Training', rate_leadership: 'How managers treated you' },
    stay: 'What would have made you stay?', back: 'Would you work with us again?', yes: 'Yes', maybe: 'Maybe', no: 'No',
    comments: 'Anything else you want to tell us?', optional: 'Optional', next: 'Continue', prev: 'Back', send: 'Send', sending: 'Sending...',
    need: 'Please answer this to continue.', needName: 'Please write your full name.',
    fail: 'We could not send it. Check your connection and tap Send again. Your answers are still here.',
    thanks: 'Thank you!', done: 'We got your answers. We wish you all the best in what comes next.',
  },
};

const RATES = ['rate_pay', 'rate_schedule', 'rate_training', 'rate_leadership'] as const;
const EMPTY: ExitAnswers = {
  full_name: '', last_day: '', time_at_company: '', main_reason: '', other_reasons: [],
  rate_pay: '', rate_schedule: '', rate_training: '', rate_leadership: '', would_stay: '', would_return: '', comments: '',
};
const REQUIRED: (keyof ExitAnswers)[][] = [['full_name', 'last_day', 'time_at_company'], ['main_reason', ...RATES], ['would_return']];
const list = (o: Record<string, string>) => Object.entries(o).map(([value, label]) => ({ value, label }));

/*
 * No <form> element on purpose: the tag manager listens to form submits on every page, and someone
 * leaving the team must never be counted as a customer lead.
 */
export default function ExitForm() {
  const [lang, setLang] = useState<Lang>('es');
  const [step, setStep] = useState(0);
  const [a, setA] = useState<ExitAnswers>(EMPTY);
  const [missing, setMissing] = useState<string[]>([]);
  const [state, setState] = useState<'idle' | 'sending' | 'failed' | 'done'>('idle');
  const root = useRef<HTMLDivElement>(null);
  const t = T[lang];

  // The link the office sends can open in the person's language: /exit?lang=pt
  useEffect(() => {
    const l = new URLSearchParams(window.location.search).get('lang');
    if (l === 'pt' || l === 'en' || l === 'es') setLang(l);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; return () => { document.documentElement.lang = 'en'; }; }, [lang]);

  const set = (name: string, value: string | string[]) => {
    setA((p) => {
      const n = { ...p, [name]: value };
      if (name === 'main_reason') n.other_reasons = p.other_reasons.filter((r) => r !== value);
      return n;
    });
    setMissing((m) => m.filter((x) => x !== name));
  };
  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(e.target.name, e.target.value);
  const onMany = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    set('other_reasons', a.other_reasons.includes(v) ? a.other_reasons.filter((x) => x !== v) : [...a.other_reasons, v]);
  };
  const err = (name: string) => (missing.includes(name) ? (name === 'full_name' ? t.needName : t.need) : undefined);

  const move = (to: number) => { setStep(to); setMissing([]); window.scrollTo({ top: 0 }); };

  const next = async () => {
    const miss = REQUIRED[step].filter((k) => (k === 'full_name' ? a.full_name.trim().length < 2 : !a[k]));
    setMissing(miss);
    if (miss.length) return goToField(root.current, miss[0]);
    if (step < 2) return move(step + 1);
    setState('sending');
    try {
      await submitExit(a, lang);
      setState('done');
      window.scrollTo({ top: 0 });
    } catch (e) {
      console.error('Exit form failed:', e);
      setState('failed');
    }
  };

  return (
    <div ref={root} data-motion-skip className="w-full max-w-xl">
      <div className="flex flex-col items-center text-center mb-6">
        <Image src="/images/logo-mark.png" alt="Star Cleaning SC" width={150} height={60} priority className="h-14 w-auto object-contain mb-5" />
        {state !== 'done' && <LangToggle lang={lang} setLang={setLang} />}
      </div>

      {state === 'done' ? (
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 text-center" role="status">
          <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-star-blue text-white flex items-center justify-center">
            <Check className="h-9 w-9" strokeWidth={3} aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 mb-3">{t.thanks}</h1>
          <p className="text-slate-600 text-lg leading-relaxed">{t.done}</p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-6 sm:p-8 pb-5 sm:pb-6 border-b border-gray-100">
            {step === 0 ? (
              <>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 mb-3">{t.title}</h1>
                <p className="text-slate-600 leading-relaxed">{t.intro}</p>
                <p className="mt-3 flex items-start gap-2 text-sm text-slate-500">
                  <Lock className="h-4 w-4 shrink-0 mt-0.5 text-star-blue" aria-hidden="true" /> {t.privacy}
                </p>
              </>
            ) : (
              <h1 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900">{t.steps[step]}</h1>
            )}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex flex-1 gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= step ? 'bg-star-blue' : 'bg-slate-200'}`} />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-500">{t.step} {step + 1} {t.of} 3</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 pb-2 sm:pb-4">
            {step === 0 && (
              <>
                <InputGroup label={t.name} name="full_name" icon={User} placeholder={t.namePh} value={a.full_name} onChange={onChange} required error={err('full_name')} autoComplete="name" />
                <InputGroup label={t.lastDay} name="last_day" type="date" icon={CalendarDays} value={a.last_day} onChange={onChange} required error={err('last_day')} />
                <ChoiceGroup label={t.time} name="time_at_company" options={list(t.times)} value={a.time_at_company} onChange={onChange} required cols={2} error={err('time_at_company')} />
              </>
            )}

            {step === 1 && (
              <>
                <ChoiceGroup label={t.main} name="main_reason" options={list(t.reasons)} value={a.main_reason} onChange={onChange} required cols={2} error={err('main_reason')} />
                {a.main_reason && (
                  <ChoiceGroup label={t.also} name="other_reasons" options={list(t.reasons).filter((o) => o.value !== a.main_reason)} value={a.other_reasons} onChange={onMany} cols={2} />
                )}
                <div className="mt-6 mb-4">
                  <h2 className="text-lg font-bold text-slate-900">{t.rate}</h2>
                  <p className="text-sm text-slate-500 mb-3">{t.rateHelp}</p>
                  {RATES.map((k) => (
                    <fieldset key={k} data-field={k} className="py-3 border-t border-slate-100 min-w-0">
                      <div className="sm:flex sm:items-center sm:justify-between sm:gap-4">
                        <legend className="float-left w-full sm:w-auto mb-2 sm:mb-0 text-sm font-bold text-slate-700">{t.rates[k]}</legend>
                        <div className="clear-both sm:clear-none grid grid-cols-5 gap-2 sm:w-64">
                          {['1', '2', '3', '4', '5'].map((n) => (
                            <label key={n} className={`min-h-11 rounded-xl border-2 flex items-center justify-center font-bold cursor-pointer touch-manipulation select-none transition-colors focus-within:ring-2 focus-within:ring-[#00b4db]/50 ${a[k] === n ? 'border-star-blue bg-star-blue text-white' : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'}`}>
                              <input type="radio" name={k} value={n} checked={a[k] === n} onChange={onChange} className="sr-only" aria-label={`${t.rates[k]}: ${n}`} />
                              {n}
                            </label>
                          ))}
                        </div>
                      </div>
                      <FieldError>{err(k)}</FieldError>
                    </fieldset>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <ChoiceGroup label={t.back} name="would_return" options={[{ value: 'yes', label: t.yes }, { value: 'maybe', label: t.maybe }, { value: 'no', label: t.no }]} value={a.would_return} onChange={onChange} required cols={3} error={err('would_return')} />
                <TextGroup label={t.stay} name="would_stay" placeholder={t.optional} value={a.would_stay} onChange={onChange} />
                <TextGroup label={t.comments} name="comments" placeholder={t.optional} value={a.comments} onChange={onChange} rows={4} />
              </>
            )}
          </div>

          <div className="p-6 sm:p-8 pt-0 sm:pt-0">
            {state === 'failed' && (
              <div role="alert" className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-sm font-semibold text-red-700">{t.fail}</div>
            )}
            <div className="flex gap-3">
              {step > 0 && (
                <button type="button" onClick={() => move(step - 1)} disabled={state === 'sending'} className="min-h-14 px-5 rounded-xl border-2 border-slate-200 font-bold text-slate-600 flex items-center gap-2 touch-manipulation hover:bg-slate-50 disabled:opacity-50">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.prev}
                </button>
              )}
              <button type="button" onClick={next} disabled={state === 'sending'} className="min-h-14 flex-1 rounded-xl bg-star-blue text-white font-bold text-lg flex items-center justify-center gap-2 touch-manipulation shadow-lg shadow-blue-900/20 hover:bg-star-dark transition-colors active:scale-[0.98] disabled:opacity-70">
                {state === 'sending' ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> {t.sending}</> : step === 2 ? t.send : <>{t.next} <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
