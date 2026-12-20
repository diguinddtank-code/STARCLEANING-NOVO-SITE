# Parte 2: buscas locais de alta intenção

Feito em 20/12/2026. Testes no build de produção local (`next start`) e no site no ar.

---

## 1. Auditoria técnica

### O que os robôs leem sem JavaScript
- Rastreei as 72 URLs do sitemap com HTTP simples, sem JavaScript. Em todas, o texto principal, os preços e as perguntas frequentes vêm no HTML do servidor. Conferi frases específicas na Summerville, na página de preços, na de deep cleaning, na comparação com apps e na home.
- O conteúdo de dentro das abas e das sanfonas também está no HTML. Não há nada que só apareça depois de carregar.

### Bloqueio de robôs (Vercel)
- Chamei o site no ar como GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Bingbot e Googlebot. Todos recebem **200** com a página completa, sem desafio nem bloqueio.
- O robots.txt libera todos os robôs de IA. Ele só bloqueia `/api/` e `/admin/`, e isso não mudou.
- **Não precisa desligar nada.** Se um dia ativarem *Vercel > Firewall > Bot Protection* ou a regra "AI Bots", deixem em "Allow" para os robôs de busca.

### Core Web Vitals no celular
O PageSpeed Insights recusou por limite de uso (sem chave). Rodei o Lighthouse no build local, com celular simulado:

| Página | Nota | LCP | TBT (prevê o INP) | CLS |
|---|---|---|---|---|
| /locations/summerville | 66 | 2,1 s | 3,0 s | 0 |
| /deep-cleaning-summerville-sc | 62 | 2,2 s | 5,1 s | 0 |
| /services/deep-cleaning | 66 | 1,4 s | 2,3 s | 0 |

- LCP e CLS estão bons.
- O ponto fraco é o **JavaScript na abertura (TBT alto)**, o que é risco para o INP. Pesam um bloco de 223 KB das animações e os scripts de rastreamento.
- Os scripts de rastreamento ficam no layout raiz e **não mexi** neles.
- Os dados reais de usuários estão em *Search Console > Core Web Vitals*. Olhe lá antes de decidir.
- Sugestão para depois: carregar menos animação nas páginas de cidade e de serviço.

### Tabela por página (cidades, serviços e guias)
"Parecida" = maior sobreposição de texto com outra página do site.

| Página | Busca principal | Title | h1 | Parecida | Schema |
|---|---|---|---|---|---|
| /locations/summerville | house cleaning summerville sc | **novo**: House Cleaning in Summerville, SC \| Nexton to Downtown \| Star Cleaning | House cleaning in Summerville, SC. | 43% | WebPage, Service com preços, FAQPage, Breadcrumb |
| /locations/charleston | house cleaning charleston sc | House Cleaning Charleston SC \| Veteran-Owned Maids | ok | 42% | WebPage, Service, FAQ, Breadcrumb |
| /locations/mount-pleasant | house cleaning mount pleasant sc | ok | ok | 39% | idem |
| /locations/north-charleston, ladson, james-island, daniel-island, johns-island | house cleaning [cidade] sc | ok | ok | 42–45% | idem |
| /deep-cleaning-[8 cidades]-sc | deep cleaning [cidade] sc | Deep House Cleaning in [cidade] SC | ok | **58–64%** | idem |
| /services/residential-cleaning | recurring / weekly maid service | **House Cleaning Charleston SC** (disputa com /locations/charleston) | ok | 40% | Service, FAQ |
| /services/deep-cleaning | deep cleaning service | **Deep Cleaning Charleston SC** (disputa com /deep-cleaning-charleston-sc) | ok | 41% | Service, FAQ |
| /services/move-in-move-out-cleaning | move out cleaning charleston sc | ok | ok | 41% | Service, FAQ |
| /house-cleaning-prices-charleston-sc | house cleaning prices charleston sc | ok | ok | 9% | Service com preços, FAQ |
| /best-house-cleaning-[3 cidades] | best house cleaning [cidade] | ok | ok | 24–25% | WebPage, FAQ |
| /quote e /book | (formulário) | **mesmo title** | mesmo h1 | **100%** | — |

