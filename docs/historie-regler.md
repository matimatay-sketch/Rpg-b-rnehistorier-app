# Regler for historierne i Lanterneskoven

Denne fil er husets regler for alle nye historier, også dem, der laves automatisk hver måned.
Opskriften på selve arbejdet står i `.claude/skills/ny-historie/SKILL.md`. Læs begge, før du skriver.

## Hvem historien er til

- Børn på 6-9 år, der spiller sammen med en voksen, der læser højt.
- Skærmen er bogen, ikke legetøjet. Teksten og samtalen er det vigtigste. Billederne støtter oplæsningen og må ikke tage opmærksomheden.

## Det må aldrig ske

- En historie kommer ud til familierne uden ejerens godkendelse. Godkendelsen er, at ejeren merger pull requesten.
- En historie er uhyggelig, voldelig eller skammer et barn.
- Et mislykket terningkast stopper historien. Et mislykket kast er aldrig en blindgyde.
- En ny historie ødelægger de gamle historier eller familiernes gemte helte.
- Appen holder op med at virke uden internet.

## Tone

- Venlig og varm. Lidt spænding er fint, men aldrig uhyggeligt. Ingen monstre, ingen der bliver slået, ingen der er i rigtig fare, ingen der bliver væk fra deres voksne.
- Sjov på en blid måde: pudsige lyde, små uheld, figurer der griner af sig selv. Man griner aldrig af et barn eller af en, der er ked af det.
- Når noget går galt, er det et uheld, ingen skyld. Figurerne trøster og prøver igen.
- Korte sætninger, der er lette at læse højt. Ét eller to afsnit pr. scene, og 1-4 sætninger pr. afsnit.
- Replikker står i &laquo;&raquo;: skriv `&laquo;Hu-hu!&raquo; siger Uffe.` Brug `&hellip;` til tre prikker.
- Skriv "I" og "jer" til børnene. Det er dem, der er heltene.
- Ingen farlige ting, børn kan finde på at efterligne (fx at gå ud på tynd is eller røre ild).
- **Figurerne kender ikke spillets regler.** Ingen i historien taler om terninger, træk, point eller levels. Uffes fjer "giver held, når noget bliver svært"; appen viser selv "Brug Uffes fjer (+1)" ved kastet.

## Indhold

- **Et selvstændigt eventyr i Lanterneskoven.** Historien skal kunne spilles uden at have spillet de andre. Den må gerne nævne venner, familien har fået i tidligere dele (læs `k.state.flags`), men den må ikke forudsætte dem.
- **Brug skovens figurer:** Uffe uglen, nissen Nusse, muldvarpen Moll, tudsen Tut, Månen og Vinden, og dyrene ræv, bjørn, pindsvin, lysorm, krage og mus. Nye figurer er i orden, hvis historien har brug for dem.
- **Passer til årstiden.** En historie til december handler om sne og jul, en til april om forår og så videre.
- **Brug de eksisterende træk, magier og følgesvende** fra `js/data.js`. Opfind ingen nye.
  - Træk: Mod, List, Venlighed, Fantasi, Humor, Nysgerrighed.
  - Magier: Gnistmagi (`gnist`), Dyresprog (`dyr`), Skjulte syn (`syn`), Latterstøv (`latter`), Skiftemagi (`skift`, låses op på level 7) og Lysskjold (`skjold`, virker af sig selv ved terningkast).
- **En god slutning, hvor børnene er lykkedes med noget.** Alle slutninger er glade. Også den slutning, man når med færrest gnister, skal føles som en sejr.
- **Længde: 15-30 scener**, cirka som en af de fire dele (Del 1 har 22 scener). Et gennemspil tager 10-20 minutter.

## Hver scene

