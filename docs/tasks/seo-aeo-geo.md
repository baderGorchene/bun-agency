# Tasks: SEO, AEO and GEO

Last updated: 2 January 2027. Tick a box when it is done and add the date.

To resume with Claude, say: "Read docs/tasks/seo-aeo-geo.md and do task G2" (or any other number).

## Where things stand

- Audit of all 54 live pages on 26 December 2026: **SEO 7/10, GEO 4/10, AEO 7/10**. These scores are a judgement, not a measurement. Details: [Word report](../../seo-reports/seo-audit-aapit-com-2026-12-26.docx).
- **Already good, leave alone:** full text in the HTML, three linked languages, canonicals, sitemap, robots.txt open to AI crawlers, public prices, direct answers at the top of service pages.
- **What holds the site back:** nothing confirms who Aapit is, there is no client proof, and there are no guides or articles.
- The wider business plan is in [strategy.md](../strategy.md).

**Meaning:** SEO is being found in search results. AEO is having your sentence used as the direct answer. GEO is being named and cited when an AI writes the answer.

## Do these first

1. **G1** Put the social link fix online
2. **S1** Search Console, Bing and analytics, so you can measure everything after it
3. **G2** Legal notice
4. **G3** About page
5. **G4** Real reviews and a first case study
6. **R1 and R2**, then **S2** Price guides

## GEO: prove who you are