Todas as páginas estão no sitemap; /careers saiu do sitemap e do llms.txt.

### Problemas encontrados
1. **As páginas /deep-cleaning-[cidade] são 58 a 64% iguais entre si.** É o maior risco de "doorway page". Proposta: depois de você aprovar Summerville, cada uma ganha conteúdo próprio, ou as cidades sem nada próprio viram uma seção dentro da página da cidade principal.
2. **Duas disputas de busca.**
   - /services/deep-cleaning e /deep-cleaning-charleston-sc disputam "deep cleaning charleston sc".
   - /services/residential-cleaning e /locations/charleston disputam "house cleaning charleston sc".
   - Proposta: as páginas de serviço miram o serviço ("Recurring House Cleaning: Weekly, Bi-Weekly, Monthly", "Deep Cleaning Service: Checklist and Prices"), e as de cidade miram a cidade.
3. **O post "how much does house cleaning cost" disputa com a página de preços.** Proposta: o post passa a responder "o que muda o preço / gorjeta / quanto pagar" e manda para a página de preços.
4. **/quote e /book são a mesma página.** São do formulário, então não mexi. Sugestão: o /book apontar canonical para /quote, ou redirecionar. Você decide.
5. **/our-team tem 2 h1** (texto repetido para celular e desktop). É coisa pequena.
6. **O link da Wikipedia de Johns Island apontava para uma página de desambiguação.** Corrigido.
7. **Formas de pagamento alinhadas** (home, FAQ, termos e schema): cartão de crédito e débito, Apple Pay, Google Pay, Link, Venmo, Zelle, cheque e dinheiro.

---

## 2. Mapa de buscas

### Mapa ou orgânico
O perfil no Google fica em Nexton, Summerville (29486). As distâncias abaixo são aproximadas.

| Cidade | Distância do perfil | Onde brigar |
|---|---|---|
| Summerville | 0–10 mi | **Mapa** + orgânico |
| Ladson | ~10 mi | **Mapa** + orgânico |
| Goose Creek | ~10 mi | **Mapa** (perfil) + menção na página de Summerville |
| North Charleston | ~12–18 mi | Mapa difícil; foco no **orgânico** |
| Hanahan | ~15 mi | Orgânico |
| Daniel Island | ~18 mi | Orgânico e IA |
| Charleston (centro), West Ashley | ~25 mi | **Orgânico e IA** |
| Mount Pleasant | ~28 mi | **Orgânico e IA** |
| James Island, Johns Island | ~30 mi | **Orgânico e IA** |

**Link do perfil no Google para o site:** coloque `https://www.starcleaningsc.com/locations/summerville?utm_source=google&utm_medium=organic&utm_campaign=gbp`. Isso é feito no painel do perfil, por você. Hoje o perfil provavelmente aponta para a home.

### Uma busca principal por página

| Página | Busca principal | Variações |
|---|---|---|
| /locations/[cidade] | house cleaning [cidade] sc | maid service [cidade], cleaning service [cidade], house cleaners [cidade] |
| /deep-cleaning-[cidade]-sc | deep cleaning [cidade] sc | deep house cleaning [cidade], one time cleaning [cidade] |
| /best-house-cleaning-[cidade] | best house cleaning [cidade] | best cleaning service [cidade], top rated house cleaners |
| /services/residential-cleaning | recurring house cleaning charleston area | weekly / bi-weekly maid service |
| /services/move-in-move-out-cleaning | move out cleaning charleston sc | move in cleaning, end of lease cleaning |
| /services/vacation-rental-airbnb-cleaning | airbnb cleaning charleston sc | vacation rental turnover cleaning |
| /services/post-construction-cleaning | post construction cleaning charleston sc | construction cleanup |
| /services/commercial-office-cleaning | office cleaning charleston sc | commercial cleaning |
| /house-cleaning-prices-charleston-sc | house cleaning prices charleston sc | house cleaning cost, how much is a maid |
| / (home) | marca + house cleaning charleston area | Star Cleaning SC |

