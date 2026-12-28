# Google AI Overview: medição de 28/12/2026

Buscas feitas sem login, em inglês, com o país nos EUA. Uma vez cada: o resumo muda de um dia para o outro, então isto é uma foto, não uma média.

## Onde a Star aparece

| Busca | Star no resumo? | Quem aparece |
|---|---|---|
| house cleaning Summerville SC | Não | Two Maids, A Step Above, MaidPro |
| best house cleaning service in Summerville SC | Não (3ª no mapa) | Rainbow, Brilliant Home, MaidPro, Two Maids, A Step Above |
| best house cleaning service in Charleston SC | Só uma nota no fim | The Cleaning Crew, Merry Maids, Coastal, MaidPro, Palmetto Maids, Harbor Home |
| best maid service Mount Pleasant SC | Não | Maid My Week, A Step Above, Merry Maids, MaidPure |
| best deep cleaning service Summerville SC | Não | O resumo diz que ninguém publica preço fixo de deep cleaning |
| house cleaning Summerville SC same cleaner every time | Não | Rainbow, Two Friends |
| house cleaning Summerville SC upfront flat rate pricing | Sim, 3ª | Harbor Home em destaque |
| veteran owned house cleaning Summerville SC | Sim, no título | A Step Above e Star |
| deep cleaning prices Summerville SC 3 bedroom | Sim, fonte citada, com os preços ANTIGOS | Star, Reddit, MaidPro |
| star cleaning sc summerville | Sim, dados certos | Star |

## O que o resumo usa (visto nas respostas)

1. **Ficha do Google**: nota, número de avaliações, anos de empresa, horário, horário de feriado, endereço, atributos.
2. **Texto das avaliações**: em "same cleaner every time" ganhou quem tem avaliações contando isso.
3. **Frases concretas do site**: preço, prazo da garantia, condados, checklist. Palmetto Maids e Harbor Home entraram sem estar no mapa, só por isso.
4. **Yelp e grupos do Facebook** ("Welcome to Summerville").

O resumo monta "vagas" (veterano, mais avaliações, checklist, preço) e põe uma empresa em cada uma.

## O problema maior: páginas fora do Google

A busca `site:starcleaningsc.com/locations` mostrou 3 das 10 páginas de localização: a lista geral, Johns Island e Mount Pleasant. `/locations/summerville` deu "did not match any documents". Não consegui contar o site inteiro, porque o Google parou de responder a esse tipo de busca. O Google exige que a página esteja indexada para entrar no resumo ([documentação](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). O `site:` é aproximado: a confirmação é no Search Console > Páginas.

O rastreamento está liberado (200, robots, canonical e sitemap certos). Causa provável, não confirmada: páginas de cidade muito parecidas entre si.

| Página | Texto repetido antes | Depois |
|---|---|---|
| /locations/summerville | 66% | 38% |
| Outras 8 cidades | 65% a 71% | 49% a 58% |

(Parte do texto da página, em trechos de 5 palavras, que também está na página mais parecida do site.)

## O que mudou no site

- Só Summerville mantém as tabelas completas de preço, checklist, políticas e passos. As outras cidades têm um bloco curto com link.
- Preços por número de quartos em `/deep-cleaning-summerville-sc`, no FAQ da página de preços, no guia de Summerville e no llms.txt.
- Guia de Summerville: respostas para preço de deep cleaning, mesma equipe e sábado.
- Home: os três condados e links para os guias, que não tinham nenhum link da home.
- `/book` saiu do sitemap (só redireciona). Centro da área de atendimento no schema: Summerville, não Charleston.
- Nenhuma página nova, de propósito: primeiro o Google precisa indexar as que existem.

O Google diz que ignora llms.txt e que não há schema especial para o resumo. Os dois ficam por causa das outras IAs e dos resultados normais.

## Fora do site, em ordem

1. **Search Console** > Inspeção de URL > Solicitar indexação (há limite por dia):
   - https://www.starcleaningsc.com/locations/summerville
   - https://www.starcleaningsc.com/best-house-cleaning-summerville-sc
   - https://www.starcleaningsc.com/deep-cleaning-summerville-sc
   - https://www.starcleaningsc.com/house-cleaning-prices-charleston-sc
   - https://www.starcleaningsc.com/blog/move-out-cleaning-cost-summerville-sc
   - https://www.starcleaningsc.com/blog/how-much-does-house-cleaning-cost-in-charleston-sc
   - https://www.starcleaningsc.com/locations/charleston
   - https://www.starcleaningsc.com/best-house-cleaning-charleston-sc
2. **Ficha do Google**: data de abertura (2008), atributo veteran-owned, horário de feriado, fotos e um post por semana.
3. **Avaliações**: pedir a todos os clientes, com a mensagem de `FORA-DO-SITE.md`. São 87, contra 275 da A Step Above.
4. **Yelp**: o Google mostra (843) 834-8436 perto da Star. Conferir se é da Star e, se for, trocar por (843) 297-9935.
5. **Endereço**: o Google mostra 700 Nexton Square Dr e o site não. Decidir se o site mostra também.

## Próxima medição

Repetir as 10 buscas duas a quatro semanas depois da publicação e comparar com a primeira tabela.