- `title`: kort titel, 1-4 ord.
- `text`: en liste med afsnit eller en funktion, der giver en liste.
- `ask`: et **Spørg børnene**-spørgsmål. Hver scene har ét. Det er et åbent spørgsmål om følelser, valg eller fantasi, som ikke har et rigtigt svar ("Hvad ville I gøre, hvis …?", "Hvordan tror I, … har det?"). Ikke et quizspørgsmål.
- Enten `choices`, `next`, `dyn` eller `end: true`.
- **Valgene skal give mening ud fra det, der står i scenen.** Spørger et valg om noget (fx "Spørg Pjuske om hans liste"), skal teksten have nævnt det først.
- **Ok- og Fejl-scenen skal passe til alle de valg, der fører dertil**, også magi og mester. Beskriv udfaldet, ikke én bestemt fremgangsmåde ("Til sidst har I halstørklædet"), eller giv valgene hver sin `key` og lad teksten begynde forskelligt efter `k.state.wrong[key]`.
- Et billede i `billeder` med samme id (se nedenfor).

## Mønstre, de fire dele bruger

Se `stories/lantern/historie.js` for et helt eksempel.

- **Hub med stier.** En scene (fx `hub`) med `dyn`, der viser de stier, man ikke har gået endnu. Hver sti-scene har `path: '<navn>'`, så den kommer i `k.state.visited`. Når mindst én sti er gået, kan man gå videre til finalen. En sti kan låses med `lock: function () { return k.lockTxt('Nysgerrighed', 2); }`.
- **Terningkast med `win` og `lose`.** Et valg med `roll: { stat: 'Mod', target: 6, win: '<idOk>', lose: '<idFejl>' }`. Brug `target` 6 som standard og 7 for noget svært. Giv to eller tre valg med forskellige træk, så alle helte kan bidrage.
- **Fejl-scener fører videre.** En scene, der ender på `Fejl` eller `Hint`, viser, at det gik skævt, men på en sød eller sjov måde, og fører altid videre med `next` (fx tilbage til hubben). Følgesvenden trøster automatisk i scener, hvis id ender på `Fejl` eller `Hint`.
- **Gnister.** En scene med `gain: true` og `gnist: { c, def, col, ph }` giver en gnist, som børnene kan navngive. Finalen kan tælle `k.state.gnists` og nævne dem med `k.joinNames(k.gnistNames())`.
- **Gåde.** Forkerte svar med `key` og `wrong: '<venlig besked>'` bliver på scenen. Et terningkast kan give et hint (`...Hint` med `next` tilbage til gåden).
- **Spørg børnene.** Se ovenfor. Spørgsmålet må være en funktion, hvis det afhænger af tilstanden.
- **Følgesvendenes replikker** kommer af sig selv: ved start, ved hver anden udfordring, i Fejl- og Hint-scener og til sidst. Skriv dem ikke selv i teksten.
- **Magi** (`magi`): nøglet efter scene-id og magiens id, fx `magi.bro.dyr = { l: 'Spørg en bæver ...', to: 'broOk' }`. Giv magi-valg i de scener, hvor der slås med terningen, og i finalen. Hver af de scener har også et valg til Skiftemagi (`skift`), hvor helten et øjeblik bliver til et dyr, der passer til opgaven, fx `magi.bro.skift = { l: 'Bliv til en frø, og hop fra sten til sten over bækken', to: 'broOk' }`. Tjekket melder en fejl, hvis det mangler. Magi springer terningen over og fører til den gode udgang. `show` og `eff` er valgfrie.
- **Mester** (`mester`): nøglet efter scene-id, en liste med `{ stat, l, to, n }`. Vises kun for en helt med 5 i trækket. `n(navn)` giver en sætning om, hvad helten gør. Finalen har et mester-valg for alle seks træk, der fører til en mester-slutning.
- **Uffes fjer.** En scene med `gainFeather: true` giver Uffes fjer, som giver +1 til ét terningkast.
- **Flag.** En scene med `flag: '<navn>'` husker noget i dette eventyr, fx at man blev våd, så finalen kan nævne det.

## Bevægelser

En **bevægelse** er et terningvalg, hvor børnene rejser sig og selv gør det, heltene gør i historien. Familien afgør, hvordan det gik, med knapperne **"Vi klarede det!"** og **"Vi vaklede"**. De fører til de samme to scener som et kast, der lykkes eller mislykkes. Familien kan slå bevægelse fra med knappen **Bevægelse**; så er valget et almindeligt terningkast med samme træk og sværhed.