"near me" depende do perfil no Google e da distância, não do texto.

### Buscas importantes ainda sem página, e com dado real para cobrir
1. **move out cleaning summerville**: preço real, militares com 10% (a Joint Base Charleston é vizinha) e novos bairros.
2. **post construction cleaning summerville / new construction cleaning nexton**: Nexton, Cane Bay e Carnes Crossroads, com detalhe real que já está no projeto.
3. **move out cleaning mount pleasant**: só se tivermos o que dizer de próprio (prazo de aluguel, condomínios). Senão, não vale.
4. **house cleaning goose creek / hanahan / west ashley**: viram "também atendemos" na cidade vizinha. Goose Creek já entrou na de Summerville.

---

## 3. Números próprios (esperando seu OK e o da Mariana)

Não acessei o banco do CRM: ele tem dados de clientes e as chaves de produção. Deixei a consulta pronta em `docs/geo/numeros-crm.sql`.
- Ela é **só leitura** e **só agregada**.
- Uma cidade com menos de 10 visitas ou 5 clientes não aparece, para ninguém ser identificado.
- Rode no *Supabase > SQL Editor* do CRM, ou peça na sessão do CRM.

Números propostos, com "atualizado em dezembro de 2026":

| Número | Onde entra |
|---|---|
| Limpezas feitas em 2025, por cidade | página da cidade ("We cleaned X homes in Summerville in 2025") |
| % de clientes recorrentes, por cidade | página da cidade e llms.txt |
| Duração mediana real (check-in a check-out) de uma limpeza recorrente e de uma avulsa | página de preços, guia de deep clean |
| Mês com mais pedidos de deep/move | post de pollen season e de move-out |
| Total de limpezas no CRM desde o início | home e About |

O preço médio por tamanho de casa já está publicado (tabela oficial). O CRM não guarda a metragem em coluna própria, então não dá para tirar um "médio" confiável.

---

## 4. Página de Summerville (pronta para você aprovar o estilo)

O que mudou em /locations/summerville. As outras cidades continuam como estavam.
- **Title:** "House Cleaning in Summerville, SC | Nexton to Downtown | Star Cleaning". Sem "a partir de $X" no título nem no texto, a pedido do dono (o cliente pode entender errado). As tabelas completas continuam na página.
- **Primeiras palavras respondem sozinhas:** quem somos, escritório em Nexton, bairros, preço fixo por tamanho da casa e como pedir orçamento.
- **Seções com títulos em forma de pergunta:**
  - "How much does house cleaning cost in Summerville?": tabelas em HTML por tamanho (semanal, quinzenal e mensal; deep e move-out), sem contrato, 10% para militares e os extras com preço.
  - "Which Summerville neighborhoods do you clean?": 6 bairros com o detalhe local que já estava no projeto, mais "também atendemos Goose Creek".
  - "What is included in a Summerville house cleaning?": checklist e o que não está incluso.
  - "What if something is missed?": garantia, cancelamento com 24h, seguro, equipe W-2, mesma equipe, produtos, tempo de resposta e idiomas.
- **4 perguntas frequentes da cidade:** pólen, casas novas, "vocês são mesmo de Summerville?" e "cobra mais em Summerville?".
- **Data visível:** "Updated December 20, 2026", também no schema e no sitemap.
- Links para Ladson, North Charleston, Charleston, serviços e comparações.

---

## 5. Dados estruturados

