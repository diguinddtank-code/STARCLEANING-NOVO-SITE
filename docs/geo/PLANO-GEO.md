# Plano de GEO da Star Cleaning SC

Objetivo: quando alguém perguntar ao ChatGPT, Gemini, Google (AI Overviews / AI Mode), Claude, Perplexity, Copilot ou Siri por "best house cleaning in Mount Pleasant SC", "move out cleaning Summerville", "how much is a house cleaner in Charleston", a Star Cleaning aparecer e ser recomendada.

Escrito em 2026-12-14. Fontes no fim.

---

## 1. O que a pesquisa mostrou (resumo)

### De onde cada IA tira as empresas locais

| IA | Busca na web | Dados de empresas locais | Robô que precisa estar liberado |
|---|---|---|---|
| ChatGPT | Bing + parceiros | **Yelp** (de longe a maior fonte: ~99 mil citações contra ~10 mil do Tripadvisor), BBB, Angi. Quase não usa o Google Business Profile | OAI-SearchBot (sem ele o site nem entra), ChatGPT-User |
| Google AI Overviews / AI Mode / Gemini | Google | **Google Business Profile** (cerca de 2/3 das citações), depois Yelp. Gemini lê Maps e avaliações | Googlebot |
| Claude | Brave Search | Nenhuma fonte própria conhecida: precisa estar bem no Brave e nos diretórios | Claude-SearchBot, Claude-User |
| Perplexity | Índice próprio | Não documentado | PerplexityBot, Perplexity-User |
| Copilot (Microsoft) | Bing | **Bing Places** | Bingbot |
| Siri / Apple | Applebot | **Apple Business** (antigo Business Connect) + Yelp | Applebot |
| Meta AI | Bing e Google | - | Meta-ExternalAgent |

Conclusão: o site sozinho não basta. **Google Business Profile, Yelp, Bing Places e Apple Business** são metade do jogo.

### O que faz uma empresa ser recomendada

- Sites das próprias empresas são ~42-44% das citações; listagens (GBP, Yelp etc.) outros ~42%. Reddit/fóruns só ~2%.
- Estar em listas "Best house cleaning in Charleston" de terceiros é o fator nº 1 na pesquisa da Whitespark com especialistas; esse tipo de página é o mais citado pelo ChatGPT.
- Uma página para cada serviço e conteúdo específico de cada cidade/bairro.
- Nota alta e **avaliações recentes, respondidas**, que citam o serviço e a cidade. Empresas recomendadas têm em média 4.3+.
- Menções da marca na web pesam mais que backlinks (correlação 0,66 contra 0,22).
- A proximidade ainda conta: 53-59% das recomendações estão a até 5 km. Empresas sem loja física (service area) aparecem um pouco menos.
- As respostas mudam muito: o mesmo prompt repete só 21-33% das empresas. Por isso a medição tem que repetir os prompts.

### Que tipo de conteúdo as IAs citam

- **Números concretos, estatísticas, citações (quotes) e fontes**: estudo de Princeton/Georgia Tech, até +41% de visibilidade. Encher de palavra-chave piora.
- Resposta logo no primeiro parágrafo, títulos em forma de pergunta, tabelas (preços!), FAQ escrito na página.
- Datas de "atualizado em" visíveis; o ChatGPT prefere páginas frescas.
- Dono/autor com nome e experiência real (E-E-A-T).
- O conteúdo tem que estar no HTML: os robôs de IA não executam JavaScript. (O nosso já está, o Next renderiza no servidor.)

### O que NÃO fazer

- Páginas de cidade quase iguais trocando só o nome (doorway). Hoje temos 8 em /locations e mais 8 de deep cleaning por cidade: cada uma precisa ser de verdade diferente.
- Conteúdo em massa feito só para pegar perguntas de IA (o Google chama de scaled content abuse).
- Avaliação falsa ou paga (Google, Yelp e a FTC punem).
- Lista "melhores empresas de Charleston" no nosso blog com a gente em 1º: a IA cita a lista e às vezes recomenda o concorrente.
- llms.txt não faz mal, mas quase ninguém lê (97% dos arquivos nunca recebem visita). Prioridade baixa.

---

## 2. Como o site está hoje (auditoria)

Já está bom:
- Conteúdo renderizado no servidor, 26 posts, 6 páginas de serviço, 8 de cidade + 8 de deep cleaning por cidade, FAQ, sitemap com 60 URLs e datas honestas.
- robots.txt libera GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot.
- Schema LocalBusiness com horário, área atendida, serviços, sameAs (Facebook, Instagram, Google, Yelp, Nextdoor).
- llms.txt e llms-full.txt.