- Skriv det som et terningvalg, men med `bevaeg` i stedet for `roll`: `{ label: 'Gå over stammen, ét skridt ad gangen', bevaeg: { goer: '<instruktion>', stat: 'Mod', target: 6, win: '<idOk>', lose: '<idFejl>' } }`. `key` virker som ved et kast. `stat` og `target` bruges, når bevægelse er slået fra.
- `label` skal give mening både som bevægelse og som kast. `goer` er 1-2 korte sætninger, der læses højt og siger, hvad man gør. Hvem der gør det, viser appen selv.
- **1-2 bevægelser i hver historie, aldrig flere**, og højst én i hver scene. En månedshistorie har mindst én.
- Det bedste eksempel er liniegangen i `bro` (`stories/lantern/historie.js`): gå ét skridt ad gangen hen ad et snørebånd. Foretræk bevægelser, hvor det at vakle har en tydelig mening (balance, liste lydløst, stå på ét ben). Spejlleg kun, hvis "Vi vaklede"-scenen stadig giver mening.
- Vælg et valg, hvor kroppen er med i historien (en stamme, en sump, blæst, en bakke), og hvor Fejl-scenen er venlig og sjov. "Vi vaklede" skal føles lige så fint som "Vi klarede det!".
- **Sikkerhed:** bevægelsen laves på stuegulvet med almindelige ting. Ingen klatring, intet spring ned fra noget, intet om kap, ingen snurren rundt, til man bliver svimmel, og intet på trapper, møbler eller nær vinduer. Den må ikke kræve noget, familien typisk ikke har ved hånden. Ingen bliver holdt ude eller gjort til grin.

Gode bevægelser at vælge fra eller lave variationer af:

- gå på line, fx et snørebånd, en tæppekant eller en streg af puder
- stå på ét ben, mens man tæller til ti
- liste helt lydløst fra den ene ende af stuen til den anden
- hoppe som en frø tre gange
- balancere en bog eller en bamse på hovedet
- lave sig så lille som en mus eller så stor som en bjørn
- spejle hinanden, hvor den ene gør, og den anden gør det samme
- blæse en fjer eller et stykke papir hen over bordet

## Serier og kapitler

Månedens historier er en **serie** med ét kapitel til hver fredag i den kommende måned: 4 eller 5 kapitler. Et nyt kapitel bliver synligt for familierne hver fredag.

- **Hvert kapitel er en fuld historie:** 15-30 scener, 1-2 bevægelser, et billede og et **Spørg børnene**-spørgsmål i hver scene, og ingen venne-flag. Alle regler ovenfor gælder for hvert kapitel for sig.
- **Samme figurer og samme mål i hele serien.** Kapitlerne handler om de samme figurer og et fælles mål, så de hænger sammen, men hvert kapitel har sin egen lille opgave.
- **Hvert kapitel kan spilles alene.** Et kapitel må starte med et kort tilbageblik (1-2 sætninger), men må ikke forudsætte, at man har spillet de andre, og må ikke afhænge af, hvad børnene valgte i et andet kapitel. Et kapitel sætter ikke et flag, som et andet kapitel kræver.
- **Hvert kapitel har sin egen gode slutning,** hvor børnene er lykkedes med noget. Ingen cliffhangers, der efterlader børnene i knibe. Slutningen må gerne pege roligt fremad.
- **Kataloget og historiefilen:** hvert kapitel har `serie: { id, titel }`, `kapitel` (1, 2, 3 …) og `kapitler` (hvor mange der er i alt), ens i filen og i `stories/katalog.js`. Id er `<ÅÅÅÅ-MM>-<serie-navn>-<n>`, mappen `stories/<id>/`.
- **Datoer:** `udgives` er en fredag. Kapitlerne ligger på fredage i træk i samme måned, ét pr. fredag (`LK.fredageIMaaned`), og det sidste ligger på månedens sidste fredag (`LK.sidsteFredag`).
- **Godkendelsen:** hele serien godkendes samlet, ved at ejeren merger én pull request med titlen `Månedens historier: <serietitel> (<måned år>)`. Kapitel 1 bliver først synligt på den første fredag, så pull requesten skal godkendes senest den 1. i måneden.

