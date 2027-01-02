-- =====================================================================================================
-- Fecha a leitura pública das candidaturas. Rode SÓ DEPOIS que o painel novo estiver no ar e abrindo
-- com a senha (o painel antigo para de funcionar com isto).
-- O formulário do /careers continua gravando; ler e apagar passam a ser só pelo painel, com a senha.
-- =====================================================================================================
begin;

do $$
declare p record;
begin
  if to_regprocedure('public.star_panel(text)') is null then
    raise exception 'Rode primeiro o arquivo equipe-1-antes-de-publicar.sql.';
  end if;
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'job_applications' loop
    execute format('drop policy if exists %I on public.job_applications', p.policyname);
  end loop;
end $$;

revoke all on public.job_applications from anon, authenticated;
grant insert on public.job_applications to anon, authenticated;
alter table public.job_applications enable row level security;
create policy "job_applications insert only" on public.job_applications for insert to anon, authenticated with check (true);

commit;
notify pgrst, 'reload schema';

-- Para voltar como era: rode o free-job-applications.sql, que está na pasta supabase do CRM.
select 'Pronto. As candidaturas só abrem pelo painel.' as resultado;
