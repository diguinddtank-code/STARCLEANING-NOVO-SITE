# GEO fora do site: textos prontos

Para você colar. Tudo em inglês, porque os perfis são para clientes dos EUA. A regra de ouro: **nome, telefone, site e área iguais em todos os perfis**, letra por letra.

Quando criar um perfil novo (Yelp, Bing, Apple, BBB, Angi, Thumbtack), me mande o link: eu coloco no site (`lib/businessConfig.ts` → `profiles`). É assim que as IAs ligam os perfis à mesma empresa.

---

## 0. Dados padrão (NAP)

```
Name: Star Cleaning SC
Phone: (843) 297-9935
Website: https://www.starcleaningsc.com
Email: admin@starcleaningsc.com
Office: Nexton, Summerville, SC 29486 (do not show the street address; service-area business)
Service area: Charleston, Mount Pleasant, Summerville, North Charleston, West Ashley, James Island, Johns Island, Daniel Island, Goose Creek, Hanahan, Ladson
Hours: Mon-Fri 9:00 AM - 5:00 PM, Sat 9:00 AM - 3:00 PM, Sun closed
Year established: 2008
Owner: Mariana (veteran-owned)
```

Descrição curta (até 160 caracteres, para perfis que pedem uma linha):

```
Veteran-owned house cleaning in the Charleston, SC area. Recurring, deep, move-in/out and Airbnb cleaning. Insured, background-checked, 24h re-clean guarantee.
```

Descrição longa (até 750 caracteres, serve para o Google e para o Facebook):

```
Star Cleaning SC is a veteran-owned house cleaning company with its office in Nexton, Summerville, serving the Charleston area: Charleston, Mount Pleasant, Summerville, North Charleston, West Ashley, James Island, Johns Island, Daniel Island, Goose Creek, Hanahan and Ladson. For 18 years we have cleaned Lowcountry homes weekly, bi-weekly or monthly, plus one-time deep cleans, move-in and move-out cleans, Airbnb turnovers and small offices. Every team member is background-checked, we carry $2M general liability insurance, we bring all supplies, and if anything on the checklist is missed we re-clean it free within 24 hours. Flat-rate pricing by home size, not by the hour. Free quote in about a minute at starcleaningsc.com.
```

---

## 1. Google Business Profile (o mais importante: Gemini, AI Overviews, AI Mode, Maps)

**Categorias**
- Principal: `House cleaning service`
- Adicionais: `Commercial cleaning service`, `Janitorial service`

**Áreas de atendimento** (cidades): Charleston SC, Mount Pleasant SC, Summerville SC, North Charleston SC, Goose Creek SC, Hanahan SC, Ladson SC, James Island SC, Johns Island SC.

**Serviços** (nome e descrição; o preço é opcional, já que você prefere deixar escondido):

| Serviço | Descrição |
|---|---|
| Recurring house cleaning | Weekly, bi-weekly or monthly cleaning by the same trusted team. Kitchen, bathrooms, bedrooms and living areas, every visit. |
| Deep cleaning | One-time top-to-bottom reset: baseboards, door frames, grout, hard water, fans, vents and blinds. How every recurring plan starts. |
| Move-in / move-out cleaning | Empty-home deep clean: inside cabinets, drawers, oven and fridge, bathrooms, baseboards and every floor. |
| Airbnb & vacation rental cleaning | Same-day turnovers between guests: linens, restocking, staging and photos if there is damage. |
| Office cleaning | After-hours cleaning for small offices, clinics and studios across the Charleston metro. Month-to-month. |
| Post-construction cleaning | Fine dust and residue removal after a renovation or new build, in three phases. |

**Atributos:** veteran-owned, women-owned (só se for verdade), online estimates, appointments required.

**Fotos** (uma por semana já basta): equipe uniformizada, antes e depois (sem dados de cliente), a Mariana, o escritório de Nexton e o carro da empresa, se houver.

**Posts semanais** (modelo: escolha um por semana e troque a cidade e o detalhe):
1. `Bi-weekly cleaning in [Mount Pleasant]: the same team every visit, all supplies included. Free quote at starcleaningsc.com/quote`
2. `Hard water on your shower glass? Here is how we remove it in Lowcountry homes: starcleaningsc.com/blog/how-to-remove-hard-water-stains-shower-glass-grout-charleston-sc`
3. `Moving out in [Summerville]? Our move-out clean covers inside cabinets, oven and fridge. starcleaningsc.com/services/move-in-move-out-cleaning`
4. `Hiring a cleaner? Ask these 10 questions first: starcleaningsc.com/blog/how-to-choose-house-cleaning-company-charleston-sc`

**Responder 100% das avaliações**, inclusive as de 5 estrelas, citando o serviço e a cidade quando o cliente disser:

```
Thank you, [Name]! We're so glad the [deep clean / bi-weekly cleaning] left your [Mount Pleasant] home feeling brand new. See you on the next visit. - Mariana, Star Cleaning SC
```