- **Um único LocalBusiness** com `@id` fixo (`https://www.starcleaningsc.com/#localbusiness`). As páginas só apontam para ele.
- **Saíram o aggregateRating e todos os Review** do schema (home, /reviews e o geral). As avaliações continuam visíveis como texto.
- **areaServed:** cada cidade com o nome completo ("Summerville, South Carolina") e `sameAs` para a Wikipedia e o Wikidata. Os 11 IDs foram conferidos um a um na API da Wikipedia/Wikidata:
  - Charleston Q47716, Summerville Q947304, Mount Pleasant Q1010216, North Charleston Q847538;
  - James Island Q6136614, Daniel Island Q5217586, Johns Island Q6268062, Ladson Q2136587;
  - West Ashley Q7984326, Goose Creek Q1537768, Hanahan Q2360629.
- **hasOfferCatalog com preço:** recorrente de $105 a $585, deep de $225 a $806, move-in/out de $315 a $1.470 (PriceSpecification em USD).
- **description** = a frase padrão da marca, sem nota.
- **Falta você me passar:**
  - o link do perfil com o **CID** (no Google Maps, abra o perfil, "Compartilhar", ou o link `maps.google.com/?cid=...`);
  - o link do **BBB**, quando existir.
- **Validação:** depois do deploy, rode a URL no Rich Results Test (search.google.com/test/rich-results) e no validator.schema.org. Os dois precisam da página no ar.

## 6. Ligações internas
- **/locations** liga todas as cidades.
- **Cada cidade** liga as vizinhas ("House cleaning in Ladson"), os serviços e as comparações (agora também a comparação com apps).
- **As páginas de serviço** ligam as cidades com âncora descritiva ("House Cleaning in Summerville").
- **Falta:** a home liga as cidades só pelo nome (menu e rodapé). Proposta para a próxima rodada: uma linha na home com "House cleaning in Summerville, Charleston, Mount Pleasant..." fora do Hero, que é arquivo de formulário.
- **Nenhuma página nova ficou órfã.** A comparação com apps recebe links do guia, do "How to choose" e de todas as cidades.

## 7. Indexação
- **IndexNow já existia e está no ar** (chave em `/eb37fb...txt`, resposta 200). **Não precisa de variável de ambiente.**
- Depois de cada "sobe", rode:
  ```powershell
  npm run indexnow
  ```
- **Sitemap:** o lastmod de Summerville agora é 2026-12-20, e /careers saiu.
- **llms.txt:** uma linha por cidade, com os serviços, "flat prices by home size" com link da página de preços, bairros e ZIP.

---

## 8. Fora do site, em ordem de prioridade

1. **Perfil no Google** (o que mais pesa no mapa e no Gemini/AI Overviews):
   - link do site com a UTM acima;
   - categoria principal "House cleaning service" e secundárias só se forem verdade ("Janitorial service" só se fizerem escritório de fato);
   - área de atendimento com as cidades;
   - serviços com descrição e o mesmo preço do site;
   - fotos reais de trabalho;
   - 1 post por semana citando cidade e serviço;
   - responder toda avaliação citando o serviço.
2. **Bing Places** (o ChatGPT busca pelo Bing): importar do Google, com nome, endereço e telefone idênticos. Depois, **Bing Webmaster Tools**, importando do Search Console.
3. **Apple Business Connect** (Siri e Apple Maps): mesmo nome, endereço e telefone.
4. **Avaliações:** pedir logo depois de uma limpeza boa, pedindo que contem o serviço e o bairro. Sem roteiro, sem desconto, sem parente nem funcionário.
5. **Yelp** (fonte direta do ChatGPT): fotos, horário, serviços e descrição padrão. O perfil já existe.
6. **Corrigir o recommended.app**: mostra "Open 24 Hours" e preços errados. Pedir correção pelo formulário deles.
7. **BBB:** cadastro (gratuito para listar).
8. **Nextdoor:** a dona, identificada como dona, responde quem pede indicação em Summerville e Mount Pleasant.
9. **Prêmios com voto do público:**
   - Charleston City Paper "Best of Charleston";
   - Post and Courier "Charleston Choice";
   - "Best of Summerville" do Summerville Journal Scene.
   - Ver as datas de indicação de cada um.
