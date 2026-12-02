# Lanterneskoven på Google Play

Alt, hvad der skal bruges til butikken, og trinene i rækkefølge. Appen på Google Play er den samme web-app som i browseren, pakket som en "Trusted Web Activity". Den viser appen i fuld skærm uden adresselinje.

## Det mangler stadig (ejeren)

- [x] **Domæne:** `lanterneskoven.download` (købt). Det skal pege på Cloudflare Pages (se `docs/cloudflare.md`). Overvej også `lanterneskoven.dk` som hovedadresse senere: `.download` blokeres af nogle forældre- og skolefiltre.
- [x] **Kontakt-e-mail:** `kontakt@lanterneskoven.download` (Cloudflare Email Routing videresender til ejeren; kan kun modtage). Står i `privatliv.html` og skal også stå i Play Console.
- [ ] **Google Play-udviklerkonto** (25 USD én gang) på https://play.google.com/console.
- [ ] **12 testere** (fx familie og venner med Android) til den lukkede test.

## Trin

1. **Webadresse:** Sæt Cloudflare Pages op med domænet (se `docs/cloudflare.md`), og tjek, at `https://lanterneskoven.download/` viser appen, og at `https://lanterneskoven.download/privatliv.html` virker.
2. **Pak appen:** Skriv `https://lanterneskoven.download/` på https://www.pwabuilder.com, og vælg **Android → Generate package**. Vælg pakkenavn `dk.lanterneskoven.app` (det kan ikke ændres bagefter). Gem pakken og nøglefilen (signing key) et sikkert sted. Uden nøglen kan appen aldrig opdateres.
3. **Bekræftelsesfil:** PWABuilder giver en `assetlinks.json`. Den skal ligge på `https://lanterneskoven.download/.well-known/assetlinks.json`. Brug fingeraftrykket fra **Play Console → Opsætning → App-signering**, når Google signerer appen. (Claude kan lægge filen ind i repoet.)
4. **Opret appen i Play Console** med teksterne og billederne nedenfor, og upload `.aab`-filen til **Lukket test**.
5. **Lukket test:** Mindst 12 testere skal have appen installeret i 14 dage i træk. Derefter kan du søge om at udgive den.
6. **Udgiv** til produktion.

## Butikstekster

**Appens navn** (højst 30 tegn): `Lanterneskoven`

**Kort beskrivelse** (højst 80 tegn):
> Højtlæsning med valg og terninger for børn på 6-9 år og deres voksne

**Fuld beskrivelse:**
> Lanterneskoven er en historiebog, I spiller sammen. En voksen læser højt, børnene vælger, hvad heltene skal gøre, og når noget er svært, slår I med terningen. Et mislykket kast er aldrig en blindgyde: historien går bare videre på en sjov måde.
>
> Det er ikke mere skærmtid, men en hyggestund med en historie at dele.
>
> ✨ Lav jeres egne helte med navn, ansigt, hår, hat og tøj, op til fire i samme eventyr.
> 🎲 Seks træk: Mod, List, Venlighed, Fantasi, Humor og Nysgerrighed. Terningkast med synlig chance.
> 💬 Spørg børnene: et åbent spørgsmål at snakke om under hver scene.
> 🤸 Bevægelser: et par gange i hver historie rejser børnene sig og gør det, heltene gør, fx går på line over en stamme.
> 🏮 En stor fortælling i fire dele med uglen Uffe, nissen Nusse, muldvarpen Moll og tudsen Tut.
> 🎄 Ny historie hver fredag: hver måned er en serie med ét kapitel pr. fredag.
> 🔊 Oplæsning og stor skrift.
> 📴 Virker uden internet.
>
> Ingen reklamer. Ingen køb i appen. Ingen konto. Appen indsamler ingen oplysninger: heltene gemmes kun på jeres egen enhed.

**Kategori:** Uddannelse (alternativt Bøger og opslagsværker). **Tags:** Børn, Historier, Familie.

## Billeder (i `billeder/`)

| Fil | Bruges til | Størrelse |
|---|---|---|
| `feature-graphic-1024x500.png` | Feature-grafik (påkrævet) | 1024 × 500 |
| `telefon-1` til `telefon-6` | Telefon-skærmbilleder (2-8 påkrævet) | 1082 × 1922 |
| `tablet-1` til `tablet-6` | 7"- og 10"-tablet | 1600 × 2560 |
| `../../icons/icon-512.png` | App-ikon | 512 × 512 |

Billederne laves igen med Playwright ud fra den rigtige app, hvis appen ændrer sig.

## Svar til Play Console

**Målgruppe og indhold:** aldersgrupperne **6-8** og **9-12**. Appen er rettet mod børn, så Googles **Families**-regler gælder. Appen opfylder dem: ingen reklamer, ingen SDK'er fra andre, ingen dataindsamling og ingen links ud af appen (privatlivspolitikken ligger på samme domæne).

**Reklamer:** Nej.

**Datasikkerhed (Data safety):**
- Indsamler appen data? **Nej.**
- Deler appen data? **Nej.**
- Begrundelse: Heltene, indstillingerne og fremskridtet gemmes kun lokalt på enheden (localStorage) og sendes aldrig nogen steder. Oplæsning bruger enhedens indbyggede stemme.

**Privatlivspolitik:** `https://lanterneskoven.download/privatliv.html`

**Indholdsklassificering (IARC):** Kategori: spil/underholdning. Ingen vold, ingen frygt (kun mild spænding), intet sprog, ingen køb og ingen brugerkommunikation. Det giver normalt **PEGI 3**.

**Appadgang:** Hele appen kan bruges uden login.
