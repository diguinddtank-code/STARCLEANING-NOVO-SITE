import { supabase } from '@/lib/supabase';

/**
 * Team area of the site: job applications (/careers), exit forms (/exit) and the panel
 * (/admin/recruiting). The database side is supabase/equipe-1-antes-de-publicar.sql: exit forms can
 * only be written from the site, and the panel reads through functions that check its password.
 */

export type Lang = 'es' | 'pt' | 'en';
export const LANGS: { value: Lang; label: string }[] = [
  { value: 'es', label: 'Español' },
  { value: 'pt', label: 'Português' },
  { value: 'en', label: 'English' },
];

export type Applicant = {
  id: string;
  created_at: string;
  full_name: string;
  phone: string;
  city: string | null;
  experience: string | null;
  has_transport: boolean | null;
  availability: string | null;
  comfortable_solo: boolean | null;
  detail_oriented: string | null;
  work_auth: boolean | null;
  start_date: string | null;
  why_us: string | null;
  language_used: string | null;
  qualification_score: number | null;
  status: string | null;
  notes: string | null;
};

export type ExitForm = {
  id: string;
  created_at: string;
  full_name: string;
  last_day: string | null;
  time_at_company: string | null;
  main_reason: string;
  other_reasons: string[];
  rate_pay: number | null;
  rate_schedule: number | null;
  rate_training: number | null;
  rate_leadership: number | null;
  would_stay: string | null;
  would_return: string | null;
  comments: string | null;
  language_used: string | null;
  status: string;
  notes: string | null;
};

export type ExitAnswers = {
  full_name: string;
  last_day: string;
  time_at_company: string;
  main_reason: string;
  other_reasons: string[];
  rate_pay: string;
  rate_schedule: string;
  rate_training: string;
  rate_leadership: string;
  would_stay: string;
  would_return: string;
  comments: string;
};

/* Labels the panel shows (Portuguese). The codes are what the database stores. */
export const REASON_PT: Record<string, string> = {
  pay: 'Pagamento',
  hours: 'Horário',
  workload: 'Trabalho pesado',
  distance: 'Distância',
  team: 'Equipe',
  management: 'Gestão',
  health_family: 'Saúde ou família',
  other_job: 'Outro emprego',
  moving: 'Mudança de cidade',
  other: 'Outro motivo',
};
export const TIME_PT: Record<string, string> = {
  lt_3m: 'Menos de 3 meses',
  '3_12m': 'De 3 meses a 1 ano',
  '1_3y': 'De 1 a 3 anos',
  gt_3y: 'Mais de 3 anos',
};
export const RETURN_PT: Record<string, string> = { yes: 'Sim', maybe: 'Talvez', no: 'Não' };

const ALERT_URL =
  process.env.NEXT_PUBLIC_TEAM_ALERT_URL || 'https://n8n.infra-remakingautomacoes.cloud/webhook/star-equipe';

/** Tells the team through n8n. Never blocks the person: the answer is already saved by then. */
export function sendTeamAlert(tipo: 'vaga' | 'saida', data: Record<string, unknown>) {
  try {
    fetch(ALERT_URL, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo, ...data }),
    }).catch((err) => console.error('Team alert failed:', err));
  } catch (err) {
    console.error('Team alert failed:', err);
  }
}

export async function submitExit(answers: ExitAnswers, lang: Lang) {
  const { error } = await supabase.rpc('star_exit_submit', { p: { ...answers, language_used: lang } });
  if (error) throw error;
  // Only who answered: the reasons stay in the panel, as the form promises.
  sendTeamAlert('saida', { fullName: answers.full_name });
}

function panelError(error: { message?: string; code?: string }): Error {
  const msg = error.message || '';
  if (msg.includes('SENHA_INCORRETA')) return new Error('Senha incorreta.');
  if (error.code === 'PGRST202') return new Error('Falta rodar o arquivo equipe-1 no Supabase.');
  if (msg.includes('NAO_ENCONTRADO')) return new Error('Esse registro não existe mais. Atualize a lista.');
  return new Error('Não deu para falar com o banco. Tente de novo.');
}

export type PanelKind = 'application' | 'exit';

export async function loadPanel(pin: string): Promise<{ applications: Applicant[]; exits: ExitForm[] }> {
  const { data, error } = await supabase.rpc('star_panel', { p_pin: pin });
  if (error) throw panelError(error);
  return data;
}

export async function saveRecord(pin: string, kind: PanelKind, id: string, status: string, notes: string) {
  const { error } = await supabase.rpc('star_panel_save', {
    p_pin: pin, p_kind: kind, p_id: id, p_status: status, p_notes: notes,
  });
  if (error) throw panelError(error);
}

export async function deleteRecords(pin: string, kind: PanelKind, ids: string[]) {
  const { error } = await supabase.rpc('star_panel_delete', { p_pin: pin, p_kind: kind, p_ids: ids });
  if (error) throw panelError(error);
}