10. **Câmaras:** Greater Summerville/Dorchester County Chamber e Charleston Metro Chamber. O diretório de membros é citado pelas IAs.
11. **Imprensa local:** Post and Courier, Charleston Business Journal, Patch Summerville. Pauta: empresa veterana com 18 anos, ou uma dica de limpeza na temporada de pólen com os números do item 3.
12. **Parcerias:** corretores e administradoras de imóveis (move-out), construtoras de Nexton e Cane Bay (pós-obra).
13. **Reddit (r/Charleston, r/Summerville):** só a dona, identificada como dona, respondendo pedidos de indicação. Nunca conta falsa.

**Mapa de fontes:**
- Rode as 15 perguntas abaixo e anote quais sites as IAs citam.
- Os que citam concorrentes e não citam a gente viram a lista de onde entrar.
- Ainda não rodei: precisa de você logado em cada IA, e é a medição "antes".

## 9. O que não fazer
- Cidade ou palavra-chave no nome do perfil.
- Endereço virtual.
- Página de cidade igual trocando só o nome.
- Texto escondido, rede de blogs ou link comprado.
- Avaliação falsa ou trocada por desconto.
- Estrela no schema do próprio site (já removido).
- Geotag em foto.

## 10. Medição

**Search Console** (Desempenho > Páginas e Consultas), por página:
- /locations/summerville: "house cleaning summerville sc", "maid service summerville", "cleaning service summerville sc", "house cleaners summerville sc"
- /locations/ladson e North Charleston: "house cleaning ladson sc", "house cleaning north charleston"
- /deep-cleaning-summerville-sc: "deep cleaning summerville sc"
- /services/move-in-move-out-cleaning: "move out cleaning charleston sc", "move out cleaning summerville"
- /house-cleaning-prices-charleston-sc: "house cleaning prices charleston sc", "how much is house cleaning in charleston"
- Marca: "star cleaning sc", "star cleaning summerville"

**Perfil no Google > Desempenho:** buscas que mostraram o perfil, cliques no site, ligações e rotas. Compare mês a mês.

**15 perguntas para rodar todo mês** no ChatGPT, Perplexity, Gemini e Google. Anote se a Star aparece, em que posição e quais fontes foram citadas.
1. Best house cleaning service in Summerville SC
2. Best house cleaners in Charleston SC
3. Maid service in Mount Pleasant SC
4. Who does move out cleaning in Charleston SC?
5. Deep cleaning service near Summerville SC
6. How much does house cleaning cost in Charleston SC?
7. Recommend a reliable cleaning company in Summerville South Carolina
8. Veteran-owned cleaning company Charleston SC
9. House cleaning Nexton SC
10. Cleaning company or Thumbtack for a house cleaner in Charleston?
11. Is Star Cleaning SC a good company?
12. Best cleaning service for weekly cleaning in Mount Pleasant
13. Airbnb turnover cleaning Charleston SC
14. Post construction cleaning Summerville SC
15. Eco-friendly pet-safe house cleaning Charleston SC

**Rastreador em grade (opcional):**
- **Local Falcon:** planos desde US$ 24,99/mês (Starter, 7.500 créditos), Basic US$ 49,99, Pro US$ 99,99. Para 1 local e 3–5 buscas por mês, o Starter basta.
- **BrightLocal:** plano Track por cerca de US$ 31/mês no anual (grade para até 5 buscas).
- Os preços vêm de busca, então confira na página deles.
- **Não assinei nada.** Minha opinião: vale o Local Falcon Starter só para Summerville, Ladson e Goose Creek, onde dá para brigar pelo mapa. Para o resto, o Search Console já mostra o que precisa.