Problemas:
1. **Endereço desencontrado**: o schema e o llms.txt dizem "Charleston", o site diz "based in Summerville". As IAs cruzam isso com o Google Business Profile; tem que ser igual em todo lugar.
2. **Tipos de schema inválidos**: `HouseCleaningOrMaidService` e `CleaningService` não existem no schema.org.
3. **robots.txt incompleto**: faltam Claude-SearchBot, Claude-User, Perplexity-User, Bingbot, Applebot, Meta, Amazon, DuckDuckGo, Mistral, You.com, Common Crawl.
4. **Sem Bing Webmaster Tools e sem IndexNow**: o ChatGPT e o Copilot dependem do Bing.
5. **Preço não aparece em texto**: a tabela existe (`lib/pricing.ts`), mas só aparece na calculadora. A IA não consegue responder "quanto custa" com o nosso número.
6. **A home não diz o essencial logo de cara** em texto simples: o que faz, onde, quanto custa, nota no Google. O título é emocional ("Get your weekends back"), o que é bom para gente, mas precisa de um bloco curto e factual também.
7. **Dados soltos em vários arquivos** (`businessConfig.ts`, `site.ts`, `layout.tsx`, `public/llms.txt`): fácil ficar desatualizado. O MaidIntel resolveu isso com uma fonte única que alimenta páginas, schema e llms.txt.
8. **Font Awesome via CDN**: fora da regra (ícones só lucide) e carrega um CSS a mais.
9. **/promo-quote ainda é Thanksgiving** (20%, código THANKS, datas de novembro).
10. Correção do gclid em `app/layout.tsx` ainda não subida.

---

## 3. O plano

### Fase 0: decisões do Rodrigo (antes de tudo)

- Endereço oficial no Google Business Profile: Summerville ou Charleston? Tem endereço de rua público ou é área de atendimento?
- Confirmar: veterano (quem?), 18 anos, Mariana dona/fundadora, ano de fundação, número aproximado de casas/clientes atendidos, quantas pessoas na equipe.
- Nota e número de avaliações atuais no Google e no Yelp.
- Pode publicar preços "a partir de" ou a faixa por tamanho da casa?
- O que entra no lugar do Thanksgiving no /promo-quote (oferta de fim de ano? desconto? código?).
- Pode acrescentar ao formulário a pergunta "Como você nos conheceu?" com a opção ChatGPT/IA? (muda os dados que vão para o CRM)

Respostas (2026-12-14):
- Perfil do Google como área de atendimento na região de Charleston; o escritório físico fica em Nexton (Summerville, 29486), sem o endereço público.
- Veterana, 18 anos e Mariana como dona: confirmados.
- Google: 4.9 com 79 avaliações. O Yelp ainda não foi criado.
- Preços: podem ficar numa subpágina "escondida", fora do caminho de quem vem do anúncio (home, /quote, /promo-quote).
- /promo-quote: tema Holidays.
- A pergunta "Como nos conheceu?" não entra.

### Fase 1: base técnica (feita em 2026-12-14, ainda sem commit)

1. Fonte única de fatos (`lib/facts.ts`): nome, endereço, telefone, horário, nota, avaliações, anos, dona, seguro, garantia, cidades, preços. Páginas, schema e llms.txt leem dela.
2. Schema corrigido:
   - `LocalBusiness` + `HomeAndConstructionBusiness`, com o mesmo endereço do GBP, `founder` (Mariana), `foundingDate`, `numberOfEmployees` e `sameAs` com todos os perfis.
   - `Service` por página de serviço, com `areaServed` por cidade e `Offer`/`PriceSpecification`.
   - `Person` para a Mariana na página Sobre.
3. robots.txt com a lista completa de robôs de IA de busca.
4. llms.txt e llms-full.txt gerados da fonte única (rotas, como no MaidIntel) + link no `<head>`.
5. IndexNow: arquivo de chave + aviso ao Bing a cada deploy. A chave é pública, mas quem cria a conta no Bing Webmaster é você.
6. Data "Updated" visível nas páginas de serviço, cidade e blog.
7. Trocar Font Awesome por lucide em todo o site.
8. Subir junto a correção do gclid.

### Fase 2: conteúdo no site (eu faço, em partes)

