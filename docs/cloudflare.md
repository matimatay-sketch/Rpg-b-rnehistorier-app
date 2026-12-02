# Lanterneskoven på Cloudflare

Appen udgives på **https://lanterneskoven.download** fra GitHub-repoet med Cloudflare. Hver merge til `main` udgiver en ny version, og hver pull request får sin egen forhåndsvisning.

## Opsætning (én gang, i Cloudflare-dashboardet)

Cloudflare bruger "Workers med statiske filer". Konfigurationen står i `wrangler.jsonc`.

1. **Workers & Pages → Create → Import a repository**, og vælg `matimatay-sketch/Rpg-b-rnehistorier-app` (production branch `main`).
2. Udfyld:
   - **Project name:** `lanterneskoven` (skal være det samme som `name` i `wrangler.jsonc`)
   - **Build command:** `sh tools/byg-web.sh`
   - **Deploy command:** `npx wrangler deploy`
   - **Preview command:** `npx wrangler preview` (som Cloudflare foreslår)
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
