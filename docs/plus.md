# Lanterneskoven Plus

Abonnementet, der låser resten af Lanterneskoven op. Reglerne står i `js/plus.js`, og siden og låsen står i `index.html` (`renderPlus`, `plusLaast`).

## Hvad er gratis, og hvad er Plus

| Gratis for alle | Kræver Plus |
|---|---|
| Den store fortælling, Del 1 | Del 2, 3 og 4 |
| Kapitel 1 af hver måneds serie | Kapitel 2 og frem |
| Heltebyggeren, indstillinger, alt andet | |

Forhåndsvisningen (`?preview=<id>`) er aldrig låst, så ejeren altid kan læse nye kapitler igennem.

## Priser

Indtil videre (i `PLANER` i `js/plus.js`): **199 kr. om året** med 7 dages gratis prøve, eller **29 kr. om måneden**. Priserne i Google Play Console skal svare til dem. Produkt-id'erne er `plus_aar` og `plus_maaned`.

## Låsen er slået fra

`LAAS_SLAAET_TIL` i `js/plus.js` er `false`, så ingen familie bliver låst ude, før de kan betale. En enhedstest holder øje med det.

**Prøv den selv:** åbn appen med `?plus=demo` i adressen. Så er låsen slået til i den browser, og et "køb" låser op uden at trække penge. `?plus=fra` slår demo fra og glemmer Plus igen.

## Før låsen slås til for alle

1. Appen er på Google Play (se `docs/google-play/README.md`).
2. Abonnementerne `plus_aar` og `plus_maaned` er oprettet i Play Console.
3. `LK.plus.koeb` og `LK.plus.gendan` bruger Google Play Billing via Digital Goods API og Payment Request API i stedet for demo.
4. En lille server tjekker købet hos Google, før Plus gives (købsbeviset kan ellers forfalskes).
5. Privatlivspolitikken nævner købet (Google håndterer betalingen; vi gemmer kun, at familien har Plus).
6. **Fjern demo-købet**, eller begræns det til forhåndsvisningen: med `?plus=demo` kan alle ellers "købe" Plus gratis. `LK.plus.koeb` må kun give Plus efter et køb, serveren har godkendt.
7. Sæt `LAAS_SLAAET_TIL = true`, og ret enhedstesten.

## Plus til familie og venner

- **Google Play:** kampagnekoder (Play Console → Kampagner) giver en gratis periode på abonnementet, og **Familiebibliotek** slået til på abonnementet lader den betalende dele Plus med sin Google-familiegruppe.
- **Web-versionen:** egne gavekoder, som serveren tjekker (kode, evt. slutdato, kan slettes igen). Brug dem ikke til at låse op i Google Play-appen uden at tjekke Googles betalingsregler først.

Forældrespærren (et gangestykke med tal fra 6 til 9) står foran alle priser og køb, som Googles Families-regler og Apples Kids-regler kræver.