Status 2026-12-14:
- 2.1 pronto: a página de preços ficou em /house-cleaning-prices-charleston-sc, fora do menu, da home, do /quote e do /promo-quote. Os links para ela estão no post de custo, no sitemap e no llms.txt.
- 2.2 pronto: a home ganhou o bloco "At a glance", sem preço.
- 2.3 serviços: já tinham resposta no topo, checklist, o que não está incluído, FAQ e data de atualização. Nada a mudar agora.
- 2.4 cidades: cada página de cidade mostra um conjunto diferente de avaliações e mais perguntas locais. As páginas de deep cleaning por cidade perderam as seções genéricas, que ficam só em /services/deep-cleaning. Texto repetido entre duas cidades: deep cleaning de 75% para 47%, locations de 52% para 34%. Para baixar mais, só com conteúdo real de cada cidade (fotos de trabalhos, avaliações que citem o bairro).
- 2.5 pronto: /reviews com as 13 avaliações do Google, palavra por palavra, e link para as 79. Link no rodapé.
- 2.6 Sobre/Mariana: precisa de material seu (história, o veterano da família, fotos).
- 2.7 pronto: guia "How to Choose a House Cleaning Company in Charleston SC: 10 Questions to Ask".
- 2.8 blog: revisão dos 26 posts (resposta no topo, data visível, fatos corretos, link para os preços).
- Rodapé: o endereço agora é igual ao do Google ("Office in Nexton, Summerville, SC 29486 · Serving the Charleston, SC metro").
- Fase 3: textos prontos em `docs/geo/FORA-DO-SITE.md`.
- Fase 4: passo a passo em `docs/geo/MEDICAO.md` e planilha `docs/geo/medicao-prompts.csv`.

1. **Página /pricing**: tabela de preços por tamanho e serviço (recorrente semanal/quinzenal/mensal, deep, move in/out), o que muda o preço e o que está incluído. Frase-resposta no topo: "A bi-weekly cleaning for a 1,500 sq ft home in Charleston costs $150-$165 with Star Cleaning SC."
2. **Home**: bloco factual curto logo após o hero (quem somos, onde, a partir de quanto, nota no Google, seguro, garantia), sem perder o tom atual.
3. **Páginas de serviço**: resposta no topo, tabela do que está incluído, quanto tempo leva, faixa de preço, FAQ e data de atualização.
4. **Páginas de cidade**: cada uma de verdade diferente, com bairros e ZIPs, tipo de casa da região (casas históricas no centro, casas novas em Nexton), avaliações de clientes daquela cidade, fotos de trabalhos reais e o tempo de chegada. Decidir se /locations/x e /deep-cleaning-x-sc continuam separadas ou se viram uma página mais forte por cidade, com redirect.
5. **/reviews**: avaliações reais do Google com nome, cidade e serviço, e link para o Google. Citações ajudam a IA.
6. **Sobre / Mariana**: história, veterano, números reais, foto, equipe. Frases dela nos posts ("Mariana, owner: ...").
7. **Página "How to choose a house cleaning company in Charleston"**: critérios honestos (seguro, background check, W-2 x terceirizado, garantia, preço), sem lista com a gente em 1º lugar.
8. **Os 26 posts**: revisar para resposta no primeiro parágrafo, números com fonte, frase da Mariana, data de atualização e link para /pricing e para a cidade. Novos posts só para perguntas reais que a IA recebe ("Is it worth hiring a house cleaner in Summerville?", "How much to tip", "Airbnb turnover Folly Beach").

### Fase 3: fora do site (você faz, eu preparo os textos)

Em ordem de impacto:
1. **Google Business Profile**: categoria principal "House cleaning service", serviços com preço, descrição igual à do site, fotos de trabalhos, um post por semana e **responder 100% das avaliações**.
2. **Yelp**: perfil completo, fotos, serviços, responder avaliações. É a fonte nº 1 do ChatGPT e da Apple.
3. **Bing Places** (dá para importar do Google) + **Bing Webmaster Tools** (importa do Search Console).
4. **Apple Business** (Apple Maps / Siri).
5. BBB, Angi, Thumbtack, Nextdoor, Facebook, Foursquare: nome, endereço e telefone idênticos em todos.
6. **Avaliações**: pedir depois de cada limpeza (link direto do Google), pedindo para contar o serviço e o bairro. Ritmo constante vale mais que um volume grande de uma vez.
7. **Listas e menções locais**: Expertise.com, ThreeBestRated, Charleston City Paper "Best of", Câmara de Comércio de Summerville/Charleston, Cleaning for a Reason (link para o site), blogs e grupos de bairro. Nada pago para avaliação.