Para avaliação negativa:

```
[Name], thank you for telling us. This is not the standard we hold ourselves to. I'd like to make it right: please text me at (843) 297-9935 and we'll come back to re-clean. - Mariana, Star Cleaning SC
```

**Pedido de avaliação** (SMS, depois de cada limpeza; nunca oferecer desconto ou brinde em troca):

```
Hi [Name], thank you for having us today! If you were happy with your cleaning, a quick Google review helps a lot. If you can, mention what we cleaned and your neighborhood: [link de avaliação do Google]. - Star Cleaning SC
```

O link direto de avaliação fica no painel do Google Business Profile, em "Ask for reviews".

---

## 2. Yelp (a fonte número 1 do ChatGPT e da Apple)

1. Criar em biz.yelp.com.
2. Categorias: `Home Cleaning`, `Office Cleaning`.
3. "Specialties": use a descrição longa acima.
4. "History": `Established in 2008. Star Cleaning SC has cleaned Lowcountry homes for 18 years.`
5. "Meet the Business Owner": Mariana, com foto e 2 ou 3 linhas sobre ela.
6. Fotos: as mesmas do Google.
7. Área de atendimento: as mesmas cidades.

**Atenção:** o Yelp **proíbe pedir avaliações** e esconde avaliações de quem pede. Lá, só responda às avaliações que chegarem sozinhas. Para indicar o Yelp, pode usar o selo "Find us on Yelp" no site.

Quando o Yelp estiver no ar, me avise. Eu coloco o link no site e o logo do Yelp na faixa da home passa a valer.

---

## 3. Bing Places + Bing Webmaster Tools (ChatGPT, Copilot, Meta AI)

1. **Bing Places** (bingplaces.com): "Import from Google Business Profile". Confira se o nome e o telefone vieram iguais.
2. **Bing Webmaster Tools** (bing.com/webmasters): "Import from Google Search Console". Depois disso, o sitemap já vem junto.
3. **IndexNow** (avisa o Bing na hora em que uma página muda):
   - Crie uma chave: qualquer sequência de 32 letras e números (por exemplo, gerada em um gerador de UUID, sem os hífens).
   - Na Vercel, em Settings > Environment Variables, crie `INDEXNOW_KEY` com essa chave e faça um novo deploy.
   - Teste: https://www.starcleaningsc.com/indexnow-key.txt tem que mostrar a chave.
   - Depois de cada publicação grande, rode no terminal desta pasta (trocando pela sua chave):

```powershell
$env:INDEXNOW_KEY='SUA_CHAVE'; npm run indexnow
```

4. Em Bing Webmaster Tools > "AI Performance" você vê quantas vezes o site foi citado pelo Copilot.

---

## 4. Apple Business (Siri, Apple Maps)

1. Acesse business.apple.com e procure "Star Cleaning SC".
2. Reivindique (ou crie) com os mesmos dados do bloco 0.
3. Categoria: `House Cleaning`.
4. Use a descrição curta, as fotos e o horário.

---

## 5. Outros perfis (em ordem)

| Onde | O que fazer |
|---|---|
| Facebook | Em "About", colar a descrição longa, a categoria "Cleaning Service", a área de atendimento, o site e o telefone. |
| Nextdoor | O perfil já existe. Conferir se o nome, o telefone e o site estão iguais e pedir recomendações aos clientes ("Recommend"). |
| BBB (bbb.org) | Perfil gratuito: "Get listed". A acreditação é paga e opcional. |
| Angi | Perfil gratuito de empresa. As leads pagas são opcionais. |
| Thumbtack | Só se você for usar. Se não, tiramos o logo da home. |
| Foursquare | business.foursquare.com: reivindicar o local (algumas IAs usam esses dados). |
| Câmaras de comércio | Greater Summerville / Dorchester County Chamber e Charleston Metro Chamber: o diretório de membros gera uma menção local forte. |

---

## 6. Listas "Best of" e menções locais (o fator mais forte para ser recomendado)

As IAs citam muito páginas como "best house cleaning services in Charleston". Não dá para comprar o lugar; dá para ser encontrado:
- **Expertise.com** e **ThreeBestRated.com**: os dois têm formulário para empresas se apresentarem para avaliação.
- **Charleston City Paper "Best of Charleston"** e **Post and Courier "Charleston's Choice"**: pedir votos aos clientes na época da votação (todo ano; confira a data).
- **Cleaning for a Reason**: pedir que a página de parceiros tenha link para o site.
- **Blogs e grupos de bairro** (Nexton, Carolina Park, Daniel Island): patrocinar um evento ou dar uma limpeza para um sorteio da associação de moradores gera menção com link.
- **Reddit r/Charleston**: só participar de verdade, como dona. Nada de propaganda disfarçada.

Nunca: avaliação paga ou trocada por desconto, perfis falsos, listas no nosso próprio blog com a Star em primeiro lugar.
