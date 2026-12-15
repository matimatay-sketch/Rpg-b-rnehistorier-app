// Månedens historier, januar 2027: Solens hanefjed, kapitel 4 af 5: Islygterne. Historiefil: registrerer sig med LK.addStory og får kit-hjælperne som k.
// Et kapitel står for sig selv. Det må læse vennerne fra sagaen, men sætter aldrig venne-flag.
// Til Lysfesten skal der være islygter. I henter vand fra kilden ved bækken (på land, ikke på isen), låner former af Kra,
// finder pynt med musene og beder Månen holde skyerne væk, så natten bliver kold og klar, og vandet fryser.
LK.addStory(function (k) {
  var PATHS = [
    { id: 'kilde', to: 'hf4Kilde', label: 'Hent vand ved kilden, der aldrig fryser til' },
    { id: 'krage', to: 'hf4Krage', label: 'Spørg kragen Kra, om han har noget at fryse vandet i' },
    { id: 'mus', to: 'hf4Mus', label: 'Find pynt til lygterne sammen med musene' }
  ];
  // Det, I samler til islygterne, er en gnist med sit eget navn.
  var FUND = function (c, def, col, ph) { return { c: c, def: def, col: col, ph: ph }; };

  var MESTER_TXT = {
    Mod: function (n) { return n + ' bliver oppe hele den kolde aften og bærer formene ud én for én, selvom fingrene bliver kolde. Om morgenen er hver eneste lygte frosset fin.'; },
    List: function (n) { return n + ' stiller en lille form inde i hver stor form, så der bliver et hul i midten til lyset. Om morgenen har hver lygte sin egen lille stue til et lys.'; },
    Venlighed: function (n) { return n + ' laver en lille islygte til hver i skoven, også til dem, der sover hele vinteren. Der står et navn ved hver.'; },
    Fantasi: function (n) { return n + ' lægger pynten i lygterne, så de bliver til små vinterbilleder: et rødt bær er en sol, en grangren er et træ. Hver lygte fortæller en historie.'; },
    Humor: function (n) { return n + ' laver en islygte, der ligner Uffes ansigt, med to bær som øjne. Uffe griner, så han næsten falder ned fra grenen.'; },
    Nysgerrighed: function (n) { return n + ' finder ud af, at vandet fryser hurtigst i skyggen under træet, og stiller alle formene dér. Om morgenen er de helt klare.'; }
  };

  // Venner fra sagaen, der kommer med til natten. Historiens egne linjer i stedet for k.friendLines(), som er skrevet
  // til sagaen. Nusse er med hele vejen her og nævnes derfor ikke, og Månen kun, hvis I ikke har mødt den i dag.
  function venneLinjer() {
    var f = k.state.flags, o = [];
    if (f.mollLoefte) o.push('Moll kommer med en gammel tekop. &laquo;Den er revnet,&raquo; siger hun, &laquo;men den kan sagtens holde is.&raquo;');
    if (f.tutVen) o.push('Tut har sovet i en uge og kommer gabende med en lille svamp. &laquo;Kan man fryse en svamp ind? Den lyser nemlig.&raquo;');
    if (f.vindVen) o.push('Vinden blæser blidt og koldt over formene, så vandet begynder at fryse i kanten.');
    if (f.maaneVen && k.state.visited.indexOf('maane') < 0) o.push('Månen kigger frem og blinker til jer. &laquo;I nat holder jeg skyerne væk,&raquo; hvisker den.');
    return o;
  }

  var scenes = {
    hf4Start: {
      title: 'Isblomster',
      text: function () {
        var t = ['Det er en klar, kold dag i Lanterneskoven. Solen skinner på sneen, så det glitrer. Uffe sidder i vindueskarmen og kigger på isblomsterne på ruden.',
          'Så banker det på ruden. Det er nissen Nusse med en kælk fuld af tomme spande. &laquo;Om en uge er det Lysfest,&raquo; siger han. &laquo;Vi fejrer, at dagene bliver et hanefjed længere hver dag. Og til en Lysfest skal der være islygter! Vil I hjælpe mig med at lave dem?&raquo;'];
        if (k.state.flags.nusseVen) t.push('Nusse smiler, da han ser jer. &laquo;Det er jer! Så bliver lygterne de fineste.&raquo;');
        return t;
      },
      ask: 'Hvad er det smukkeste, I har set lavet af is?',
      choices: [{ label: 'Tag vanter på, og gå med Nusse', to: 'hf4Hub' }, { label: 'Spørg Nusse, hvordan man laver en islygte', to: 'hf4Hvordan' }]
    },
    hf4Hvordan: {
      title: 'Sådan laver man en islygte',
      text: ['&laquo;Man hælder vand i en stor form og stiller en lille form inde i midten,&raquo; siger Nusse. &laquo;Så skal det være koldt hele natten, til vandet er frosset. Om morgenen tager man formene ud, og så er der et lille hul til et lys.&raquo;',
        '&laquo;Og man kan fryse pynt ind i isen,&raquo; siger Uffe. Han plukker en lille fjer af sin vinge. &laquo;Tag den med. Den giver held, når noget bliver svært.&raquo;'],
      gainFeather: true,
      ask: 'Hvad ville I fryse ind i en islygte?',
      choices: [{ label: 'Lad os lave islygter!', to: 'hf4Hub' }]
    },
    hf4Hub: {
      title: 'Den glitrende skov',
      text: function () {
        var g = k.state.gnists, v = k.state.visited.length;
        if (v === 0) return ['Sneen glitrer, og luften er så kold, at det kilder i næsen. Nusse trækker sin kælk med de tomme spande efter sig.',
          '&laquo;Vi skal bruge vand, noget at fryse det i, pynt og en kold nat,&raquo; siger Nusse. &laquo;Hvor skal vi starte?&raquo;'];
        var a = 'I går videre gennem den glitrende skov. Spandene klirrer på kælken.';
        var b = g === 0 ? '&laquo;Vi har ikke noget endnu,&raquo; siger Nusse. &laquo;Skal vi lede mere, eller prøve med det, vi har?&raquo;'
          : g === 1 ? '&laquo;Det er en god begyndelse,&raquo; siger Nusse. &laquo;Men lidt mere ville være godt. I bestemmer.&raquo;'
          : '&laquo;Nu har vi meget,&raquo; siger Nusse. &laquo;Men jo mere, jo flere lygter. I bestemmer.&raquo;';
        var left = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).length + (k.state.visited.indexOf('maane') < 0 ? 1 : 0);
        return [a, b + (left === 0 ? ' Der er ikke flere steder at lede.' : '')];
      },
      ask: 'Hvorfor tror I, vand bliver til is, når det er koldt?',
      dyn: function () {
        var c = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).map(function (p) { return { label: p.label, to: p.to }; });
        if (k.state.visited.indexOf('maane') < 0) c.push({ label: 'Gå ned til Månesøen, og tal med Månen om natten', to: 'hf4Maane', lock: function () { return k.lockTxt('Nysgerrighed', 2); } });
        if (k.state.visited.length > 0) c.push({ label: 'Gå til Lanternetræet, og sæt formene ud til natten', to: 'hf4Nat' });
        return c;
      }
    },
    hf4Kilde: {
      title: 'Kilden', path: 'kilde',
      text: ['Ved bækken er der en lille kilde, hvor vandet bobler op af jorden. Den fryser aldrig til, heller ikke i januar. Kilden ligger inde på bredden, så man kan stå på land og fylde spanden.',
        'Men stien tilbage er smal og glat, og en fuld spand er tung. &laquo;Hvis vi spilder, fryser vandet til en isbane,&raquo; siger Nusse.'],
      ask: 'Hvordan bærer man noget, der let skvulper over?',
      choices: [
        { label: 'Bær spanden helt stille og langsomt', bevaeg: { goer: 'Læg en bamse på en flad hånd. Det er spanden med vand. Gå langsomt fra den ene ende af stuen til den anden uden at tabe den.', stat: 'List', target: 6, win: 'hf4KildeOk', lose: 'hf4KildeFejl' } },
        { label: 'Bær spanden sammen, én på hver side', roll: { stat: 'Venlighed', target: 6, win: 'hf4KildeOk', lose: 'hf4KildeFejl' } },
        { label: 'Sæt spanden på kælken, og træk den forsigtigt', roll: { stat: 'Mod', target: 6, win: 'hf4KildeOk', lose: 'hf4KildeFejl' } }
      ]
    },
    hf4KildeOk: {
      title: 'Vandet', gain: true, gnist: FUND('blå', 'Vandet', '#7FB2E0', 'Dråbe'),
      text: ['Skridt for skridt kommer I tilbage med spanden, og ikke en dråbe er spildt. Vandet er så klart, at I kan se bunden af spanden.',
        '&laquo;Klart vand giver klar is,&raquo; siger Nusse tilfreds. &laquo;Så kan man se lyset helt igennem.&raquo;'],
      ask: 'Hvad er det tungeste, I har båret?',
      next: 'hf4Hub'
    },
    hf4KildeFejl: {
      title: 'Isbanen',
      text: ['Skvulp! Lidt vand slipper ud over kanten og lander på stien. Det fryser med det samme til en lille, blank isbane. Nusse træder lige på den. Wiiiii! Han glider hele vejen ned til bækken på maven og griner.',
        '&laquo;Det var den bedste rutsjetur i år!&raquo; råber han. Men spanden er næsten tom nu. &laquo;Vi må finde vand et andet sted,&raquo; siger han og børster sneen af.'],
      ask: 'Er det i orden at vakle, når man bærer noget svært? Hvad gør man så?',
      next: 'hf4Hub'
    },
    hf4Krage: {
      title: 'Kras skattekammer', path: 'krage',
      text: ['Kragen Kra har et skattekammer i en hul stamme. Der ligger blanke knapper, et stykke sølvpapir og tre gamle blikkopper i forskellige størrelser. Perfekte former til islygter.',
        '&laquo;Mine kopper?&raquo; siger Kra og holder dem tæt ind til sig. &laquo;De er det blankeste, jeg ejer.&raquo;'],
      ask: 'Hvad ville I sige for at låne noget, en anden holder meget af?',
      choices: [
        { label: 'Fortæl Kra, at islygterne vil glimte hele vinteren', roll: { stat: 'Fantasi', target: 6, win: 'hf4KrageOk', lose: 'hf4KrageFejl' } },
        { label: 'Lov at give Kra kopperne tilbage, blanke og pæne', roll: { stat: 'Venlighed', target: 6, win: 'hf4KrageOk', lose: 'hf4KrageFejl' } },
        { label: 'Byd Kra den første islygte, hvis I må låne kopperne', roll: { stat: 'List', target: 6, win: 'hf4KrageOk', lose: 'hf4KrageFejl' } }
      ]
    },
    hf4KrageOk: {
      title: 'Kopperne', gain: true, gnist: FUND('sølvblanke', 'Kopperne', '#C9D3DC', 'Kop'),
      text: ['Kra tænker sig om. &laquo;Noget, der glimter hele vinteren,&raquo; siger han langsomt. &laquo;Det var mit nytårsønske.&raquo; Så giver han jer alle tre kopper.',
        '&laquo;Men jeg vil have den, der glimter mest,&raquo; siger han. &laquo;Og jeg sidder ved siden af den til festen.&raquo; Nusse lover det.'],
      ask: 'Hvad ønsker I jer, der glimter?',
      next: 'hf4Hub'
    },
    hf4KrageFejl: {
      title: 'Kra pudser',
      text: ['Kra bliver ved med at pudse sine kopper. Pudse, pudse, pudse. &laquo;Bare lige én gang til,&raquo; siger han. Og én gang til. Og én gang til.',
        'Til sidst er kopperne så blanke, at I kan spejle jer i dem og lave grimasser. Kra griner. &laquo;Kra! De er for flotte til is i dag. Måske næste år.&raquo;'],
      ask: 'Hvilken grimasse ville I lave i et spejl?',
      next: 'hf4Hub'
    },
    hf4Mus: {
      title: 'Musenes pynt', path: 'mus',
      text: ['Ved musenes hul under stenen har musene samlet en bunke fine ting: røde bær, små grankviste, en gul fjer og et stykke mos. &laquo;Til islygterne!&raquo; piber den mindste mus.',
        'Men alle musene vil bestemme, hvad der skal i, og de taler i munden på hinanden. &laquo;Bær!&raquo; &laquo;Nej, fjer!&raquo; &laquo;Mos!&raquo;'],
      ask: 'Hvordan bliver man enige, når alle vil bestemme?',
      choices: [
        { label: 'Lad hver mus vælge én ting', roll: { stat: 'Venlighed', target: 6, win: 'hf4MusOk', lose: 'hf4MusFejl' } },
        { label: 'Find på, at hver lygte kan have sin egen farve', roll: { stat: 'Fantasi', target: 6, win: 'hf4MusOk', lose: 'hf4MusFejl' } },
        { label: 'Lav en lille afstemning med piv', roll: { stat: 'Humor', target: 6, win: 'hf4MusOk', lose: 'hf4MusFejl' } }
      ]
    },
    hf4MusOk: {
      title: 'Pynten', gain: true, gnist: FUND('røde', 'Pynten', '#E0525A', 'Bær'),
      text: ['Musene bliver helt stille. Så nikker de. Hver mus vælger én fin ting, og snart ligger der små bunker med bær, grankviste, mos og en gul fjer.',
        '&laquo;Den gule fjer skal i den mindste lygte,&raquo; piber den mindste mus. &laquo;Den ligner solen.&raquo;'],
      ask: 'Hvad ville jeres egen lygte have indeni?',
      next: 'hf4Hub'
    },
    hf4MusFejl: {
      title: 'Pivkoret',
      text: ['Alle musene piber på én gang: &laquo;Piv! Piv! Piv!&raquo; Det bliver så højt og så sjovt, at de glemmer, hvad de var uenige om, og begynder at synge i stedet.',
        'Til sidst sidder de og fniser i en bunke. Pynten er blevet blandet sammen og blæst lidt væk. &laquo;Vi samler den igen i morgen,&raquo; piber de. &laquo;Det var en god sang.&raquo;'],
      ask: 'Hvornår har I sidst sunget sammen med nogen?',
      next: 'hf4Hub'
    },
    hf4Maane: {
      title: 'Månen bag skyerne', path: 'maane',
      text: ['Ved Månesøen er isen tyk og hvid. I bliver inde på bredden og kigger op. Månen er der, men den gemmer sig bag en tyk sky. &laquo;Når der er skyer, bliver natten ikke kold nok,&raquo; siger Uffe. &laquo;Så fryser vandet måske ikke.&raquo;',
        '&laquo;Månen kan bede skyerne flytte sig,&raquo; siger Nusse. &laquo;Men den er lidt genert i dag.&raquo;'],
      ask: 'Hvordan kan man få en, der er genert, til at kigge frem?',
      choices: [
        { label: 'Kald blidt på Månen, og sig, at I har savnet den', roll: { stat: 'Venlighed', target: 6, win: 'hf4MaaneOk', lose: 'hf4MaaneFejl' } },
        { label: 'Fortæl Månen om de islygter, den skal lyse på', roll: { stat: 'Fantasi', target: 6, win: 'hf4MaaneOk', lose: 'hf4MaaneFejl' } },
        { label: 'Find ud af, hvilken vej skyerne driver', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf4MaaneOk', lose: 'hf4MaaneFejl' } }
      ]
    },
    hf4MaaneOk: {
      title: 'Den klare nat', gain: true, gnist: FUND('sølvhvide', 'Den klare nat', '#E8EEF5', 'Frost'),
      text: ['Langsomt glider skyen til side, og Månen kigger frem, rund og sølvhvid. &laquo;Islygter?&raquo; siger den. &laquo;Det har jeg altid gerne villet lyse på.&raquo;',
        '&laquo;I nat holder jeg skyerne væk,&raquo; lover Månen. &laquo;Så bliver det koldt og klart, og alle stjernerne kommer frem.&raquo;'],
      ask: 'Hvad tror I, Månen kan se oppe fra himlen?',
      next: 'hf4Hub'
    },
    hf4MaaneFejl: {
      title: 'Søvnig måne',
      text: ['Månen kigger frem et øjeblik og gaber stort. &laquo;Undskyld,&raquo; siger den. &laquo;Jeg var vågen hele natten i går.&raquo; Så trækker den skyen over sig som en dyne og falder i søvn.',
        'Uffe fniser. &laquo;Den snorker,&raquo; hvisker han. &laquo;Man kan høre det helt herned.&raquo; Måske bliver natten kold alligevel.'],
      ask: 'Hvad gør I, når I er så trætte, at I næsten falder i søvn?',
      next: 'hf4Hub'
    },
    hf4Nat: {
      title: 'Formene ud',
      text: function () {
        var g = k.state.gnists;
        var a = 'Ved Lanternetræet bliver det aften. Luften er kold, og de første stjerner kommer frem. Nusse stiller kælken under den laveste gren.';
        var b = g >= 3 ? '&laquo;' + k.joinNames(k.gnistNames()) + '!&raquo; siger Nusse. &laquo;Det bliver de fineste islygter, skoven har set.&raquo;'
          : g >= 1 ? '&laquo;Vi har ' + k.joinNames(k.gnistNames()) + ',&raquo; siger Nusse. &laquo;Det bliver nogle fine lygter.&raquo;'
          : '&laquo;Spandene er tomme,&raquo; siger Nusse lidt stille. Uffe lægger en vinge om ham. &laquo;Men skovens venner kan hjælpe. Og natten er lang.&raquo;';
        return [a, b];
      },
      ask: 'Hvad tror I, der sker i skoven om natten, mens vi sover?',
      dyn: function () {
        var c = [];
        if (k.state.gnists > 0) c.push({ label: 'Sæt formene ud til natten med det, I har samlet', to: 'hf4EndLygter' });
        c.push({ label: 'Råb på skovens venner, så alle kan lave en lygte', to: 'hf4EndVenner' });
        c.push({ label: 'Lad Uffe holde vagt hele natten', to: 'hf4EndVagt', lock: function () { return k.partyStat('Mod') >= 3 || k.partyStat('Venlighed') >= 3 ? null : 'Kræver Mod 3 eller Venlighed 3'; } });
        return c;
      }
    },
    hf4EndLygter: {
      title: 'Islygterne', end: true, all: true,
      text: function () {
        var t = ['Med ' + k.joinNames(k.gnistNames()) + ' laver I islygter og stiller dem i sneen under træet. Så går I hjem og sover.',
          'Næste morgen er vandet frosset til klar, blank is. Nusse vender formene om, og ud glider de fineste islygter. Da solen rammer dem, glimter de i alle regnbuens farver.'];
        t.push('&laquo;Hu-hu! Om en uge tænder vi dem til Lysfesten,&raquo; siger Uffe. &laquo;Så går solen ned et hanefjed senere end nogensinde i år.&raquo;');
        return t;
      },
      ask: 'Hvad var det bedste valg, I tog i dag?'
    },
    hf4EndVenner: {
      title: 'En lygte til alle', end: true, all: true,
      text: function () {
        var fl = venneLinjer();
        var a = 'I råber ud i den kolde aften: &laquo;Vi laver islygter! Kom med noget at fryse vand i!&raquo; Lidt efter knaser det i sneen.';
        var slut = 'Ræven kommer med en skål, musene med nøddeskaller, egernet med et koglelåg og kragen med en blikkop. Alle hælder vand i og stiller deres form under Lanternetræet. Næste morgen står der en lang række islygter i alle størrelser.';
        var t = fl.length ? [a, fl.join(' '), slut] : [a, slut];
        t.push('&laquo;Én til hver,&raquo; siger Nusse glad. &laquo;Om en uge tænder vi dem til Lysfesten.&raquo;');
        return t;
      },
      ask: function () { return venneLinjer().length ? 'Hvem var I gladest for at se i dag?' : 'Hvem ville I lave en islygte til?'; }
    },
    hf4EndVagt: {
      title: 'Uffe holder vagt', end: true, all: true,
      text: function () {
        var t = ['&laquo;Jeg er en ugle,&raquo; siger Uffe. &laquo;Jeg er vågen om natten alligevel.&raquo; Han sætter sig på den laveste gren og passer på formene, mens I går hjem og sover.',
          'Hele natten sidder Uffe og kigger på stjernerne. Når en ræv kommer forbi, siger han &laquo;hu-hu&raquo;, og ræven går pænt udenom.'];
        if (k.state.gnists > 0) t.push('Om morgenen er ' + k.joinNames(k.gnistNames()) + ' blevet til de fineste islygter.');
        else t.push('Om morgenen har Uffe stillet sin egen lille form ud, og den er blevet til en fin, lille islygte.');
        t.push('&laquo;Om en uge tænder vi dem til Lysfesten,&raquo; siger Uffe og gaber. &laquo;Nu skal jeg sove.&raquo;');
        return t;
      },
      ask: 'Hvem passer på jer, når I sover?'
    },
    hf4EndMester: {
      title: 'Mesterens islygter', end: true, all: true,
      text: function () {
        var m = k.state.mester || { name: 'Jeres helt', stat: 'Mod' };
        var how = MESTER_TXT[m.stat] || MESTER_TXT.Mod;
        return [how(k.esc(m.name)), 'Under Lanternetræet glimter islygterne i morgensolen. &laquo;Om en uge tænder vi dem til Lysfesten,&raquo; siger Nusse.'];
      },
      ask: 'Hvad er I blevet rigtig gode til? Hvordan lærte I det?'
    }
  };

  var magi = {
    hf4Kilde: {
      gnist: { l: 'Skab en gnist, der varmer stien, så den ikke er glat', to: 'hf4KildeOk' },
      dyr: { l: 'Bed en bæver bære spanden for jer', to: 'hf4KildeOk' },
      syn: { l: 'Se, hvor stien er mindst glat', to: 'hf4KildeOk' },
      latter: { l: 'Strø latterstøv, så vandet fniser og bliver i spanden', to: 'hf4KildeOk' },
      skift: { l: 'Bliv til en bjørn, og bær spanden med de store poter', to: 'hf4KildeOk' }
    },
    hf4Krage: {
      gnist: { l: 'Skab en gnist, der glimter, som Kra kan få i stedet', to: 'hf4KrageOk' },
      dyr: { l: 'Tal med Kra på kragesprog om at låne kopperne', to: 'hf4KrageOk' },
      syn: { l: 'Se, at Kra allerhelst vil have en islygte', to: 'hf4KrageOk' },
      latter: { l: 'Strø latterstøv, så Kra griner og slipper kopperne', to: 'hf4KrageOk' },
      skift: { l: 'Bliv til en krage, og byt med Kra, krage til krage', to: 'hf4KrageOk' }
    },
    hf4Mus: {
      gnist: { l: 'Skab en gnist i hver farve, så hver mus får sin egen', to: 'hf4MusOk' },
      dyr: { l: 'Tal med musene på musesprog, så de lytter til hinanden', to: 'hf4MusOk' },
      syn: { l: 'Se, hvad hver mus allerhelst vil have i', to: 'hf4MusOk' },
      latter: { l: 'Strø latterstøv, så musene griner og bliver enige', to: 'hf4MusOk' },
      skift: { l: 'Bliv til en mus, og stem med i musenes afstemning', to: 'hf4MusOk' }
    },
    hf4Maane: {
      gnist: { l: 'Skab en gnist, der flyver op og kilder skyen væk', to: 'hf4MaaneOk' },
      dyr: { l: 'Bed en ugle flyve op og spørge Månen', to: 'hf4MaaneOk' },
      syn: { l: 'Se Månen bag skyen', to: 'hf4MaaneOk' },
      latter: { l: 'Strø latterstøv, så skyen griner og flytter sig', to: 'hf4MaaneOk' },
      skift: { l: 'Bliv til en ugle, og flyv op og sig hej til Månen', to: 'hf4MaaneOk' }
    },
    hf4Hub: {
      syn: { l: 'Se Månen, der gemmer sig over Månesøen', to: 'hf4Maane', show: function () { return k.state.visited.indexOf('maane') < 0 && !!k.lockTxt('Nysgerrighed', 2); } }
    },
    hf4Nat: {
      gnist: { l: 'Skab en ekstra islygte', to: 'hf4Nat', eff: function (h) { k.state.gnists++; k.state.gnistList.push({ key: 'magi_' + h.id + '_' + k.state.gnists, c: 'magiske', def: k.gen(h.name) + ' islygte', col: '#F2C94C', ph: 'Lygte', name: '' }); } },
      dyr: { l: 'Kald alle skovens dyr med deres former', to: 'hf4EndVenner' },
      latter: { l: 'Strø latterstøv, så Uffe får lyst til at holde vagt', to: 'hf4EndVagt' },
      skift: { l: 'Bliv til en ugle, og hold vagt sammen med Uffe', to: 'hf4EndVagt' }
    }
  };

  /* Mester-valg: når en helt har 5 i et træk, åbner der sig et ekstra valg i scenen (uden terning). */
  var mester = {
    hf4Kilde: [
      { stat: 'List', l: 'Bær spanden i en snor mellem to pinde', to: 'hf4KildeOk', n: function (n) { return n + ' hænger spanden i en snor mellem to pinde, så den hænger helt lige og ikke skvulper.'; } }
    ],
    hf4Krage: [
      { stat: 'Venlighed', l: 'Lov Kra en islygte med hans navn i isen', to: 'hf4KrageOk', n: function (n) { return n + ' lover at skrive KRA i isen på den fineste lygte. Kra giver kopperne med det samme.'; } }
    ],
    hf4Mus: [
      { stat: 'Fantasi', l: 'Find på en lygte til hver mus med deres egen pynt', to: 'hf4MusOk', n: function (n) { return n + ' finder på, at hver mus får sin egen lille lygte. Så er alle glade.'; } },
      { stat: 'Humor', l: 'Lad musene stemme ved at hoppe', to: 'hf4MusOk', n: function (n) { return n + ' lader musene stemme ved at hoppe. Den, der hopper højest, vælger først. Alle griner og bliver enige.'; } }
    ],
    hf4Maane: [
      { stat: 'Nysgerrighed', l: 'Find ud af, hvornår skyen driver væk af sig selv', to: 'hf4MaaneOk', n: function (n) { return n + ' kigger på skyerne og ser, at de driver væk lige før midnat. Månen lover at være klar.'; } }
    ],
    hf4Nat: []
  };
  k.stats.forEach(function (t) {
    mester.hf4Nat.push({ stat: t[0], l: 'Brug mester-trækket ' + t[0] + ' til at lave islygterne', to: 'hf4EndMester', eff: function (h, stat) { k.state.mester = { name: h.name, stat: stat }; } });
  });

  /* Billeder til scenerne, tegnet med delene i art/dele.js (LK.art.scene). Koordinater i en ramme på 400 x 250. */
  var driver = function (a, b) { return [{ navn: 'snedrive', x: a, y: 238 }, { navn: 'snedrive', x: b, y: 242, skala: 1.2 }]; };
  var FUNDET = function (x, y, farve, s) { return { navn: 'gnist', x: x, y: y, skala: s || 1, taendt: true, farve: farve }; };
  var LYGTE = function (x, y, s) { return { navn: 'lanterne', x: x, y: y, skala: s || 1.3, taendt: true }; };
  var NU = function (x, y, h, s) { return { navn: 'nusse', x: x, y: y, skala: s || 0.75, humoer: h }; };
  var UF = function (x, y, h, s) { return { navn: 'uffe', x: x, y: y, skala: s || 0.7, humoer: h }; };
  var KRA = function (x, y, h, s) { return { navn: 'krage', x: x, y: y, skala: s || 0.6, humoer: h }; };
  var billeder = {
    hf4Start: { sted: 'vindue', himmel: 'dag', alt: 'Uffe kigger på isblomsterne, og udenfor står Nusse med en kælk fuld af spande.',
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'glad' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'glad' }] },
    hf4Hvordan: { sted: 'vindue', himmel: 'dag', alt: 'Nusse forklarer, hvordan man laver en islygte.',
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'overrasket' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'glad' }] },
    hf4Hub: { sted: 'skovsti', himmel: 'dag', alt: 'Sneen glitrer, og Nusse trækker kælken med de tomme spande.',
      ting: driver(70, 330),
      figurer: [NU(120, 194, 'glad'), UF(300, 186, 'rolig')] },
    hf4Kilde: { sted: 'baek', himmel: 'dag', alt: 'Ved bredden bobler en lille kilde, der aldrig fryser til.',
      ting: [{ navn: 'snedrive', x: 330, y: 216 }, FUNDET(200, 196, 'blaa', 0.6)],
      figurer: [NU(110, 182, 'rolig', 0.7), UF(300, 176, 'bekymret', 0.6)] },
    hf4KildeOk: { sted: 'baek', himmel: 'dag', alt: 'Nusse har en spand med klart vand og ser tilfreds ud.',
      ting: [{ navn: 'snedrive', x: 330, y: 216 }, FUNDET(220, 130, '#7FB2E0')],
      figurer: [NU(130, 182, 'glad', 0.7), UF(300, 176, 'glad', 0.6)] },
    hf4KildeFejl: { sted: 'baek', himmel: 'dag', alt: 'Nusse er gledet ned ad en lille isbane og griner.',
      ting: [{ navn: 'snedrive', x: 330, y: 216 }],
      figurer: [NU(200, 190, 'glad', 0.7), UF(320, 176, 'overrasket', 0.6)] },
    hf4Krage: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kra holder sine blanke kopper tæt ind til sig.',
      ting: driver(80, 340).concat([FUNDET(300, 170, '#C9D3DC', 0.6)]),
      figurer: [KRA(250, 194, 'bekymret'), NU(110, 196, 'rolig', 0.7)] },
    hf4KrageOk: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kra giver Nusse sine tre blanke kopper.',
      ting: driver(80, 340).concat([FUNDET(180, 130, '#C9D3DC')]),
      figurer: [KRA(260, 194, 'glad'), NU(110, 196, 'glad', 0.7)] },
    hf4KrageFejl: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kra pudser og pudser sine kopper og griner.',
      ting: driver(80, 340).concat([FUNDET(300, 170, '#C9D3DC', 0.7)]),
      figurer: [KRA(250, 194, 'glad'), NU(110, 196, 'overrasket', 0.7)] },
    hf4Mus: { sted: 'baek', himmel: 'dag', alt: 'Musene har samlet bær, grankviste og en gul fjer og taler i munden på hinanden.',
      ting: [{ navn: 'snedrive', x: 330, y: 216 }, FUNDET(200, 196, 'roed', 0.5), FUNDET(230, 200, 'groen', 0.5)],
      figurer: [{ navn: 'mus', x: 130, y: 184, skala: 0.7, humoer: 'overrasket' }, NU(300, 182, 'rolig', 0.7)] },
    hf4MusOk: { sted: 'baek', himmel: 'dag', alt: 'Hver mus har valgt en fin ting til islygterne.',
      ting: [{ navn: 'snedrive', x: 330, y: 216 }, FUNDET(210, 130, 'roed')],
      figurer: [{ navn: 'mus', x: 130, y: 184, skala: 0.7, humoer: 'glad' }, NU(300, 182, 'glad', 0.7)] },
    hf4MusFejl: { sted: 'baek', himmel: 'dag', alt: 'Musene synger og fniser i en bunke.',
      ting: [{ navn: 'snedrive', x: 330, y: 216 }],
      figurer: [{ navn: 'mus', x: 150, y: 184, skala: 0.7, humoer: 'glad' }, UF(300, 176, 'glad', 0.6)] },
    hf4Maane: { sted: 'maanesoe', himmel: 'nat', maane: false, alt: 'Ved den frosne Månesø gemmer Månen sig bag en sky.',
      figurer: [NU(90, 196, 'rolig', 0.7), UF(320, 186, 'rolig', 0.6)] },
    hf4MaaneOk: { sted: 'maanesoe', himmel: 'nat', maane: false, alt: 'Månen kigger frem, rund og sølvhvid, og stjernerne kommer frem.',
      figurer: [{ navn: 'maanen', x: 290, y: 70, skala: 0.7, humoer: 'glad' }, NU(110, 196, 'glad', 0.7)] },
    hf4MaaneFejl: { sted: 'maanesoe', himmel: 'nat', maane: false, alt: 'Månen gaber og falder i søvn bag skyen, og Uffe fniser.',
      figurer: [{ navn: 'maanen', x: 290, y: 70, skala: 0.7, humoer: 'rolig' }, UF(110, 186, 'glad', 0.65)] },
    hf4Nat: { sted: 'slukkettrae', himmel: 'skumring', alt: 'Ved Lanternetræet bliver det aften, og de første stjerner kommer frem.',
      ting: driver(70, 340),
      figurer: [NU(110, 196, 'rolig', 0.7), UF(288, 98, 'rolig', 0.55)] },
    hf4EndLygter: { sted: 'slukkettrae', himmel: 'dag', alt: 'Under Lanternetræet står de fineste islygter og glimter i morgensolen.',
      ting: [LYGTE(120, 214), LYGTE(200, 220, 1.6), LYGTE(280, 214), { navn: 'snedrive', x: 350, y: 240 }],
      figurer: [NU(60, 196, 'glad', 0.65), UF(288, 98, 'glad', 0.55)] },
    hf4EndVenner: { sted: 'slukkettrae', himmel: 'dag', alt: 'En lang række islygter i alle størrelser står under Lanternetræet.',
      ting: [LYGTE(160, 220, 1.1), LYGTE(205, 222, 1.3), LYGTE(250, 220, 1.1)],
      figurer: [{ navn: 'raev', x: 60, y: 190, skala: 0.65 }, { navn: 'mus', x: 110, y: 206, skala: 0.5 }, NU(310, 196, 'glad', 0.65), KRA(360, 198, 'glad', 0.5)] },
    hf4EndVagt: { sted: 'slukkettrae', himmel: 'nat', alt: 'Uffe sidder på grenen og holder vagt over formene, mens stjernerne lyser.',
      ting: [LYGTE(150, 220, 1.2), LYGTE(220, 222, 1.2), { navn: 'snedrive', x: 350, y: 240 }],
      figurer: [UF(288, 98, 'rolig', 0.55)] },
    hf4EndMester: { sted: 'slukkettrae', himmel: 'dag', alt: 'Islygterne glimter i morgensolen under Lanternetræet.',
      ting: [LYGTE(120, 214), LYGTE(200, 220, 1.6), LYGTE(280, 214), { navn: 'snedrive', x: 350, y: 240 }],
      figurer: [NU(60, 196, 'glad', 0.65), UF(288, 98, 'glad', 0.55)] }
  };

  return {
    id: '2027-01-hanefjed-4', type: 'maaned', udgives: '2027-01-22',
    serie: { id: '2027-01-hanefjed', titel: 'Solens hanefjed' }, kapitel: 4, kapitler: 5,
    start: 'hf4Start', title: 'Islygterne', tag: 'Januar',
    blurb: 'Om en uge er det Lysfest, og der skal være islygter. Hent vand, find former og pynt, og få Månen til at holde natten klar.',
    scenes: scenes, magi: magi, mester: mester, billeder: billeder
  };
});