## Regler for månedshistorier

- `type: 'maaned'` i kataloget og `udgives: 'ÅÅÅÅ-MM-DD'`, en fredag i den måned, historien er til (se "Serier og kapitler").
- Der laves én serie pr. måned. Har `stories/katalog.js` på `main` allerede en historie med `udgives` i den kommende måned (måneden efter dagens dato), laves der ingen ny.
- Historiens id er mappens navn, fx `2026-12-julestjernen-1`, så det aldrig støder sammen med en anden historie.
- **Scene-id'er skal være unikke på tværs af alle historier.** Giv alle scener et kort præfiks for historien, og et nyt præfiks for hvert kapitel, fx `js1Start`, `js1Hub`, `js1BakkeOk`.
- En gennemført månedshistorie tæller som et eventyr, så heltene stiger i level.
- Den må læse vennerne (`k.state.flags.nusseVen`, `k.crew()`), men må **aldrig sætte** et af venne-flagene `nusseVen`, `nusseHonning`, `mollLoefte`, `tutVen`, `maaneVen` eller `vindVen`. Brug egne flag-navne til det, der kun gælder i eventyret.
- Skriv historiens egne linjer om vennerne ud fra `k.state.flags`. Brug ikke `k.friendLines()`: de linjer er skrevet til sagaen, hvor vennerne dukker op for første gang efter Del 1, og de bliver forkerte, hvis en ven allerede er med i historien. Tjek altid, hvem der allerede er til stede, før en ven "kommer".
- Slutskærmen viser selv, hvornår næste kapitel kommer, og et link tilbage til listen. Skriv ikke selv om "næste del" i teksten ud over en kort, rolig sætning.
- 1-2 bevægelser, aldrig flere (se "Bevægelser").

## Billeder

- Hver scene, man kan nå, har et billede i `billeder` med samme id: `{ sted, himmel, alt, ting, figurer, maane }`. Se toppen af `art/dele.js` for alle dele og valg.
- Stil A, billedbog: flade, enkle former, varme farver, tydelige ansigter. Rammen er 400 x 250.
- `himmel` sætter stemningen: `nat` når det er svært eller mørkt, `skumring` når det lysner, `aften` når det er lykkedes, `dag` i dagslys.
- `humoer` (`glad`, `bekymret`, `overrasket`, `rolig`) skal passe til teksten.
- `alt` er en kort sætning, der beskriver billedet.
- Brug de dele, der findes. Tilføj kun en ny del i `art/dele.js`, hvis historien virkelig har brug for den. En ny del tegnes i samme stil og får en test i `tests/art.test.mjs` (listen over dele og at den kan tegnes).
- Hold billederne rolige: højst 3-5 figurer, og figurerne må ikke dække hinanden.

## Tjek

- `node tools/tjek-historier.mjs` skal give `Ingen fejl`. Det tjekker, at alle valg fører til en scene, der findes, at hver scene har titel, tekst, spørgsmål og billede, at alle veje kan nå en slutning, at der ikke er blindgyder, at ingen scene-id findes i to historier, at en månedshistorie ikke sætter et venne-flag, og at bevægelserne er i orden: hver har en instruktion, et træk og en sværhed og to mål, der findes, der er højst 2 i historien og højst 1 i hver scene, og en månedshistorie har mindst 1. Seriereglerne tjekkes også: kapitlerne ligger på fredage i træk i samme måned, det sidste på månedens sidste fredag, de er nummereret 1 til N, og `serie`, `kapitel` og `kapitler` er ens i filen og kataloget.
- `node --test 'tests/*.test.mjs'` og `node --test 'tests/e2e/*.test.cjs'` skal være grønne. E2e-testen `tests/e2e/maanedens.test.cjs` spiller alle månedshistorier (alle kapitler) i kataloget igennem i forhåndsvisningen med bevægelse slået til, én gang med "Vi klarede det!" og én gang med "Vi vaklede".
