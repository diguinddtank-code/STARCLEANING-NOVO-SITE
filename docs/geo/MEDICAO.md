# Medição de GEO: como saber se as IAs estão recomendando a Star

Faça uma vez por mês, sempre na mesma semana. A primeira rodada é a linha de base: faça logo, antes de os perfis novos entrarem.

## 1. Teste manual (30 a 40 minutos)

- Use uma janela anônima, sem login (no ChatGPT também é possível usar sem conta).
- Se a IA perguntar a cidade, responda "Charleston, SC".
- Rode cada pergunta **3 vezes** em cada IA: as respostas mudam muito de uma vez para outra.
- Anote na planilha `medicao-prompts.csv` (abre no Excel ou no Google Sheets): para cada vez, `S` se a Star apareceu e `N` se não, a posição e quem apareceu no lugar.

IAs: ChatGPT, Gemini, Google (resposta de IA no topo da busca e o modo IA), Claude, Perplexity e Copilot.

Perguntas:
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
14. who is the best cleaning lady in Summerville
15. I need my house cleaned before guests arrive in Mount Pleasant this week

O número que importa: **em quantas das 90 respostas (15 perguntas x 6 IAs) a Star apareceu**. Compare mês a mês.

## 2. Painéis automáticos

**Google Search Console** (search.google.com/search-console)
- Em Performance, quando aparecer, use o filtro de "AI Overviews / AI Mode".
- Veja também as consultas com "near me", "cost" e o nome das cidades.

**Bing Webmaster Tools** (depois de configurar, ver `FORA-DO-SITE.md`)
- Em "AI Performance", veja as citações no Copilot e os tópicos.

**GA4: canal "AI"** (para ver as visitas vindas do ChatGPT, Perplexity etc.)
1. GA4 > Admin > Data display > Channel groups > Create new channel group.
2. Nome: `Default + AI`. Copie os canais padrão.
3. Add new channel: nome `AI assistants`, condição "Source" "matches regex":
   ```
   chatgpt\.com|chat\.openai\.com|openai|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|bing\.com/chat|you\.com|meta\.ai
   ```
4. Arraste o `AI assistants` para **acima** de "Referral" e salve.
5. Em Reports > Acquisition > Traffic acquisition, troque o agrupamento para `Default + AI`.

Os acessos pelo aplicativo do ChatGPT no celular muitas vezes chegam como "Direct", então o número real é maior que o mostrado.

## 3. O que fazer com o resultado

- **Não aparece em nenhuma IA:** o problema é fora do site (Yelp, Bing Places, avaliações, listas). Priorize o `FORA-DO-SITE.md`.
- **Aparece no Gemini e no Google, mas não no ChatGPT:** falta o Yelp e o Bing.
- **Aparece, mas com informação errada** (preço, endereço, serviço): me avise. Eu corrijo no site e no llms.txt.
- **Aparece um concorrente sempre:** veja de onde a IA tirou (os links da resposta). É ali que a Star precisa estar.
