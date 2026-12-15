// Månedens historier, januar 2027: Solens hanefjed, kapitel 1 af 5: Nytårsønskerne. Historiefil: registrerer sig med LK.addStory og får kit-hjælperne som k.
// Et kapitel står for sig selv. Det må læse vennerne fra sagaen, men sætter aldrig venne-flag.
//
// Plan for serien: "Nytår et hanefjed": efter nytår bliver dagene en lille smule længere hver dag, et hanefjed ad gangen.
// Skoven vil fejre, at lyset kommer tilbage, med en Lysfest ved Lanternetræet den sidste fredag i januar.
// Uffe og nissen Nusse er med i alle kapitler, og hvert kapitel gør en ting klar til festen.
//  1. Nytårsønskerne (1. jan.): dyrene gemte sig for nytårsnattens brag. Find dem, og saml deres ønsker til træet. Bevægelse: tre frøhop i rævens spor.
//  2. Fuglenes fodderbræt (8. jan.): småfuglene fryser og er sultne. Byg et fodderbræt. Bevægelse: så lille som en mus.
//  3. Snestormen (15. jan.): Vinden har fået for meget fart, og stien er væk. Bevægelse: spejl hinanden, langsomt som en blid vind.
//  4. Islygterne (22. jan.): lav islygter til festen sammen med Månen. Bevægelse: bær en bamse på en flad hånd.
//  5. Lysfesten (29. jan.): festen, hvor solen går ned et hanefjed senere end ved nytår. Bevægelse: stå på ét ben som en hejre.
// Hvert kapitel kan spilles alene og slutter godt.
LK.addStory(function (k) {
  var PATHS = [
    { id: 'mus', to: 'hf1Mus', label: 'Gå hen til musehullet, hvor det er helt stille' },
    { id: 'raev', to: 'hf1Raev', label: 'Følg de små rævespor ud i de dybe snedriver' },
    { id: 'moll', to: 'hf1Moll', label: 'Bank på hos muldvarpen Moll' }
  ];
  // Hvert dyr, I finder, giver et nytårsønske til Lanternetræet. Ønsket er en gnist med sit eget navn.
  var ONSKE = function (c, def, col, ph) { return { c: c, def: def, col: col, ph: ph }; };

  var MESTER_TXT = {
    Mod: function (n) { return n + ' klatrer ikke, men stiller sig helt forrest ved træet og råber: &laquo;Godt nytår, skov! Det er stille nu!&raquo; Én efter én kommer dyrene frem og hænger deres ønsker op.'; },
    List: function (n) { return n + ' binder ønskerne sammen i en lang kæde med Nusses snor, så Uffe kan flyve hele kæden op i træet på én gang.'; },
    Venlighed: function (n) { return n + ' går rundt til hvert dyr og spørger, hvordan det har det efter natten. Alle føler sig trygge, og ønskerne bliver hængt op med et smil.'; },
    Fantasi: function (n) { return n + ' puster på ønskerne, og de begynder at lyse svagt, som små lanterner. Træet glimter, som om det allerede er Lysfest.'; },
    Humor: function (n) { return n + ' laver et lille stille fyrværkeri med armene: &laquo;Fiiiiu ... puf!&raquo; Alle dyrene griner, og ingen er bange mere.'; },
    Nysgerrighed: function (n) { return n + ' kigger op og opdager, at grenene peger mod det sted, hvor solen står op. &laquo;Dér skal ønskerne hænge,&raquo; siger ' + n + ', og det gør de.'; }
  };

  // Venner fra sagaen, der kommer til Lanternetræet. Historiens egne linjer i stedet for k.friendLines(), som er skrevet
  // til sagaen. Nusse er med hele vejen her og nævnes derfor ikke, og Moll kun, hvis I ikke har besøgt hende i dag.
  function venneLinjer() {
    var f = k.state.flags, o = [];
    if (f.mollLoefte && k.state.visited.indexOf('moll') < 0) o.push('Moll stikker snuden op af sneen. &laquo;Er det overstået, alt det knald? Godt. Så kommer jeg.&raquo;');
    if (f.tutVen) o.push('Tut kommer langsomt hoppende med et tæppe om skuldrene. &laquo;Jeg sover egentlig om vinteren,&raquo; gaber han. &laquo;Men det her vil jeg ikke gå glip af.&raquo;');
    if (f.vindVen) o.push('Vinden puster så blidt, at sneen på grenene bare drysser som sukker.');
    if (f.maaneVen) o.push('Månen kigger frem over trætoppene og blinker til jer.');
    return o;
  }

  var scenes = {
    hf1Start: {
      title: 'Nytårsdag',
      text: function () {
        var t = ['Det er nytårsdag, og Lanterneskoven er helt stille. I nat knaldede og bragede det inde fra byen, og himlen var fuld af farver. Uffe sidder på jeres vindueskarm og gaber. Han har ikke sovet ret meget.',
          'Så banker det på ruden. Det er nissen Nusse med en kurv fuld af små, blanke stykker bark. &laquo;Godt nytår!&raquo; siger han. &laquo;Men alle dyrene har gemt sig for knaldet i nat, og nogle tør ikke komme frem. Vil I hjælpe mig med at finde dem?&raquo;'];
        if (k.state.flags.nusseVen) t.push('Nusse smiler, da han ser jer. &laquo;Det er jer! Så bliver det et godt nytår.&raquo;');
        return t;
      },
      ask: 'Hvad lavede I nytårsaften? Var I vågne, da det knaldede?',
      choices: [{ label: 'Tag varmt tøj på, og gå med Nusse', to: 'hf1Hub' }, { label: 'Spørg Nusse, hvad barkstykkerne er til', to: 'hf1Bark' }]
    },
    hf1Bark: {
      title: 'Et hanefjed',
      text: ['&laquo;Det er til ønsker,&raquo; siger Nusse. &laquo;Hvert dyr må skrive et nytårsønske på et stykke bark, og så hænger vi dem i Lanternetræet.&raquo;',
        'Uffe ruster fjerene. &laquo;Og ved I hvad? Fra i dag bliver dagene lidt længere. Hver dag kommer solen et hanefjed længere. Det er sådan et lille skridt, som en hane tager. Når januar er gået, kan man mærke det. Den sidste fredag i januar holder vi Lysfest!&raquo;',
        'Uffe plukker en lille fjer af sin vinge. &laquo;Tag den med. Den giver held, når noget bliver svært.&raquo;'],
      gainFeather: true,
      ask: 'Hvad ville I ønske jer for det nye år?',
      choices: [{ label: 'Lad os finde dyrene og deres ønsker!', to: 'hf1Hub' }]
    },
    hf1Hub: {
      title: 'Den stille skov',
      text: function () {
        var g = k.state.gnists, v = k.state.visited.length;
        if (v === 0) return ['Sneen ligger blød og hvid mellem træerne. Det er så stille, at man kan høre sneen drysse fra grenene. Ingen dyr er at se nogen steder.',
          '&laquo;De er her alle sammen,&raquo; hvisker Nusse. &laquo;De har bare gemt sig. Vi skal være søde og rolige, så de tør komme frem.&raquo;'];
        var a = 'I går videre gennem den hvide skov. Nusse kigger i sin kurv, og Uffe flyver foran.';
        var b = g === 0 ? '&laquo;Vi har ikke fået nogen ønsker endnu,&raquo; siger Nusse. &laquo;Skal vi lede mere, eller gå til Lanternetræet?&raquo;'
          : g === 1 ? '&laquo;Ét ønske,&raquo; siger Nusse og klapper på kurven. &laquo;Det er en god begyndelse. I bestemmer, om vi leder videre.&raquo;'
          : '&laquo;Se, hvor mange ønsker!&raquo; siger Nusse. &laquo;Træet bliver glad. Men I bestemmer, om vi leder videre.&raquo;';
        var left = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).length + (k.state.visited.indexOf('krage') < 0 ? 1 : 0);
        return [a, b + (left === 0 ? ' Der er ikke flere steder at lede.' : '')];
      },
      ask: 'Hvordan kan man få en, der er bange, til at føle sig tryg?',
      dyn: function () {
        var c = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).map(function (p) { return { label: p.label, to: p.to }; });
        if (k.state.visited.indexOf('krage') < 0) c.push({ label: 'Se, hvem der surmuler oppe i det høje træ', to: 'hf1Krage', lock: function () { return k.lockTxt('Venlighed', 2); } });
        if (k.state.visited.length > 0) c.push({ label: 'Gå til Lanternetræet med ønskerne', to: 'hf1Trae' });
        return c;
      }
    },
    hf1Mus: {
      title: 'Det stille musehul', path: 'mus',
      text: ['Under en sten ved bækken er der et lille musehul. Inde fra mørket lyder en bitte, bitte stemme: &laquo;Er det ovre? Knalder det stadig?&raquo;',
        'Det er musefamilien. De har gemt sig helt nede i bunden af hullet, og de tør ikke komme op. &laquo;Hvis de kommer frem, kan de skrive et ønske,&raquo; hvisker Nusse.'],
      ask: 'Hvad gør I, når I bliver forskrækkede?',
      choices: [
        { label: 'Hvisk ned i hullet, at det er stille nu', roll: { stat: 'Venlighed', target: 6, win: 'hf1MusOk', lose: 'hf1MusFejl' } },
        { label: 'Bank et lille, hemmeligt bankesignal på stenen', roll: { stat: 'List', target: 6, win: 'hf1MusOk', lose: 'hf1MusFejl' } },
        { label: 'Fortæl musene, hvor smukt og hvidt der er udenfor', roll: { stat: 'Fantasi', target: 6, win: 'hf1MusOk', lose: 'hf1MusFejl' } }
      ]
    },
    hf1MusOk: {
      title: 'Musenes ønske', gain: true, gnist: ONSKE('hvide', 'Musenes ønske', '#F7EBD0', 'Piv'),
      text: ['Først kommer et lille, rosa næsetip. Så et knurhår. Så hele den mindste mus. &laquo;Det er rigtig stille,&raquo; piber hun, og så vælter resten af familien op i sneen.',
        'Musene skriver deres ønske med en pind på barkstykket. &laquo;Vi ønsker os en stille nytårsnat næste år,&raquo; læser Nusse højt. &laquo;Og mange frø.&raquo;'],
      ask: 'Hvad tror I, musene laver, når de holder fest?',
      next: 'hf1Hub'
    },
    hf1MusFejl: {
      title: 'Atju!',
      text: ['Lige da den mindste mus stikker næsen op, falder et snefnug på den. &laquo;ATJU!&raquo; Hun nyser så højt, at hun selv bliver forskrækket og smutter ned i hullet igen.',
        'Inde fra hullet fniser hele familien. &laquo;Vi kommer til festen,&raquo; piber de. &laquo;Når vi er færdige med at grine.&raquo; Nusse smiler. &laquo;Så må ønsket vente til en anden dag.&raquo;'],
      ask: 'Hvornår er I sidst blevet forskrækkede over noget, der var sjovt bagefter?',
      next: 'hf1Hub'
    },
    hf1Raev: {
      title: 'Rævesporene', path: 'raev',
      text: ['Små rævespor går ud mellem de dybe snedriver. Sporene er langt fra hinanden, som om nogen har hoppet. &laquo;Det er den lille ræveunge,&raquo; siger Nusse. &laquo;Hun løb væk, da det knaldede. Nu kan hun ikke finde hjem.&raquo;',
        'Langt ude kan I høre en lille, træt stemme. Men mellem sporene er sneen så dyb, at man synker helt ned.'],
      ask: 'Hvad ville I gøre, hvis I ikke kunne finde hjem?',
      choices: [
        { label: 'Hop fra spor til spor, ligesom ræveungen', bevaeg: { goer: 'Hop tre store frøhop hen over gulvet, som om I hopper fra spor til spor i sneen. Land stille uden at falde.', stat: 'Mod', target: 6, win: 'hf1RaevOk', lose: 'hf1RaevFejl' } },
        { label: 'Træd præcis i sporene, ét ad gangen', roll: { stat: 'List', target: 6, win: 'hf1RaevOk', lose: 'hf1RaevFejl' } },
        { label: 'Hold hinanden i hånden, og gå gennem driverne sammen', roll: { stat: 'Venlighed', target: 6, win: 'hf1RaevOk', lose: 'hf1RaevFejl' } }
      ]
    },
    hf1RaevOk: {
      title: 'Ræveungens ønske', gain: true, gnist: ONSKE('orange', 'Ræveungens ønske', '#D9772E', 'Hale'),
      text: ['Til sidst når I hen til en lav gran. Inde under grenene sidder ræveungen og ryster. &laquo;Der er I!&raquo; siger hun, som om det var jer, der var blevet væk.',
        'I følger hende hjem til rævehulen, hvor hendes mor venter. Ræveungen skriver sit ønske med poten: &laquo;At jeg altid kan finde hjem.&raquo; Nusse lægger det forsigtigt i kurven.'],
      ask: 'Hvordan kan man huske vejen hjem?',
      next: 'hf1Hub'
    },
    hf1RaevFejl: {
      title: 'Plump i driven',
      text: ['PLUMP! Én af jer lander i en snedrive, så kun huen stikker op. Mens Nusse hiver og trækker, kommer rævemor løbende med ræveungen i munden. Hun havde allerede fundet hende.',
        '&laquo;Tak fordi I ledte,&raquo; siger rævemor og smiler. Men ræveungen er så træt, at hun falder i søvn, før hun når at skrive et ønske. &laquo;Det gør ikke noget,&raquo; hvisker Nusse. &laquo;Hun er hjemme. Det er det vigtigste.&raquo;'],
      ask: 'Er det i orden at vakle, når man prøver noget svært? Hvad gør man så?',
      next: 'hf1Hub'
    },
    hf1Moll: {
      title: 'Molls nytårsgåde', path: 'moll',
      text: ['Moll sidder i sin lune hule med en kop varm te og en ny kalender. &laquo;Godt nytår,&raquo; siger hun. &laquo;Jeg hørte ikke noget af knaldet. Jeg havde ørepropper af mos i.&raquo;',
        '&laquo;Et ønske? Jo, men først en gåde: Jeg kommer hver morgen og går hver aften. Efter nytår bliver jeg lidt længere hver dag, et hanefjed ad gangen. Hvad er jeg?&raquo;'],
      ask: 'Hvordan kan man mærke, at dagene bliver længere?',
      choices: [
        { label: 'Dagen', to: 'hf1MollOk', key: 'dag' },
        { label: 'En hane', to: 'hf1Moll', key: 'hane', wrong: 'Moll klukker: &laquo;En hane bliver da ikke længere hver dag! Prøv igen.&raquo;' },
        { label: 'Et halstørklæde', to: 'hf1Moll', key: 'halstoerklaede', wrong: 'Moll fniser: &laquo;Kun hvis mormor strikker på det hver dag! Prøv igen.&raquo;' },
        { label: 'Kig på Molls nye kalender', key: 'kig', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf1MollKig', lose: 'hf1MollHint' } }
      ]
    },
    hf1MollKig: {
      title: 'Kalenderen',
      text: ['Molls kalender har en lille sol ved hver dag. Og hver sol er en lille smule større end den før. &laquo;Det er dagen!&raquo; siger I. &laquo;Dagen bliver længere!&raquo;',
        'Moll klapper i sine små hænder. &laquo;I kiggede efter. Det kan jeg lide.&raquo; Hun skriver sit ønske på et barkstykke: &laquo;Lys nok til at læse en hel historie hver dag.&raquo;'],
      ask: 'Hvad ville I bruge lidt mere lys til hver dag?',
      next: 'hf1MollOnske'
    },
    hf1MollHint: {
      title: 'Et lille hint',
      text: ['Kalenderen ligger i skyggen, så I kan ikke se den ordentligt. Moll smiler. &laquo;Jeg giver jer et hint: Den slutter, når solen går ned, og om sommeren er den meget lang.&raquo;'],
      ask: 'Hvornår på året er dagene længst, og hvad laver I så?',
      next: 'hf1Moll'
    },
    hf1MollOk: {
      title: 'Dagen!',
      text: ['&laquo;Dagen! Selvfølgelig!&raquo; Moll klapper i sine små hænder. &laquo;Et hanefjed længere hver dag. Det er derfor, I skal holde Lysfest.&raquo;',
        'Hun skriver sit ønske på et barkstykke: &laquo;Lys nok til at læse en hel historie hver dag.&raquo;'],
      ask: 'Hvad ville I bruge lidt mere lys til hver dag?',
      next: 'hf1MollOnske'
    },
    hf1MollOnske: {
      title: 'Molls ønske', gain: true, gnist: ONSKE('grønne', 'Molls ønske', '#4CAF6A', 'Side'),
      text: ['Moll giver Nusse barkstykket. &laquo;Hæng det højt oppe,&raquo; siger hun. &laquo;Så solen kan læse det.&raquo;'],
      ask: 'Hvis solen kunne læse jeres ønske, hvad skulle der så stå?',
      next: 'hf1Hub'
    },
    hf1Krage: {
      title: 'Kra surmuler', path: 'krage',
      text: ['Højt oppe i det høje træ ved stien sidder kragen Kra med fjerene pustet op. &laquo;Gå bare,&raquo; siger han. &laquo;I nat så jeg himlen fuld af farver. Mine blanke skatte er ingenting i forhold til det.&raquo;',
        'Ingen skal klatre op i træet. Men Kra kan høre jer, hvis I taler til ham nede fra.'],
      ask: 'Har I prøvet at føle, at det, I har, ikke er godt nok? Hvad hjalp?',
      choices: [
        { label: 'Fortæl Kra, hvad der er fint ved hans skatte', roll: { stat: 'Venlighed', target: 6, win: 'hf1KrageOk', lose: 'hf1KrageFejl' } },
        { label: 'Spørg Kra, hvilken skat han holder mest af', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf1KrageOk', lose: 'hf1KrageFejl' } },
        { label: 'Lav en krage-dans nede i sneen, så han må grine', roll: { stat: 'Humor', target: 6, win: 'hf1KrageOk', lose: 'hf1KrageFejl' } }
      ]
    },
    hf1KrageOk: {
      title: 'Kras ønske', gain: true, gnist: ONSKE('sorte', 'Kras ønske', '#3B3B46', 'Glimt'),
      text: ['Kra løfter langsomt hovedet. Så flyver han ned på en lav gren med en blank knap i næbbet. &laquo;Fyrværkeri er væk efter et øjeblik,&raquo; siger han. &laquo;Min knap er her endnu.&raquo;',
        'Han skriver sit ønske med næbbet: &laquo;Noget, der glimter hele vinteren.&raquo; Uffe hvisker til jer: &laquo;Det må vi huske til Lysfesten.&raquo;'],
      ask: 'Hvad har I, som I passer rigtig godt på?',
      next: 'hf1Hub'
    },
    hf1KrageFejl: {
      title: 'Sneen fra træet',
      text: ['Kra ryster på hovedet, så hele træet ryster med. PUF! En stor klump sne falder ned lige på Nusses hue. Nu har Nusse en hvid hue med top.',
        'Kra kan ikke lade være med at grine. &laquo;Kra-ha-ha! Undskyld!&raquo; Han surmuler ikke mere, men han vil tænke over sit ønske til en anden dag. Nusse ryster sneen af. &laquo;Han griner i hvert fald igen.&raquo;'],
      ask: 'Hvordan kan et grin gøre en dårlig dag bedre?',
      next: 'hf1Hub'
    },
    hf1Trae: {
      title: 'Ved Lanternetræet',
      text: function () {
        var g = k.state.gnists;
        var a = 'Lanternetræet står stort og stille i sneen. Solen er lige ved at gå ned bag bakken, og himlen bliver lyserød.';
        var b = g >= 3 ? '&laquo;' + k.joinNames(k.gnistNames()) + '!&raquo; siger Nusse og løfter kurven. &laquo;Så mange ønsker. Træet bliver helt glad.&raquo;'
          : g >= 1 ? '&laquo;Vi har ' + k.joinNames(k.gnistNames()) + ',&raquo; siger Nusse. &laquo;Det er en fin begyndelse på året.&raquo;'
          : '&laquo;Vi fik ingen ønsker med,&raquo; siger Nusse lidt stille. Uffe lægger en vinge om ham. &laquo;Men alle har det godt nu. Og skovens venner er her et sted.&raquo;';
        return [a, b];
      },
      ask: 'Hvad tror I, Lanternetræet ville ønske sig?',
      dyn: function () {
        var c = [];
        if (k.state.gnists > 0) c.push({ label: 'Hæng ønskerne op i træet', to: 'hf1EndOnsker' });
        c.push({ label: 'Råb på skovens venner, så alle kan komme', to: 'hf1EndVenner' });
        c.push({ label: 'Lad Uffe vise jer, hvor langt et hanefjed er', to: 'hf1EndHane', lock: function () { return k.partyStat('Fantasi') >= 3 || k.partyStat('Nysgerrighed') >= 3 ? null : 'Kræver Fantasi 3 eller Nysgerrighed 3'; } });
        return c;
      }
    },
    hf1EndOnsker: {
      title: 'Et træ fuld af ønsker', end: true, all: true,
      text: function () {
        var t = ['Uffe flyver ønskerne op i træet, ét ad gangen: ' + k.joinNames(k.gnistNames()) + '. De hænger og drejer i den lette brise, og når solen rammer dem, glimter de.',
          'Nusse kigger op med store øjne. &laquo;Nu er det rigtig nytår,&raquo; hvisker han.'];
        t.push('&laquo;Og den sidste fredag i januar holder vi Lysfest her,&raquo; siger Uffe. &laquo;Så ser vi, hvor mange hanefjed solen er kommet.&raquo;');
        return t;
      },
      ask: 'Hvad var det bedste valg, I tog i dag?'
    },
    hf1EndVenner: {
      title: 'Alle kommer frem', end: true, all: true,
      text: function () {
        var fl = venneLinjer();
        var a = 'I råber blidt ud i skoven: &laquo;Godt nytår! Det er stille nu. I kan godt komme frem!&raquo; Først sker der ingenting. Så rasler det mellem træerne.';
        var slut = 'Musene, ræveungen og kragen kommer frem, og efter dem kommer egernet, haren og en hel flok småfugle. Alle stiller sig rundt om Lanternetræet og siger godt nytår til hinanden. &laquo;Ingen er bange mere,&raquo; siger Nusse glad.';
        var t = fl.length ? [a, fl.join(' '), slut] : [a, slut];
        t.push('&laquo;Den sidste fredag i januar holder vi Lysfest,&raquo; siger Uffe. &laquo;Og alle er inviteret.&raquo;');
        return t;
      },
      ask: function () { return venneLinjer().length ? 'Hvem var I gladest for at se i dag?' : 'Hvem ville I invitere til en fest i skoven?'; }
    },
    hf1EndHane: {
      title: 'Et hanefjed', end: true, all: true,
      text: function () {
        var t = ['&laquo;Se her,&raquo; siger Uffe og tager et lille, lille skridt i sneen. Så et til. &laquo;Sådan går en hane. Og sådan kommer solen: et lille skridt længere hver dag.&raquo;',
          'Nusse prøver også. Og I prøver. Snart går I alle sammen rundt om Lanternetræet med bittesmå hanefjed og griner.'];
        if (k.state.gnists > 0) t.push('Bagefter hænger Uffe ' + k.joinNames(k.gnistNames()) + ' op i træet.');
        t.push('&laquo;Om fire uger er dagen mange hanefjed længere,&raquo; siger Uffe. &laquo;Så holder vi Lysfest.&raquo;');
        return t;
      },
      ask: 'Hvor mange hanefjed tror I, der er fra jeres seng til køleskabet?'
    },
    hf1EndMester: {
      title: 'Mesterens nytår', end: true, all: true,
      text: function () {
        var m = k.state.mester || { name: 'Jeres helt', stat: 'Mod' };
        var how = MESTER_TXT[m.stat] || MESTER_TXT.Mod;
        return [how(k.esc(m.name)), 'Solen går ned bag bakken, og Lanternetræet glimter af ønsker. &laquo;Godt nytår,&raquo; siger Nusse. &laquo;Og på gensyn til Lysfesten den sidste fredag i januar.&raquo;'];
      },
      ask: 'Hvad er I blevet rigtig gode til? Hvordan lærte I det?'
    }
  };

  var magi = {
    hf1Mus: {
      gnist: { l: 'Skab en lille, varm gnist, der lyser ned i musehullet', to: 'hf1MusOk' },
      dyr: { l: 'Fortæl musene på musesprog, at det er helt stille', to: 'hf1MusOk' },
      syn: { l: 'Se, at musene allerede er på vej op', to: 'hf1MusOk' },
      latter: { l: 'Strø latterstøv ned i hullet, så musene fniser sig op', to: 'hf1MusOk' },
      skift: { l: 'Bliv til en mus, og kravl ned og hent dem', to: 'hf1MusOk' }
    },
    hf1Raev: {
      gnist: { l: 'Skab gnister, der lyser i sporene hele vejen ud', to: 'hf1RaevOk' },
      dyr: { l: 'Kald på ræveungen på rævesprog', to: 'hf1RaevOk' },
      syn: { l: 'Se, hvor sneen er hård nok at gå på', to: 'hf1RaevOk' },
      latter: { l: 'Strø latterstøv, så ræveungen fniser, og I kan høre, hvor hun er', to: 'hf1RaevOk' },
      skift: { l: 'Bliv til en hare, og hop let hen over sneen', to: 'hf1RaevOk' }
    },
    hf1Moll: {
      gnist: { l: 'Skab en gnist, der tegner en sol i luften', to: 'hf1MollKig' },
      dyr: { l: 'Spørg Molls edderkop, hvad der bliver længere hver dag', to: 'hf1MollKig' },
      syn: { l: 'Se svaret, der gemmer sig i Molls kalender', to: 'hf1MollKig' },
      latter: { l: 'Strø latterstøv, så Moll kommer til at grine svaret ud', to: 'hf1MollKig' },
      skift: { l: 'Bliv til en hane, og gal, til Moll gætter, at I mener dagen', to: 'hf1MollKig' }
    },
    hf1Krage: {
      gnist: { l: 'Skab en gnist, der glimter lige så flot som fyrværkeri', to: 'hf1KrageOk' },
      dyr: { l: 'Tal med Kra på kragesprog', to: 'hf1KrageOk' },
      syn: { l: 'Se, hvilken skat Kra holder mest af', to: 'hf1KrageOk' },
      latter: { l: 'Strø latterstøv op i træet, så Kra kommer til at grine', to: 'hf1KrageOk' },
      skift: { l: 'Bliv til en krage, og flyv op og sæt jer ved siden af Kra', to: 'hf1KrageOk' }
    },
    hf1Hub: {
      syn: { l: 'Se, hvem der surmuler oppe i det høje træ', to: 'hf1Krage', show: function () { return k.state.visited.indexOf('krage') < 0 && !!k.lockTxt('Venlighed', 2); } }
    },
    hf1Trae: {
      gnist: { l: 'Skab et ekstra ønske til træet', to: 'hf1Trae', eff: function (h) { k.state.gnists++; k.state.gnistList.push({ key: 'magi_' + h.id + '_' + k.state.gnists, c: 'magiske', def: k.gen(h.name) + ' ønske', col: '#F2C94C', ph: 'Ønske', name: '' }); } },
      dyr: { l: 'Kald alle skovens dyr frem', to: 'hf1EndVenner' },
      latter: { l: 'Strø latterstøv, så alle begynder at gå som haner', to: 'hf1EndHane' },
      skift: { l: 'Bliv til en hane, og gal, så alle dyrene kommer frem', to: 'hf1EndVenner' }
    }
  };

  /* Mester-valg: når en helt har 5 i et træk, åbner der sig et ekstra valg i scenen (uden terning). */
  var mester = {
    hf1Mus: [
      { stat: 'Venlighed', l: 'Sæt jer stille ved hullet, og vent, til musene selv kommer', to: 'hf1MusOk', n: function (n) { return n + ' sætter sig helt stille ved hullet og venter. Lidt efter kommer musene op af sig selv.'; } }
    ],
    hf1Raev: [
      { stat: 'Mod', l: 'Gå forrest ud i driverne, og bær de mindste', to: 'hf1RaevOk', n: function (n) { return n + ' går forrest, træder et spor i sneen og bærer de mindste hen over de dybeste driver.'; } },
      { stat: 'Nysgerrighed', l: 'Læs sporene, og find den korteste vej', to: 'hf1RaevOk', n: function (n) { return n + ' ser, at sporene går i ring, og finder den korte vej lige hen til granen.'; } }
    ],
    hf1Moll: [
      { stat: 'Nysgerrighed', l: 'Kig på Molls kalender, og find svaret med det samme', to: 'hf1MollKig', n: function (n) { return n + ' ser de små sole i Molls kalender og ved straks svaret.'; } }
    ],
    hf1Krage: [
      { stat: 'Venlighed', l: 'Fortæl Kra, at han er jeres yndlingskrage', to: 'hf1KrageOk', n: function (n) { return n + ' råber op til Kra, at han er den fineste krage i hele skoven, med eller uden fyrværkeri.'; } }
    ],
    hf1Trae: []
  };
  k.stats.forEach(function (t) {
    mester.hf1Trae.push({ stat: t[0], l: 'Brug mester-trækket ' + t[0] + ' til at hænge ønskerne op', to: 'hf1EndMester', eff: function (h, stat) { k.state.mester = { name: h.name, stat: stat }; } });
  });

  /* Billeder til scenerne, tegnet med delene i art/dele.js (LK.art.scene). Koordinater i en ramme på 400 x 250. */
  var SNE = { navn: 'snefald', x: 200, y: 125 };
  var driver = function (a, b) { return [{ navn: 'snedrive', x: a, y: 238 }, { navn: 'snedrive', x: b, y: 242, skala: 1.2 }]; };
  var ONSKET = function (x, y, farve, s) { return { navn: 'gnist', x: x, y: y, skala: s || 1, taendt: true, farve: farve }; };
  var NU = function (x, y, h, s) { return { navn: 'nusse', x: x, y: y, skala: s || 0.75, humoer: h }; };
  var UF = function (x, y, h, s) { return { navn: 'uffe', x: x, y: y, skala: s || 0.7, humoer: h }; };
  var billeder = {
    hf1Start: { sted: 'vindue', himmel: 'dag', alt: 'Uffe sidder søvnig på vindueskarmen, og udenfor står Nusse med en kurv.',
      ting: [{ navn: 'snefald', x: 200, y: 100, skala: 0.65 }],
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'rolig' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'bekymret' }] },
    hf1Bark: { sted: 'vindue', himmel: 'dag', alt: 'Uffe fortæller om hanefjedet, og Nusse lytter.',
      ting: [{ navn: 'snefald', x: 200, y: 100, skala: 0.65 }],
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'glad' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'glad' }] },
    hf1Hub: { sted: 'skovsti', himmel: 'dag', alt: 'Den hvide skov er helt stille, og Nusse og Uffe kigger sig om.',
      ting: driver(70, 330).concat([SNE]),
      figurer: [NU(120, 194, 'rolig'), UF(300, 186, 'rolig')] },
    hf1Mus: { sted: 'baek', himmel: 'dag', alt: 'Ved bækken er der et lille musehul under en sten, og Nusse lytter.',
      ting: [{ navn: 'snedrive', x: 170, y: 216 }, SNE],
      figurer: [{ navn: 'mus', x: 130, y: 190, skala: 0.55, humoer: 'bekymret' }, NU(300, 182, 'rolig', 0.7)] },
    hf1MusOk: { sted: 'baek', himmel: 'dag', alt: 'Musene er kommet op i sneen og har skrevet et ønske.',
      ting: [ONSKET(220, 140, '#F7EBD0'), SNE],
      figurer: [{ navn: 'mus', x: 140, y: 184, skala: 0.7, humoer: 'glad' }, NU(300, 182, 'glad', 0.7)] },
    hf1MusFejl: { sted: 'baek', himmel: 'dag', alt: 'Den mindste mus har nyst og kigger frem fra hullet.',
      ting: [{ navn: 'snedrive', x: 170, y: 216 }, SNE],
      figurer: [{ navn: 'mus', x: 130, y: 190, skala: 0.55, humoer: 'overrasket' }, UF(300, 176, 'glad', 0.65)] },
    hf1Raev: { sted: 'lysning', himmel: 'dag', alt: 'Små rævespor går ud mellem de dybe snedriver.',
      ting: [{ navn: 'snedrive', x: 120, y: 236, skala: 1.3 }, { navn: 'snedrive', x: 300, y: 240, skala: 1.4 }, SNE],
      figurer: [NU(80, 196, 'bekymret', 0.7), UF(330, 186, 'bekymret', 0.6)] },
    hf1RaevOk: { sted: 'lysning', himmel: 'skumring', alt: 'Ræveungen er fundet og har skrevet sit ønske.',
      ting: driver(60, 340).concat([ONSKET(220, 130, '#D9772E'), SNE]),
      figurer: [{ navn: 'raev', x: 140, y: 194, skala: 0.55, humoer: 'glad' }, NU(290, 192, 'glad', 0.7)] },
    hf1RaevFejl: { sted: 'lysning', himmel: 'skumring', alt: 'Rævemor har fundet ræveungen, og Nusse griner i sneen.',
      ting: [{ navn: 'snedrive', x: 260, y: 240, skala: 1.4 }, SNE],
      figurer: [{ navn: 'raev', x: 110, y: 190, skala: 0.7, humoer: 'glad' }, NU(300, 196, 'glad', 0.7)] },
    hf1Moll: { sted: 'hule', himmel: 'nat', alt: 'Moll sidder i sin lune hule med en kop te og stiller en gåde.',
      figurer: [{ navn: 'moll', x: 200, y: 192, humoer: 'glad' }, UF(320, 186, 'overrasket', 0.65)] },
    hf1MollKig: { sted: 'hule', himmel: 'skumring', alt: 'Moll klapper, fordi I fandt svaret i hendes kalender.',
      ting: [{ navn: 'bog', x: 110, y: 228, skala: 1.1, taendt: true }],
      figurer: [{ navn: 'moll', x: 200, y: 192, humoer: 'glad' }, UF(320, 186, 'glad', 0.65)] },
    hf1MollHint: { sted: 'hule', himmel: 'nat', alt: 'Moll smiler og giver et lille hint.',
      figurer: [{ navn: 'moll', x: 200, y: 192, humoer: 'rolig' }, UF(320, 186, 'rolig', 0.65)] },
    hf1MollOk: { sted: 'hule', himmel: 'skumring', alt: 'Moll klapper i sine små hænder, fordi svaret var dagen.',
      figurer: [{ navn: 'moll', x: 200, y: 192, humoer: 'glad' }, UF(320, 186, 'glad', 0.65)] },
    hf1MollOnske: { sted: 'hule', himmel: 'skumring', alt: 'Moll giver Nusse sit ønske på et stykke bark.',
      ting: [ONSKET(260, 130, 'groen')],
      figurer: [{ navn: 'moll', x: 150, y: 192, humoer: 'glad' }, NU(310, 194, 'glad', 0.7)] },
    hf1Krage: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kragen Kra sidder højt oppe i træet og surmuler med fjerene pustet op.',
      ting: driver(80, 330).concat([SNE]),
      figurer: [{ navn: 'krage', x: 288, y: 100, skala: 0.55, humoer: 'bekymret' }, NU(110, 196, 'rolig', 0.7)] },
    hf1KrageOk: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kra sidder på en lav gren med en blank knap og et ønske.',
      ting: driver(80, 330).concat([ONSKET(200, 120, '#3B3B46'), SNE]),
      figurer: [{ navn: 'krage', x: 290, y: 176, skala: 0.65, humoer: 'glad' }, NU(110, 194, 'glad', 0.7)] },
    hf1KrageFejl: { sted: 'slukkettrae', himmel: 'dag', alt: 'Nusse har fået sne på huen, og Kra griner oppe i træet.',
      ting: [{ navn: 'snedrive', x: 140, y: 240, skala: 1.2 }, SNE],
      figurer: [{ navn: 'krage', x: 288, y: 100, skala: 0.55, humoer: 'glad' }, NU(110, 196, 'overrasket', 0.7)] },
    hf1Trae: { sted: 'slukkettrae', himmel: 'skumring', alt: 'Lanternetræet står stort og stille i sneen, og himlen bliver lyserød.',
      ting: driver(70, 340),
      figurer: [NU(110, 196, 'rolig', 0.7), UF(288, 98, 'rolig', 0.55)] },
    hf1EndOnsker: { sted: 'lanternetrae', himmel: 'aften', alt: 'Ønskerne hænger og glimter i Lanternetræet.',
      ting: [ONSKET(80, 110, '#F7EBD0', 0.8), ONSKET(320, 80, '#D9772E', 0.8), ONSKET(200, 50, 'groen', 0.8), { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [NU(110, 196, 'glad', 0.7), UF(300, 186, 'glad', 0.65)] },
    hf1EndVenner: { sted: 'lanternetrae', himmel: 'aften', alt: 'Ræv, mus og krage er kommet frem og står rundt om Lanternetræet.',
      ting: [{ navn: 'snedrive', x: 340, y: 240 }],
      figurer: [{ navn: 'raev', x: 60, y: 190, skala: 0.7 }, { navn: 'mus', x: 135, y: 204, skala: 0.6 }, NU(255, 196, 'glad', 0.7), { navn: 'krage', x: 345, y: 196, skala: 0.6 }] },
    hf1EndHane: { sted: 'lanternetrae', himmel: 'aften', alt: 'Uffe og Nusse går med bittesmå hanefjed rundt om træet og griner.',
      ting: [{ navn: 'snedrive', x: 80, y: 240 }, { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [NU(130, 196, 'glad', 0.7), UF(270, 186, 'glad', 0.65)] },
    hf1EndMester: { sted: 'lanternetrae', himmel: 'aften', alt: 'Lanternetræet glimter af nytårsønsker i aftenlyset.',
      ting: [ONSKET(80, 110, 'guld', 0.8), ONSKET(320, 80, 'blaa', 0.8), { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [NU(110, 196, 'glad', 0.7), UF(300, 186, 'glad', 0.65)] }
  };

  return {
    id: '2027-01-hanefjed-1', type: 'maaned', udgives: '2027-01-01',
    serie: { id: '2027-01-hanefjed', titel: 'Solens hanefjed' }, kapitel: 1, kapitler: 5,
    start: 'hf1Start', title: 'Nytårsønskerne', tag: 'Januar',
    blurb: 'Efter nytårsnattens knald har skovens dyr gemt sig. Find dem, og saml deres nytårsønsker til Lanternetræet.',
    scenes: scenes, magi: magi, mester: mester, billeder: billeder
  };
});
