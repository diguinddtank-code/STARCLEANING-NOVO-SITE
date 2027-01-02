-- =====================================================================================================
-- Painel da equipe (site): formulário de saída (/exit), etapas e anotações dos candidatos, senha do painel.
-- 1) Troque a senha na linha marcada com <<<  2) Cole o arquivo inteiro no SQL Editor do Supabase  3) Run.
-- Rode ANTES de publicar o site. Não muda o painel que está no ar. Pode rodar de novo (troca a senha).
--
-- Os dados das saídas ficam no schema star_team, que a API pública não mostra. O site só chega neles
-- pelas funções public.star_*, e o painel só lê com a senha certa. Nada do CRM é alterado.
-- =====================================================================================================
begin;

create schema if not exists star_team;
revoke all on schema star_team from public, anon, authenticated;

-- A senha do painel (guardada embaralhada)
create table if not exists star_team.config (
  id boolean primary key default true check (id),
  salt text not null,
  pin_hash text not null
);

do $$
declare
  nova text := 'COLOQUE-A-SENHA-AQUI';   -- <<< troque só o texto entre aspas (mínimo 6 caracteres)
  sal text := gen_random_uuid()::text;
begin
  if nova = 'COLOQUE-A-' || 'SENHA-AQUI' or length(trim(nova)) < 6 then
    raise exception 'Troque a senha na linha marcada com <<< (mínimo 6 caracteres) e rode de novo.';
  end if;
  insert into star_team.config (id, salt, pin_hash)
  values (true, sal, encode(sha256(convert_to(sal || trim(nova), 'UTF8')), 'hex'))
  on conflict (id) do update set salt = excluded.salt, pin_hash = excluded.pin_hash;
end $$;

-- Respostas do formulário de saída
create table if not exists star_team.exit_forms (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  last_day date,
  time_at_company text,
  main_reason text not null,
  other_reasons text[] not null default '{}',
  rate_pay smallint check (rate_pay between 1 and 5),
  rate_schedule smallint check (rate_schedule between 1 and 5),
  rate_training smallint check (rate_training between 1 and 5),
  rate_leadership smallint check (rate_leadership between 1 and 5),
  would_stay text,
  would_return text,
  comments text,
  language_used text,
  status text not null default 'new',
  notes text
);
alter table star_team.exit_forms enable row level security;
alter table star_team.config enable row level security;
revoke all on all tables in schema star_team from public, anon, authenticated;

-- Candidatos: anotações da equipe (a coluna status já existe)
alter table public.job_applications add column if not exists notes text;

-- Confere a senha. Errou: espera meio segundo e recusa.
create or replace function star_team.check_pin(p_pin text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (
    select 1 from star_team.config c
    where c.pin_hash = encode(sha256(convert_to(c.salt || trim(coalesce(p_pin, '')), 'UTF8')), 'hex')
  ) then
    perform pg_sleep(0.5);
    raise exception 'SENHA_INCORRETA';
  end if;
end $$;

-- O /exit grava por aqui. Só grava: não devolve nada de ninguém.
create or replace function public.star_exit_submit(p jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if length(trim(coalesce(p->>'full_name', ''))) < 2 or coalesce(p->>'main_reason', '') = '' then
    raise exception 'FALTAM_DADOS';
  end if;
  insert into star_team.exit_forms (
    full_name, last_day, time_at_company, main_reason, other_reasons,
    rate_pay, rate_schedule, rate_training, rate_leadership,
    would_stay, would_return, comments, language_used
  ) values (
    left(trim(p->>'full_name'), 120),
    nullif(p->>'last_day', '')::date,
    left(p->>'time_at_company', 20),
    left(p->>'main_reason', 30),
    case when jsonb_typeof(p->'other_reasons') = 'array'
      then array(select left(x, 30) from jsonb_array_elements_text(p->'other_reasons') x limit 12)
      else '{}' end,
    nullif(p->>'rate_pay', '')::smallint,
    nullif(p->>'rate_schedule', '')::smallint,
    nullif(p->>'rate_training', '')::smallint,
    nullif(p->>'rate_leadership', '')::smallint,
    left(nullif(trim(p->>'would_stay'), ''), 2000),
    left(p->>'would_return', 10),
    left(nullif(trim(p->>'comments'), ''), 4000),
    left(p->>'language_used', 5)
  );
end $$;

-- Painel: lê tudo
create or replace function public.star_panel(p_pin text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform star_team.check_pin(p_pin);
  return jsonb_build_object(
    'applications', coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc) from public.job_applications a), '[]'::jsonb),
    'exits', coalesce((select jsonb_agg(to_jsonb(e) order by e.created_at desc) from star_team.exit_forms e), '[]'::jsonb)
  );
end $$;

-- Painel: muda a etapa e a anotação de um registro
create or replace function public.star_panel_save(p_pin text, p_kind text, p_id uuid, p_status text, p_notes text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform star_team.check_pin(p_pin);
  if p_kind = 'application' and p_status in ('new', 'contacted', 'interview', 'hired', 'declined') then
    update public.job_applications set status = p_status, notes = left(p_notes, 4000) where id = p_id;
  elsif p_kind = 'exit' and p_status in ('new', 'reviewed') then
    update star_team.exit_forms set status = p_status, notes = left(p_notes, 4000) where id = p_id;
  else
    raise exception 'PEDIDO_INVALIDO';
  end if;
  if not found then raise exception 'NAO_ENCONTRADO'; end if;
end $$;

-- Painel: apaga os registros escolhidos
create or replace function public.star_panel_delete(p_pin text, p_kind text, p_ids uuid[]) returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  perform star_team.check_pin(p_pin);
  if p_kind = 'application' then
    delete from public.job_applications where id = any(p_ids);
  elsif p_kind = 'exit' then
    delete from star_team.exit_forms where id = any(p_ids);
  else
    raise exception 'PEDIDO_INVALIDO';
  end if;
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function star_team.check_pin(text) from public, anon, authenticated;
revoke all on function public.star_exit_submit(jsonb), public.star_panel(text),
  public.star_panel_save(text, text, uuid, text, text), public.star_panel_delete(text, text, uuid[]) from public;
grant execute on function public.star_exit_submit(jsonb), public.star_panel(text),
  public.star_panel_save(text, text, uuid, text, text), public.star_panel_delete(text, text, uuid[]) to anon, authenticated;

commit;
notify pgrst, 'reload schema';

select 'Pronto. Pode publicar o site.' as resultado;
