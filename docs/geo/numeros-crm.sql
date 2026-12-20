-- Numeros proprios da Star Cleaning SC para o site (so leitura, so agregados).
-- Rodar no SQL Editor do Supabase do CRM MaidIntel. Nao altera nada: so SELECT.
-- Nenhuma linha traz nome, telefone, endereco ou qualquer dado de cliente.
-- Grupos com menos de 10 visitas ou 5 clientes saem como NULL, para ninguem ser identificado.
-- Org da Star: 00000000-0000-0000-0000-000000000001 (mesmo id dos scripts de teste do CRM).

with star as (select '00000000-0000-0000-0000-000000000001'::uuid as id),
v as (
  select
    initcap(trim(lower(coalesce(c.city, 'unknown')))) as city,
    vi.visit_date,
    vi.series_id is not null as recurring,
    vi.price,
    extract(epoch from (vi.check_out_at - vi.check_in_at)) / 60 as real_min,
    vi.client_id
  from public.ops_visits vi
  join public.ops_clients c on c.id = vi.client_id
  where vi.org_id = (select id from star)
    and vi.status = 'done'
)

-- 1) Por cidade, em 2025: limpezas feitas, clientes, % recorrente, duracao real mediana
select
  city,
  count(*) as limpezas_2025,
  case when count(distinct client_id) >= 5 then count(distinct client_id) end as clientes_2025,
  case when count(distinct client_id) >= 5 then
    round(100.0 * count(distinct client_id) filter (where recurring) / count(distinct client_id)) end as pct_clientes_recorrentes,
  case when count(*) filter (where recurring and real_min between 30 and 720) >= 10 then
    round(percentile_cont(0.5) within group (order by real_min) filter (where recurring and real_min between 30 and 720)::numeric) end as min_mediana_recorrente,
  case when count(*) filter (where not recurring and real_min between 30 and 900) >= 10 then
    round(percentile_cont(0.5) within group (order by real_min) filter (where not recurring and real_min between 30 and 900)::numeric) end as min_mediana_avulsa
from v
where visit_date between '2025-01-01' and '2025-12-31'
group by city
having count(*) >= 10
order by limpezas_2025 desc;

-- 2) Mes mais procurado (todas as cidades, 2025): visitas avulsas (deep, move) por mes
-- with ... (repita o bloco "with" acima antes de rodar esta parte)
-- select to_char(visit_date, 'MM-Mon') as mes, count(*) as avulsas
-- from v where not recurring and visit_date between '2025-01-01' and '2025-12-31'
-- group by 1 order by 1;

-- 3) Totais da empresa: limpezas feitas em 2025 e desde sempre no CRM
-- select count(*) filter (where visit_date between '2025-01-01' and '2025-12-31') as limpezas_2025,
--        count(*) as limpezas_no_crm, min(visit_date) as primeira_no_crm
-- from v;