### Fase 4: medir (todo mês)

- 15 prompts fixos (abaixo), rodados 3x cada no ChatGPT, Gemini, Google AI Mode, Claude, Perplexity e Copilot, sem login. Anotar numa planilha se a Star aparece e em que posição.
- Google Search Console: relatório de IA (AI Overviews / AI Mode).
- Bing Webmaster Tools: relatório "AI Performance" (citações no Copilot).
- GA4: canal "AI" com a regra `chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com` (você cria no GA4, eu passo o passo a passo).
- Pergunta "Como nos conheceu?" no formulário (se aprovada).

Prompts para acompanhar:
1. best house cleaning service in Charleston SC
2. best house cleaners in Mount Pleasant SC
3. house cleaning Summerville SC
4. maid service North Charleston
5. deep cleaning Daniel Island
6. move out cleaning Summerville SC
7. Airbnb turnover cleaning Charleston
8. how much does house cleaning cost in Charleston SC
9. veteran owned cleaning company Charleston
10. reliable cleaning company James Island
11. post construction cleaning Charleston SC
12. house cleaning Nexton Summerville
13. recurring maid service West Ashley
14. who is the best cleaning lady in Summerville (linguagem natural)
15. I need my house cleaned before guests arrive in Mount Pleasant this week

---

## 4. Design para estudarmos juntos

- No celular, o primeiro scroll mostra só o título e a foto; o formulário começa no fim da tela. Testar o formulário (ou um botão "Free quote in 60 sec") subindo um pouco.
- Mostrar o preço "a partir de" na home e nos serviços (ajuda a IA e reduz curiosos).
- Ícones: trocar todos os Font Awesome por lucide.
- Selo de nota do Google com o número real, clicável para o perfil.
- /promo-quote: tema novo no lugar do Thanksgiving.

---

## 5. Ordem de execução

1. Fase 0 (respostas do Rodrigo)
2. Fase 1 inteira + correção do gclid + /promo-quote → um commit quando você mandar subir
3. Fase 2.1 (/pricing) e 2.2 (home)
4. Fase 3: te entrego os textos de GBP, Yelp, Bing e Apple prontos para colar
5. Fase 2.3 a 2.6 (serviços, cidades, reviews, Sobre)
6. Fase 2.7 e 2.8 (guia de escolha e revisão do blog)
7. Primeira medição (Fase 4) para ter a linha de base; repetir todo mês

---

## Fontes

- OpenAI, ChatGPT search: https://help.openai.com/en/articles/9237897-chatgpt-search
- OpenAI, robôs: https://developers.openai.com/api/docs/bots
- Anthropic, robôs: https://support.claude.com/en/articles/8896518
- Perplexity, robôs: https://docs.perplexity.ai/guides/bots
- Apple, Applebot: https://support.apple.com/en-us/119829
- Google, AI features e site: https://developers.google.com/search/docs/appearance/ai-features
- Google, spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Bing, AI Performance: https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- BrightLocal, fontes de diretórios por IA (nov/2026): https://www.brightlocal.com/resources/ai-directory-sources/
- BrightLocal, visibilidade local em IA: https://www.brightlocal.com/research/local-ai-visibility-study/
- Yext, 6,8 mi de citações: https://www.yext.com/blog/ai-citations-86-percent-of-sources-are-brand-managed
- Whitespark, fatores locais 2025: https://whitespark.ca/local-search-ranking-factors/
- Ahrefs, menções x AI Overviews: https://ahrefs.com/blog/ai-overview-brand-correlation/
- Ahrefs, listas "best": https://ahrefs.com/blog/best-lists-research/
- Ahrefs, frescor do conteúdo: https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/
- Ahrefs, llms.txt: https://ahrefs.com/blog/llmstxt-study/
- GEO (Princeton/Georgia Tech): https://arxiv.org/abs/2311.09735
- C-SEO Bench: https://arxiv.org/abs/2506.11097
- Vercel, robôs de IA e JavaScript: https://vercel.com/blog/the-rise-of-the-ai-crawler
- Claude usa Brave: https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/
- Yelp + OpenAI: https://axios.com/2026/07/23/yelp-reviews-chatgpt-geo-partnership

Observação: BrightLocal, Yext, Whitespark e Ahrefs vendem ferramentas de SEO; os números delas são correlação, não regra oficial. Nenhuma IA publica como escolhe empresas locais.
