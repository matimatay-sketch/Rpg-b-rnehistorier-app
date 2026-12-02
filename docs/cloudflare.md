# Lanterneskoven på Cloudflare Pages

Appen udgives på **https://lanterneskoven.download** fra GitHub-repoet med Cloudflare Pages. Hver merge til `main` udgiver en ny version, og hver pull request får sin egen forhåndsvisning.

## Opsætning (én gang, i Cloudflare-dashboardet)

1. **Workers & Pages → Create → Pages → Connect to Git.** Giv Cloudflare adgang til repoet `matimatay-sketch/Rpg-b-rnehistorier-app`, og vælg det.
2. **Build settings:**
   - Production branch: `main`
   - Framework preset: **None**
   - Build command: `sh tools/byg-web.sh`
   - Build output directory: `dist`
3. **Save and Deploy.** Appen kommer på en adresse som `lanterneskoven.pages.dev`. Åbn den, og tjek, at forsiden og `privatliv.html` virker.
4. **Custom domains → Set up a custom domain:** skriv `lanterneskoven.download`. Er domænet købt i Cloudflare, sætter den selv DNS op. Ellers viser den, hvilken post der skal oprettes hos domæneudbyderen. Tilføj gerne også `www.lanterneskoven.download`.
5. Når adressen virker med https, er appen klar til Google Play (se `docs/google-play/README.md`).

## Hvad bliver udgivet

`tools/byg-web.sh` kopierer kun appens egne filer til `dist/` (ikke tests, docs og værktøjer). `_headers` sørger for, at `sw.js` altid hentes frisk. Testen `tests/web.test.mjs` tjekker, at alt, appen skal bruge offline, og alle historier i kataloget kommer med.

## Senere

- **`.well-known/assetlinks.json`** (Google Plays bekræftelsesfil) lægges i repoets rod og kommer automatisk med.
- **Serveren til Plus-køb** bliver en Cloudflare Worker på `lanterneskoven.download/api/...` (se `docs/plus.md`).
