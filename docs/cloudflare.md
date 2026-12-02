# Lanterneskoven på Cloudflare

Appen udgives på **https://lanterneskoven.download** fra GitHub-repoet med Cloudflare. Hver merge til `main` udgiver en ny version, og hver pull request får sin egen forhåndsvisning.

## Opsætning (én gang, i Cloudflare-dashboardet)

Cloudflare bruger "Workers med statiske filer". Konfigurationen står i `wrangler.jsonc`.

1. **Workers & Pages → Create → Import a repository**, og vælg `matimatay-sketch/Rpg-b-rnehistorier-app` (production branch `main`).
2. Udfyld:
   - **Project name:** `lanterneskoven` (skal være det samme som `name` i `wrangler.jsonc`)
   - **Build command:** `sh tools/byg-web.sh`
   - **Deploy command:** `npx wrangler deploy`
   - **Preview command:** `npx wrangler versions upload` (ikke `npx wrangler preview`, som bruger grenens navn i adressen og fejler, når navnet har en skråstreg som `claude/...`)
   - **Enable Preview builds:** til. **Protect with Cloudflare Access:** fra.
   - **Path:** `/`
   - **API token:** "Create new token", navn fx `lanterneskoven-builds`
   - **Variable name / value:** tomme (der er ingen variabler endnu)
3. **Deploy.** Appen kommer på en adresse som `lanterneskoven.<konto>.workers.dev`. Tjek forsiden og `privatliv.html`.
4. **Settings → Domains & Routes → Add → Custom domain:** `lanterneskoven.download` (og gerne `www.lanterneskoven.download`).
5. Når adressen virker med https, er appen klar til Google Play (se `docs/google-play/README.md`).

## Hvad bliver udgivet

`tools/byg-web.sh` kopierer kun appens egne filer til `dist/` (ikke tests, docs og værktøjer). `_headers` sørger for, at `sw.js` altid hentes frisk. Testen `tests/web.test.mjs` tjekker, at alt, appen skal bruge offline, og alle historier i kataloget kommer med.

## Senere

- **`.well-known/assetlinks.json`** (Google Plays bekræftelsesfil) lægges i repoets rod og kommer automatisk med.
- **Serveren til Plus-køb** bliver en Cloudflare Worker på `lanterneskoven.download/api/...` (se `docs/plus.md`).

## Omdirigering og service workeren

`www.lanterneskoven.download` sendes videre til `lanterneskoven.download` med en Redirect Rule (skabelonen "Redirect from WWW to Root"). Service workeren henter siden med `redirect: 'manual'`, så browseren selv følger en omdirigering i stedet for at vise den gemte app på den gamle adresse (testen "en omdirigering af selve siden følges" i `tests/e2e/offline.test.cjs`).

**Flytter appen en dag til et nyt domæne** (fx `lanterneskoven.dk`): lad `/sw.js` på det gamle domæne være tilgængelig uden omdirigering i en overgang. En browser kan ikke opdatere en service worker, hvis `sw.js` omdirigeres, så familier med en gammel service worker ville ellers sidde fast. Undtag stien i omdirigeringen, fx med udtrykket `(http.host eq "gammelt.domæne" and http.request.uri.path ne "/sw.js")`.