- [ ] **G1. Put the social link fix online.** LinkedIn (another company's page) and Behance (page not found) are removed, and Instagram now points to @aapit.agency. This is committed on the `fix/seo-profiles` branch but was not merged or deployed on 26 December 2026.
  - Done when: the footer on www.aapit.com shows only the right Instagram.
- [ ] **G2. Legal notice, privacy and terms as real pages.** Today privacy and terms are pop-ups without an address, and there is no legal notice.
  - You provide: legal name, status, registration number, address, phone, publication director. The live site is served by Cloudflare, so list its details as host.
  - Needs R5 first. Claude can build the pages.
- [ ] **G3. About page.**
  - You provide: who runs Aapit, a real photo, experience, city, when it started, languages spoken.
  - Claude can build the page and add founder, address and founding date to the Organization data in `src/lib/schema.ts`.
- [ ] **G4. Real proof.** Get 3 to 5 reviews and one case study with the client's name, problem, deadline and result, with written permission.
  - Never present the three concept projects as client work.
- [ ] **G5. One location sentence everywhere.** The homepage says "Basée en Tunisie & France", while the France page and pricing FAQ say the team is in Tunisia.
  - You decide the true wording. Suggestion: "Équipe en Tunisie, clients en France et en Tunisie".
- [ ] **G6. Complete the Instagram profile.** Add a one-line description and https://www.aapit.com. Neither was visible on 26 December 2026.
- [ ] **G7. Outside profiles.** Create your own LinkedIn page, then Sortlist, Clutch or Malt, with the same name, description and prices as the site. Then add the links to `SOCIAL_URLS` in `src/data/site.ts` and the footer in `src/components/Layout.tsx`.
  - Needs R4 for the choice of directories.

## SEO: get found

- [ ] **S1. Measurement.** Submit https://www.aapit.com/sitemap.xml in Google Search Console and Bing Webmaster Tools. Choose an analytics tool: the site already sends events to `window.dataLayer`, but nothing receives them.
  - You do: the accounts. Claude can do: the installation, and consent handling if the tool needs it.
- [ ] **S2. Two price guides.** "Combien coûte un site web pour un artisan ?" in French, and "Prix d'un site web en Tunisie (TND)" in French and Arabic.
  - Each one: answer in two sentences, price table, what changes the price, linked sources, author, date.
  - Needs R1 and R2. The next topics are listed in [strategy.md](../strategy.md).
- [ ] **S3. One page for your first trade.** With its own examples, questions and price. Needs R3. Avoid copies with only the trade or city name changed.
- [ ] **S4. More specific H1s.** "SEO" becomes "SEO local pour petites entreprises", "Automatisation" becomes "Automatisation pour TPE", "Supports imprimés" becomes "Cartes, menus et flyers". Same in English and Arabic.
- [ ] **S5. Speed.** Convert the 190 KB homepage mascot to WebP or AVIF and load it first, use a small logo file, and load only the visitor's language. Needs R6 to confirm what matters.
- [ ] **S6. Small technical fixes.** A real update date per page in the sitemap, homepage heading order, offer data on the pricing page, CreativeWork data on concept pages.

## AEO: be the direct answer

- [ ] **A1. More real questions on service pages.** Three to five more each, taken from R3: hosting cost, maintenance, redesign, what to prepare.
- [ ] **A2. Definitions.** Add one "X, c'est..." sentence to the SEO and automation pages.
- [ ] **A3. Clearer FAQ titles.** "Questions sur le prix d'un site web" instead of "Vos questions".
- [ ] **A4. Timed process.** Add days to the four steps of the method, for example "Jour 1 : échange". You confirm the real timing.
- [ ] **A5. One comparison.** "Site avec abonnement ou site à soi", as a table. Needs R1.
- [ ] **A6. Sources and dates.** Link France Num in the funding answer. Show "Prix vérifiés le..." on the pricing page only when prices were really checked.
- [ ] **A7. Contact page.** Say what happens after a message and answer two or three short questions.

## Research to do

Write the results under each item with the date and link, so they can be reused in the guides.

- [x] **R1. Prices in France.** Read on 2 January 2027 on the providers' own pages. Used by S2 and A5.
  - **Best source:** [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e), the government portal (updated 27 October 2026), quoting the [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/). Fixed-price showcase site: median €1,200, half between €690 and €1,800 (133 providers). Maintenance: median €49 a month (49 providers). These are advertised prices, and the survey is made by a web agency, Les Créavores.
  - France Num also gives: domain €5 to €50 excl. tax a year, basic hosting from about €5 excl. tax a month.
  - **Second-hand, do not quote as read:** La Fabrique du Net, median €3,500 for an agency site. Its page refused our request (403); several agencies quote the figure.

  | Provider | Entry offer | After delivery | Ownership, as stated |
  |---|---|---|---|
  | [SiteArtisan](https://www.siteartisan.fr/) | €190 once | €59 a year from year 2 | Not found |
  | [Loirys](https://loirys.fr/blog/prix-site-internet-artisan-2026) | €490, first year included | Not noted | Not found |
  | [Uplift](https://uplift-agency.fr/prix-site-internet-artisan/) | €690 once | Optional €30 a month | Not noted |
  | [LeSiteArtisan](https://lesiteartisan.fr/prix-site-internet-artisan) | €790 to €1,290 excl. tax, 6 pages | Optional €19 or €49 excl. tax a month | Not noted |
  | [RJ Design](https://rj-design.fr/guides/prix-site-internet/) | €899 | €49.99 a month | Not noted |
  | [7monsite](https://7monsite.fr/pricing) | €1,490 excl. tax | €49 excl. tax a month | Client, per its comparison table |
  | [Key Web](https://www.key-web.fr/site-internet-artisan/) | €0 | €69 incl. tax a month, no commitment, 7 days | Content and domain: client |
  | [WebTensor](https://webtensor.fr/tarifs) | €0 | €99 excl. tax a month, no commitment | WebTensor; buyout €399 |
  | [Simplébo](https://www.simplebo.fr/tarifs) | €400 (site only) | €60 a month (excl. tax, deduced from the €480 + €72 variant) | Domain and content: client |
  | [Linkeo](https://www.linkeo.com/) | Not stated for the entry offer | From €60 a month, 5 pages | Not found |

- [x] **R2. Prices in Tunisia.** Read on 2 January 2027. All sources sell websites: no independent or official source was found. Used by S2.

  | Provider | Own offer, showcase site | Not included or extra | Page date |
  |---|---|---|---|
  | [MCS](https://multicomputerservices.com/agence-web-tunisie/site-web-vitrine) | 800 to 1,500 DT, 5 pages | Domain 30 to 60 DT a year, hosting, maintenance 100 to 130 DT a month | Not stated |
  | [ReadyGo](https://readygo.tn/prix/) | From 900 DT excl. tax | Hosting and maintenance 500 DT excl. tax a year, domain | Not stated |
  | [ITEmpire](https://www.itempire-group.com/service/creation-de-site-web-vitrine-en-tunisie/) | From 1,000 DT | Depends on the quote | April 2026 |
  | [web6](https://web6.tn/blog/prix-creation-site-web-tunisie/) | 1,200 DT up to 5 pages, hosting 1 year, 2 to 3 weeks | Domain, maintenance 69 DT a month; French, Arabic and English only in the 5,000 DT pack | November 2026 |
  | [Digital Solutions](https://agence-ds.com/blog/site-internet-tunisie-creation-2025/) | 1,200 to 2,500 DT excl. tax, 5 pages | Not noted | December 2026 |

  - **Market estimates written by agencies:** [Novatis](https://www.novatis.tn/quel-budget-prevoir-pour-concevoir-son-site-internet-en-tunisie/) 800 to 3,000 DT for 1 to 5 pages; [Webi](https://www.webi.tn/blog/prix-site-web-tunisie) from 2,500 DT; [Kolonell](https://kolonell.com/fr/blog/prix-site-vitrine-entreprise-tunis-tnd-2026) 3,000 to 7,000 DT.
  - .tn domain: 12.990 DT excl. tax the first year, then 12 DT, at OVHcloud Tunisia, as reported by web6 on 27 November 2026.
  - Not readable: SKGenius (406) and Agence Web Sfax (no price in the page text).
- [ ] **R3. Real customer questions.** Choose the trade first. Then collect 30 questions from Google suggestions, "Autres questions posées", Facebook groups, and 5 short calls with business owners. Do it in French and Tunisian Arabic. Used by S3 and A1.
- [ ] **R4. AI visibility baseline.** Ask ChatGPT, Gemini and Perplexity the questions below. Repeat on the first Monday of each month. The sites they cite are the ones to get listed on (G7).
  - agence web pas chère pour artisan
  - agence digitale Tunisie prix
  - combien coûte un site web en Tunisie
  - كم سعر موقع ويب في تونس
  - Qu'est-ce que l'agence Aapit ?
- [ ] **R5. Legal obligations.** Which rules apply to a business selling in both France and Tunisia, including tax and privacy. Start with [Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), then have a professional confirm. Used by G2.
- [ ] **R6. Speed baseline.** Run https://pagespeed.web.dev on the homepage, /services/websites and /pricing, on mobile. The audit could not measure this. Used by S5.
- [ ] **R7. Indexing baseline.** In Search Console, note indexed pages out of 54, impressions and clicks. Needs S1.
- [ ] **R8. Google Business Profile.** Check whether you qualify: it requires in-person contact with customers.

### AI visibility log (R4)

| Date | Question | Tool | Aapit named? | Who is named | Sites cited |
|---|---|---|---|---|---|
| | | | | | |

### Site numbers (R6 and R7)

| Date | Mobile speed score | Pages indexed / 54 | Impressions, 28 days | Clicks, 28 days |
|---|---|---|---|---|
| | | | | |

## Do not spend time on

`llms.txt`, copy-paste city pages, translated page addresses, speakable markup, and more FAQ markup. Google stopped showing FAQ rich results in May 2026; the FAQ text itself is still useful.

## Rules for code changes

- Prices only in `src/data/prices.ts`.
- Every text in all three files of `src/locales/`.
- A new page needs a route in `src/App.tsx` and an entry in `STATIC_ROUTES` in `src/data/site.ts`.
- Finish with `npm run lint`, `npm run build` and `npm run seo:check`.
