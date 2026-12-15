// Månedens historier, januar 2027: Solens hanefjed, kapitel 5 af 5: Lysfesten. Historiefil: registrerer sig med LK.addStory og får kit-hjælperne som k.
// Et kapitel står for sig selv. Det må læse vennerne fra sagaen, men sætter aldrig venne-flag.
// I dag er det Lysfest ved Lanternetræet, fordi dagene er blevet mange hanefjed længere siden nytår. Før solen går ned,
// øver I hanedansen, vækker lysormene til islygterne, bærer Molls solkager og øver solsangen med Kra.
LK.addStory(function (k) {
  var PATHS = [
    { id: 'dans', to: 'hf5Dans', label: 'Gå hen til festpladsen, hvor dyrene øver hanedansen' },
    { id: 'lysorm', to: 'hf5Lysorm', label: 'Væk lysormene, så de kan lyse i islygterne' },
    { id: 'moll', to: 'hf5Moll', label: 'Hjælp Moll med at bære solkagerne' }
  ];
  // Det, I gør klar til festen, er en gnist med sit eget navn.
  var FUND = function (c, def, col, ph) { return { c: c, def: def, col: col, ph: ph }; };

  var MESTER_TXT = {
    Mod: function (n) { return n + ' stiller sig foran hele skoven og byder velkommen til Lysfesten med høj, klar stemme. Alle klapper, og festen begynder.'; },
    List: function (n) { return n + ' sætter en pind i sneen, præcis hvor solens sidste stråle rammer. &laquo;Så kan vi se, hvor den rammer næste år,&raquo; siger ' + n + '.'; },
    Venlighed: function (n) { return n + ' sørger for, at hver eneste gæst får en plads ved en islygte, også den mindste mus og den sky ræveunge.'; },
    Fantasi: function (n) { return n + ' fortæller historien om solen, der går et lille hanefjed hver dag, helt til sommeren. Alle lytter med store øjne.'; },
    Humor: function (n) { return n + ' laver en hanedans, der er så sjov, at selv den alvorlige kragemor griner. Snart danser hele skoven.'; },
    Nysgerrighed: function (n) { return n + ' tæller, hvor mange minutter senere solen går ned end ved nytår. &laquo;Næsten en hel time!&raquo; Alle jubler.'; }
  };

  // Venner fra sagaen, der kommer til Lysfesten. Historiens egne linjer i stedet for k.friendLines(), som er skrevet
  // til sagaen. Nusse er med hele vejen her og nævnes derfor ikke, og Moll kun, hvis I ikke har besøgt hende i dag.
  function venneLinjer() {
    var f = k.state.flags, o = [];
    if (f.mollLoefte && k.state.visited.indexOf('moll') < 0) o.push('Moll kommer med en kurv solkager. &laquo;I lovede mig en historie engang,&raquo; siger hun. &laquo;En fest er næsten lige så god.&raquo;');
    if (f.tutVen) o.push('Tut har vækket sig selv til festen og sidder pakket ind i et tæppe. &laquo;Jeg går i seng igen bagefter,&raquo; gaber han.');
    if (f.vindVen) o.push('Vinden blæser så blidt, at flammerne i islygterne kun blafrer en lille smule.');
    if (f.maaneVen) o.push('Månen står allerede på himlen og venter på sin tur. &laquo;Solen må gerne blive lidt længere,&raquo; siger den. &laquo;Jeg kan godt vente.&raquo;');
    return o;
  }

  var scenes = {
    hf5Start: {
      title: 'Lysfest i dag',
      text: function () {
        var t = ['Det er den sidste fredag i januar. Solen skinner på sneen, og Uffe sidder i vindueskarmen og kan ikke sidde stille. I aften er det Lysfest ved Lanternetræet!',
          'Så banker det på ruden. Det er nissen Nusse med glødende kinder. &laquo;Siden nytår er dagene blevet et hanefjed længere hver dag,&raquo; siger han. &laquo;Det skal fejres! Men der er stadig lidt at gøre, før solen går ned. Vil I hjælpe?&raquo;'];
        if (k.state.flags.nusseVen) t.push('Nusse smiler stort. &laquo;Godt, at det er jer. Så bliver det den bedste fest.&raquo;');
        return t;
      },
      ask: 'Hvad hører til en rigtig god fest?',
      choices: [{ label: 'Tag festtøj og vanter på, og gå med Nusse', to: 'hf5Hub' }, { label: 'Spørg Uffe, hvad et hanefjed egentlig er', to: 'hf5Hanefjed' }]
    },
    hf5Hanefjed: {
      title: 'Et hanefjed',
      text: ['&laquo;Et hanefjed er det skridt, en hane tager,&raquo; siger Uffe. &laquo;Det er et lille skridt. Efter nytår går solen ned lidt senere hver dag, et hanefjed ad gangen. Og når man har gået mange små skridt, er man kommet langt.&raquo;',
        '&laquo;Nu er det næsten en hel time lysere om eftermiddagen end ved nytår,&raquo; siger Nusse. Uffe plukker en lille fjer af sin vinge. &laquo;Tag den med. Den giver held, når noget bliver svært.&raquo;'],
      gainFeather: true,
      ask: 'Hvad har I lært ved at øve jer lidt hver dag?',
      choices: [{ label: 'Lad os gøre festen klar!', to: 'hf5Hub' }]
    },
    hf5Hub: {
      title: 'Før solen går ned',
      text: function () {
        var g = k.state.gnists, v = k.state.visited.length;
        if (v === 0) return ['Ved Lanternetræet hænger nytårsønskerne og glimter, fodderbrættet er fuldt af småfugle, og islygterne står på række i sneen. Men de er ikke tændt endnu.',
          '&laquo;Vi skal øve dansen, have lys i lygterne og have mad til gæsterne,&raquo; siger Nusse. &laquo;Hvor skal vi starte?&raquo;'];
        var a = 'Solen står lavere nu. Nusse løber frem og tilbage, og Uffe tæller gæster.';
        var b = g === 0 ? '&laquo;Vi har ikke nået noget endnu,&raquo; siger Nusse. &laquo;Skal vi hjælpe et sted mere, eller starte festen?&raquo;'
          : g === 1 ? '&laquo;Det går godt,&raquo; siger Nusse. &laquo;Vi kan nå lidt mere, hvis I vil. I bestemmer.&raquo;'
          : '&laquo;Det bliver en flot fest!&raquo; siger Nusse. &laquo;Men der er tid til lidt mere. I bestemmer.&raquo;';
        var left = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).length + (k.state.visited.indexOf('sang') < 0 ? 1 : 0);
        return [a, b + (left === 0 ? ' Nu er alt klar.' : '')];
      },
      ask: 'Hvad glæder I jer mest til ved festen?',
      dyn: function () {
        var c = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).map(function (p) { return { label: p.label, to: p.to }; });
        if (k.state.visited.indexOf('sang') < 0) c.push({ label: 'Hjælp Kra med at øve solsangen', to: 'hf5Sang', lock: function () { return k.lockTxt('Humor', 2); } });
        if (k.state.visited.length > 0) c.push({ label: 'Gå til Lanternetræet, og start Lysfesten', to: 'hf5Fest' });
        return c;
      }
    },
    hf5Dans: {
      title: 'Hanedansen', path: 'dans',
      text: ['På festpladsen øver musene og ræveungerne hanedansen. Man skal stå på ét ben som en hane og holde balancen, mens man tæller til ti. Så skal man gale, så solen kan høre det.',
        '&laquo;Vi kan ikke stå stille længe nok,&raquo; piber den mindste mus. &laquo;Vil I vise os, hvordan man gør?&raquo;'],
      ask: 'Hvor længe kan I stå på ét ben?',
      choices: [
        { label: 'Stå på ét ben som en hane, og tæl til ti', bevaeg: { goer: 'Stå på ét ben som en hane, og tæl sammen til ti. Når I når til ti, galer I højt: "Kykeliky!"', stat: 'Mod', target: 6, win: 'hf5DansOk', lose: 'hf5DansFejl' } },
        { label: 'Hold hinanden i vingerne og poterne, så ingen vælter', roll: { stat: 'Venlighed', target: 6, win: 'hf5DansOk', lose: 'hf5DansFejl' } },
        { label: 'Kig på en fast prik i sneen, mens I står', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf5DansOk', lose: 'hf5DansFejl' } }
      ]
    },
    hf5DansOk: {
      title: 'Kykeliky!', gain: true, gnist: FUND('gyldne', 'Hanedansen', '#F2C94C', 'Fjed'),
      text: ['Én, to, tre ... ti! Alle står på ét ben, og så galer de så højt, de kan: &laquo;KYKELIKY!&raquo; Selv den mindste mus står helt stille.',
        '&laquo;Nu kan vi dansen,&raquo; jubler ræveungerne. &laquo;Vi danser den for solen i aften!&raquo;'],
      ask: 'Hvilken dans ville I lave for solen?',
      next: 'hf5Hub'
    },
    hf5DansFejl: {
      title: 'Vakkeldansen',
      text: ['Én, to, tre ... og så vakler alle på én gang. PLUMP! Musene, ræveungerne og Nusse lander i sneen, med benene i vejret.',
        'Først er det stille. Så griner alle. &laquo;Det er en ny dans!&raquo; råber den mindste mus. &laquo;Vakkeldansen!&raquo; Den er ikke helt hanedansen, men den er meget sjov.'],
      ask: 'Er det i orden at vakle, når man prøver noget svært? Hvad gør man så?',
      next: 'hf5Hub'
    },
    hf5Lysorm: {
      title: 'De søvnige lysorme', path: 'lysorm',
      text: ['Under en bunke mos sover lysormene. Det er koldt, og de har krøllet sig sammen og slukket deres lys. &laquo;De skal lyse i islygterne i aften,&raquo; hvisker Nusse. &laquo;Men de vågner ikke, når det er så koldt.&raquo;',
        'Man skal vække dem blidt. Lysorme kan ikke lide at blive vækket med et ryk.'],
      ask: 'Hvordan kan I bedst lide at blive vækket?',
      choices: [
        { label: 'Syng en stille vågn-op-sang', roll: { stat: 'Venlighed', target: 6, win: 'hf5LysormOk', lose: 'hf5LysormFejl' } },
        { label: 'Pust varm luft på mosset, så de bliver lune', roll: { stat: 'List', target: 6, win: 'hf5LysormOk', lose: 'hf5LysormFejl' } },
        { label: 'Fortæl dem om islygterne, de skal bo i i aften', roll: { stat: 'Fantasi', target: 6, win: 'hf5LysormOk', lose: 'hf5LysormFejl' } }
      ]
    },
    hf5LysormOk: {
      title: 'Lysormene', gain: true, gnist: FUND('grønne', 'Lysormene', '#7FD6A0', 'Glød'),
      text: ['Den første lysorm strækker sig og blinker. Så den næste. Snart lyser hele mosbunken svagt grønt. &laquo;Er det fest?&raquo; spørger lysormene søvnigt.',
        '&laquo;Det er Lysfest,&raquo; siger Nusse. &laquo;Og I skal bo i de fineste islygter.&raquo; Lysormene kravler op på hans hue og lyser som små lamper.'],
      ask: 'Hvis I kunne lyse, hvilken farve ville I så lyse med?',
      next: 'hf5Hub'
    },
    hf5LysormFejl: {
      title: 'Fem minutter mere',
      text: ['&laquo;Fem minutter mere,&raquo; mumler lysormene og trækker mosset op over sig som en dyne. Så snorker de. Sno. Sno. Sno.',
        'Nusse holder sig for munden for ikke at grine. &laquo;Det siger jeg også om morgenen,&raquo; hvisker han. &laquo;Vi lader dem sove. Måske kommer de senere.&raquo;'],
      ask: 'Hvad siger I, når I ikke vil op om morgenen?',
      next: 'hf5Hub'
    },
    hf5Moll: {
      title: 'Molls solkager', path: 'moll',
      text: ['Moll står i sin hule med en stor bakke runde, gule kager. &laquo;Solkager,&raquo; siger hun stolt. &laquo;Én til hver gæst. Men bakken er tung, og stien ud er smal.&raquo;',
        'Kagerne er stablet højt, og de vipper en lille smule, når man rører ved bakken.'],
      ask: 'Hvilken kage ville I bage til en fest?',
      choices: [
        { label: 'Bær bakken helt roligt, skridt for skridt', roll: { stat: 'Mod', target: 6, win: 'hf5MollOk', lose: 'hf5MollFejl' } },
        { label: 'Del kagerne i to små stakke, så de ikke vipper', roll: { stat: 'List', target: 6, win: 'hf5MollOk', lose: 'hf5MollFejl' } },
        { label: 'Tæl kagerne undervejs, så I ved, at alle er med', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf5MollOk', lose: 'hf5MollFejl' } }
      ]
    },
    hf5MollOk: {
      title: 'Solkagerne', gain: true, gnist: FUND('gule', 'Solkagerne', '#E3B23C', 'Kage'),
      text: ['Til sidst står bakken trygt på bordet ved Lanternetræet, og ikke én kage er faldet ned. De dufter af honning og kanel.',
        '&laquo;Én til hver,&raquo; siger Moll. &laquo;Og én ekstra til den, der danser bedst.&raquo; Uffe retter sig straks op.'],
      ask: 'Hvem ville I give den ekstra kage til?',
      next: 'hf5Hub'
    },
    hf5MollFejl: {
      title: 'Kagerne triller',
      text: ['Den øverste kage vipper. Så den næste. Så triller tre solkager ned ad stien og ned i sneen som små, gule hjul.',
        'Musene løber efter dem og griner. Kagerne er lidt våde nu, men musene synes, de smager endnu bedre. &laquo;Jeg bager nogle nye til næste år,&raquo; siger Moll og ler.'],
      ask: 'Hvornår er noget gået galt på en sjov måde for jer?',
      next: 'hf5Hub'
    },
    hf5Sang: {
      title: 'Solsangen', path: 'sang',
      text: ['Kragen Kra sidder på en lav gren og øver solsangen til festen. &laquo;Kra-a-a, sol, kra-a-a!&raquo; Det lyder lidt som en dør, der knirker.',
        '&laquo;Jeg skal synge for hele skoven i aften,&raquo; siger Kra nervøst. &laquo;Men jeg kan ikke ramme tonerne.&raquo;'],
      ask: 'Hvad gør I, når I er nervøse for at skulle vise noget frem?',
      choices: [
        { label: 'Syng med, så Kra ikke synger alene', roll: { stat: 'Venlighed', target: 6, win: 'hf5SangOk', lose: 'hf5SangFejl' } },
        { label: 'Find på en ny sang, der passer til Kras stemme', roll: { stat: 'Fantasi', target: 6, win: 'hf5SangOk', lose: 'hf5SangFejl' } },
        { label: 'Lav en sjov kragesang, hvor knirk er tilladt', roll: { stat: 'Humor', target: 6, win: 'hf5SangOk', lose: 'hf5SangFejl' } }
      ]
    },
    hf5SangOk: {
      title: 'Solsangen', gain: true, gnist: FUND('sorte', 'Solsangen', '#3B3B46', 'Tone'),
      text: ['Kra synger igen, og denne gang synger I med. &laquo;Sol, sol, kom igen, et hanefjed, min ven!&raquo; Det lyder stadig lidt knirket, men det lyder glad.',
        '&laquo;Det er den bedste sang, jeg har sunget,&raquo; siger Kra og puster sig op. &laquo;I aften synger vi den alle sammen.&raquo;'],
      ask: 'Hvilken sang synger I allerhelst sammen?',
      next: 'hf5Hub'
    },
    hf5SangFejl: {
      title: 'Hikke-kragen',
      text: ['Kra synger og synger, og så får han hikke. &laquo;Sol-HIK, sol-HIK!&raquo; Nu kan han slet ikke stoppe.',
        'Uffe griner så meget, at han også får hikke. &laquo;Hu-HIK!&raquo; Til sidst sidder de begge og hikker i takt. &laquo;Det er også en slags sang,&raquo; siger Nusse.'],
      ask: 'Hvad gør I for at få hikken til at gå væk?',
      next: 'hf5Hub'
    },
    hf5Fest: {
      title: 'Lysfesten',
      text: function () {
        var g = k.state.gnists;
        var a = 'Ved Lanternetræet er hele skoven samlet. Solen hænger lavt over bakken og farver sneen lyserød. Uffe sætter en pind i sneen, hvor solen går ned i aften. Den står langt fra pinden fra nytårsdag.';
        var b = g >= 3 ? '&laquo;' + k.joinNames(k.gnistNames()) + '!&raquo; siger Nusse. &laquo;Alt er klar. Det bliver den bedste Lysfest.&raquo;'
          : g >= 1 ? '&laquo;Vi har ' + k.joinNames(k.gnistNames()) + ',&raquo; siger Nusse. &laquo;Så kan festen begynde.&raquo;'
          : '&laquo;Vi nåede ikke så meget,&raquo; siger Nusse lidt stille. Uffe lægger en vinge om ham. &laquo;Men alle er her. Det er det vigtigste ved en fest.&raquo;';
        return [a, b];
      },
      ask: 'Hvordan vil I fejre, at det bliver lysere?',
      dyn: function () {
        var c = [];
        if (k.state.gnists > 0) c.push({ label: 'Tænd islygterne, når solen går ned', to: 'hf5EndLys' });
        c.push({ label: 'Råb på alle skovens venner, så festen kan begynde', to: 'hf5EndVenner' });
        c.push({ label: 'Lad Uffe vise, hvor mange hanefjed solen er kommet', to: 'hf5EndHanefjed', lock: function () { return k.partyStat('Nysgerrighed') >= 3 || k.partyStat('Fantasi') >= 3 ? null : 'Kræver Nysgerrighed 3 eller Fantasi 3'; } });
        return c;
      }
    },
    hf5EndLys: {
      title: 'Lysfesten', end: true, all: true,
      text: function () {
        var t = ['Da solen går ned bag bakken, tænder I islygterne én efter én. Med ' + k.joinNames(k.gnistNames()) + ' bliver det en fest, ingen i skoven vil glemme.',
          'Islygterne lyser op i sneen, ønskerne glimter i Lanternetræet, og alle synger solsangen sammen. &laquo;Sol, sol, kom igen, et hanefjed, min ven!&raquo;'];
        t.push('&laquo;Hu-hu,&raquo; siger Uffe stille. &laquo;Om et halvt år er dagen så lang, at vi spiser aftensmad i solskin.&raquo; Nusse smiler. &laquo;Så holder vi fest igen.&raquo;');
        return t;
      },
      ask: 'Hvad var det bedste ved hele januar i Lanterneskoven?'
    },
    hf5EndVenner: {
      title: 'Hele skoven fejrer', end: true, all: true,
      text: function () {
        var fl = venneLinjer();
        var a = 'I råber ud over skoven: &laquo;Lysfesten begynder!&raquo; Fra alle sider kommer dyrene med små lanterner og islygter.';
        var slut = 'Ræven og ræveungerne, musene, egernet, rødhalsen og kragen Kra stiller sig i en stor ring om Lanternetræet. Da solen går ned, tænder alle deres lys på én gang. Hele skoven skinner.';
        var t = fl.length ? [a, fl.join(' '), slut] : [a, slut];
        t.push('&laquo;Det er den første Lysfest, men ikke den sidste,&raquo; siger Nusse glad. &laquo;Næste januar gør vi det igen.&raquo;');
        return t;
      },
      ask: function () { return venneLinjer().length ? 'Hvem var I gladest for at se til festen?' : 'Hvem ville I invitere til en Lysfest?'; }
    },
    hf5EndHanefjed: {
      title: 'Mange hanefjed', end: true, all: true,
      text: function () {
        var t = ['Uffe viser jer de to pinde i sneen: én fra nytårsdag og én fra i dag. Imellem dem er der mange små skridt. &laquo;Lad os tælle dem,&raquo; siger han.',
          'I går fra den ene pind til den anden med bittesmå hanefjed og tæller højt. Hele skoven tæller med. Da I når frem, går solen ned, og alle jubler.'];
        if (k.state.gnists > 0) t.push('Så tænder I islygterne, og ' + k.joinNames(k.gnistNames()) + ' gør festen færdig.');
        t.push('&laquo;Små skridt hver dag,&raquo; siger Uffe. &laquo;Sådan kommer solen hjem. Og sådan lærer man det meste.&raquo;');
        return t;
      },
      ask: 'Hvad vil I øve jer på, et lille skridt ad gangen?'
    },
    hf5EndMester: {
      title: 'Mesterens Lysfest', end: true, all: true,
      text: function () {
        var m = k.state.mester || { name: 'Jeres helt', stat: 'Mod' };
        var how = MESTER_TXT[m.stat] || MESTER_TXT.Mod;
        return [how(k.esc(m.name)), 'Da solen går ned, tænder alle islygterne, og Lanternetræet skinner over den hvide skov. &laquo;Det er den bedste Lysfest,&raquo; siger Nusse. &laquo;Og dagene bliver ved med at blive længere.&raquo;'];
      },
      ask: 'Hvad er I blevet rigtig gode til? Hvordan lærte I det?'
    }
  };

  var magi = {
    hf5Dans: {
      gnist: { l: 'Skab en gnist, der svæver stille, så alle kan kigge på den', to: 'hf5DansOk' },
      dyr: { l: 'Bed en hane lære dyrene at stå på ét ben', to: 'hf5DansOk' },
      syn: { l: 'Se, hvordan man holder balancen helt stille', to: 'hf5DansOk' },
      latter: { l: 'Strø latterstøv, så alle får lyst til at danse', to: 'hf5DansOk' },
      skift: { l: 'Bliv til en hejre, og vis, hvordan man står på ét ben', to: 'hf5DansOk' }
    },
    hf5Lysorm: {
      gnist: { l: 'Skab en varm gnist, der vækker lysormene', to: 'hf5LysormOk' },
      dyr: { l: 'Hvisk til lysormene på lysormesprog', to: 'hf5LysormOk' },
      syn: { l: 'Se, hvilken lysorm der næsten er vågen', to: 'hf5LysormOk' },
      latter: { l: 'Strø latterstøv, så lysormene fniser sig vågne', to: 'hf5LysormOk' },
      skift: { l: 'Bliv til en lysorm, og lys først, så de andre følger med', to: 'hf5LysormOk' }
    },
    hf5Moll: {
      gnist: { l: 'Skab en gnist, der holder kagerne på plads', to: 'hf5MollOk' },
      dyr: { l: 'Bed musene bære én kage hver', to: 'hf5MollOk' },
      syn: { l: 'Se, hvor stien er jævnest', to: 'hf5MollOk' },
      latter: { l: 'Strø latterstøv, så kagerne holder sig stille af grin', to: 'hf5MollOk' },
      skift: { l: 'Bliv til en bjørn, og bær hele bakken med de store poter', to: 'hf5MollOk' }
    },
    hf5Sang: {
      gnist: { l: 'Skab en gnist, der synger den rigtige tone', to: 'hf5SangOk' },
      dyr: { l: 'Bed en solsort lære Kra tonerne', to: 'hf5SangOk' },
      syn: { l: 'Se, at Kra synger bedst, når han ikke er nervøs', to: 'hf5SangOk' },
      latter: { l: 'Strø latterstøv, så Kra glemmer at være nervøs', to: 'hf5SangOk' },
      skift: { l: 'Bliv til en krage, og syng med i Kras sang', to: 'hf5SangOk' }
    },
    hf5Hub: {
      syn: { l: 'Se kragen Kra, der øver solsangen', to: 'hf5Sang', show: function () { return k.state.visited.indexOf('sang') < 0 && !!k.lockTxt('Humor', 2); } }
    },
    hf5Fest: {
      gnist: { l: 'Skab et ekstra lys til festen', to: 'hf5Fest', eff: function (h) { k.state.gnists++; k.state.gnistList.push({ key: 'magi_' + h.id + '_' + k.state.gnists, c: 'magiske', def: k.gen(h.name) + ' festlys', col: '#F2C94C', ph: 'Lys', name: '' }); } },
      dyr: { l: 'Kald alle skovens dyr til festen', to: 'hf5EndVenner' },
      latter: { l: 'Strø latterstøv, så alle begynder at gå med hanefjed', to: 'hf5EndHanefjed' },
      skift: { l: 'Bliv til en hane, og gal festen i gang', to: 'hf5EndVenner' }
    }
  };

  /* Mester-valg: når en helt har 5 i et træk, åbner der sig et ekstra valg i scenen (uden terning). */
  var mester = {
    hf5Dans: [
      { stat: 'Mod', l: 'Stå forrest på ét ben, så alle kan se, hvordan man gør', to: 'hf5DansOk', n: function (n) { return n + ' står forrest på ét ben, helt roligt, og alle dyrene gør det samme.'; } }
    ],
    hf5Lysorm: [
      { stat: 'Venlighed', l: 'Læg en vante over mosset, så lysormene bliver lune', to: 'hf5LysormOk', n: function (n) { return n + ' lægger sin varme vante over mosset. Lidt efter lyser det grønt under vanten.'; } }
    ],
    hf5Moll: [
      { stat: 'List', l: 'Læg kagerne i en ring, så bakken ikke vipper', to: 'hf5MollOk', n: function (n) { return n + ' lægger kagerne i en flad ring på bakken, så intet vipper.'; } },
      { stat: 'Nysgerrighed', l: 'Find den korteste og jævneste vej til træet', to: 'hf5MollOk', n: function (n) { return n + ' finder den jævne vej langs stenene, hvor ingen kage kan vippe.'; } }
    ],
    hf5Sang: [
      { stat: 'Humor', l: 'Syng solsangen så knirket, at Kra lyder som en stjerne', to: 'hf5SangOk', n: function (n) { return n + ' synger endnu mere knirket end Kra. Kra griner og synger med, og nu lyder han som en stjerne.'; } }
    ],
    hf5Fest: []
  };
  k.stats.forEach(function (t) {
    mester.hf5Fest.push({ stat: t[0], l: 'Brug mester-trækket ' + t[0] + ' til at åbne Lysfesten', to: 'hf5EndMester', eff: function (h, stat) { k.state.mester = { name: h.name, stat: stat }; } });
  });

  /* Billeder til scenerne, tegnet med delene i art/dele.js (LK.art.scene). Koordinater i en ramme på 400 x 250. */
  var driver = function (a, b) { return [{ navn: 'snedrive', x: a, y: 238 }, { navn: 'snedrive', x: b, y: 242, skala: 1.2 }]; };
  var FUNDET = function (x, y, farve, s) { return { navn: 'gnist', x: x, y: y, skala: s || 1, taendt: true, farve: farve }; };
  var LYGTE = function (x, y, s) { return { navn: 'lanterne', x: x, y: y, skala: s || 1.2, taendt: true }; };
  var NU = function (x, y, h, s) { return { navn: 'nusse', x: x, y: y, skala: s || 0.75, humoer: h }; };
  var UF = function (x, y, h, s) { return { navn: 'uffe', x: x, y: y, skala: s || 0.7, humoer: h }; };
  var KRA = function (x, y, h, s) { return { navn: 'krage', x: x, y: y, skala: s || 0.6, humoer: h }; };
  var billeder = {
    hf5Start: { sted: 'vindue', himmel: 'dag', alt: 'Uffe kan ikke sidde stille, og udenfor står Nusse med glødende kinder.',
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'glad' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'glad' }] },
    hf5Hanefjed: { sted: 'vindue', himmel: 'dag', alt: 'Uffe forklarer, hvad et hanefjed er.',
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'rolig' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'glad' }] },
    hf5Hub: { sted: 'slukkettrae', himmel: 'dag', alt: 'Ved Lanternetræet står islygterne på række, og fodderbrættet er fuldt af fugle.',
      ting: [LYGTE(150, 220, 1), LYGTE(250, 220, 1), { navn: 'fugleflok', x: 200, y: 50, skala: 0.5, antal: 5 }, { navn: 'snedrive', x: 350, y: 240 }],
      figurer: [NU(70, 196, 'glad', 0.7), UF(288, 98, 'rolig', 0.55)] },
    hf5Dans: { sted: 'festplads', himmel: 'dag', alt: 'Musene og ræveungerne øver hanedansen på festpladsen.',
      ting: driver(60, 350),
      figurer: [{ navn: 'mus', x: 130, y: 200, skala: 0.6, humoer: 'overrasket' }, { navn: 'raev', x: 220, y: 194, skala: 0.55, humoer: 'glad' }, NU(320, 196, 'rolig', 0.65)] },
    hf5DansOk: { sted: 'festplads', himmel: 'dag', alt: 'Alle står på ét ben og galer kykeliky.',
      ting: driver(60, 350).concat([FUNDET(200, 110, 'guld')]),
      figurer: [{ navn: 'mus', x: 110, y: 200, skala: 0.6, humoer: 'glad' }, { navn: 'raev', x: 270, y: 194, skala: 0.55, humoer: 'glad' }, NU(340, 196, 'glad', 0.6)] },
    hf5DansFejl: { sted: 'festplads', himmel: 'dag', alt: 'Alle er væltet i sneen og griner af vakkeldansen.',
      ting: [{ navn: 'snedrive', x: 200, y: 244, skala: 1.6 }],
      figurer: [{ navn: 'mus', x: 110, y: 204, skala: 0.6, humoer: 'glad' }, { navn: 'raev', x: 300, y: 196, skala: 0.55, humoer: 'glad' }] },
    hf5Lysorm: { sted: 'skovsti', himmel: 'dag', alt: 'Under en bunke mos sover lysormene med slukket lys.',
      ting: driver(80, 340),
      figurer: [{ navn: 'lysorm', x: 200, y: 214, skala: 0.7, humoer: 'rolig' }, NU(110, 194, 'rolig', 0.7)] },
    hf5LysormOk: { sted: 'skovsti', himmel: 'skumring', alt: 'Lysormene lyser grønt og sidder på Nusses hue.',
      ting: driver(80, 340).concat([FUNDET(260, 130, '#7FD6A0')]),
      figurer: [{ navn: 'lysorm', x: 200, y: 214, skala: 0.7, humoer: 'glad' }, NU(110, 194, 'glad', 0.7)] },
    hf5LysormFejl: { sted: 'skovsti', himmel: 'dag', alt: 'Lysormene sover videre under mosset, og Nusse holder sig for munden.',
      ting: driver(80, 340),
      figurer: [{ navn: 'lysorm', x: 200, y: 214, skala: 0.7, humoer: 'rolig' }, NU(110, 194, 'glad', 0.7)] },
    hf5Moll: { sted: 'hule', himmel: 'dag', alt: 'Moll står stolt med en stor bakke runde, gule solkager.',
      ting: [FUNDET(290, 160, '#E3B23C', 0.8)],
      figurer: [{ navn: 'moll', x: 200, y: 192, humoer: 'glad' }, UF(330, 186, 'overrasket', 0.6)] },
    hf5MollOk: { sted: 'hule', himmel: 'dag', alt: 'Solkagerne er kommet sikkert frem og dufter af honning.',
      ting: [FUNDET(290, 130, '#E3B23C')],
      figurer: [{ navn: 'moll', x: 200, y: 192, humoer: 'glad' }, NU(330, 194, 'glad', 0.65)] },
    hf5MollFejl: { sted: 'hule', himmel: 'dag', alt: 'Tre solkager triller ned ad stien, og musene løber efter dem.',
      ting: [FUNDET(300, 220, '#E3B23C', 0.6)],
      figurer: [{ navn: 'moll', x: 170, y: 192, humoer: 'glad' }, { navn: 'mus', x: 280, y: 206, skala: 0.55, humoer: 'glad' }] },
    hf5Sang: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kra sidder på grenen og øver solsangen nervøst.',
      ting: driver(80, 340),
      figurer: [KRA(288, 100, 'bekymret', 0.55), NU(110, 196, 'rolig', 0.7)] },
    hf5SangOk: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kra synger solsangen glad, og Nusse synger med.',
      ting: driver(80, 340).concat([FUNDET(200, 120, '#3B3B46')]),
      figurer: [KRA(288, 100, 'glad', 0.55), NU(110, 196, 'glad', 0.7)] },
    hf5SangFejl: { sted: 'slukkettrae', himmel: 'dag', alt: 'Kra og Uffe sidder og hikker i takt.',
      ting: driver(80, 340),
      figurer: [KRA(288, 100, 'overrasket', 0.55), UF(120, 186, 'glad', 0.65)] },
    hf5Fest: { sted: 'slukkettrae', himmel: 'skumring', alt: 'Hele skoven er samlet ved Lanternetræet, og solen hænger lavt over bakken.',
      ting: [LYGTE(150, 220, 1), LYGTE(250, 220, 1), { navn: 'snedrive', x: 350, y: 240 }],
      figurer: [NU(70, 196, 'glad', 0.7), UF(288, 98, 'glad', 0.55)] },
    hf5EndLys: { sted: 'lanternetrae', himmel: 'aften', alt: 'Islygterne lyser i sneen, og Lanternetræet skinner til Lysfesten.',
      ting: [LYGTE(120, 216), LYGTE(200, 222, 1.4), LYGTE(280, 216)],
      figurer: [NU(50, 196, 'glad', 0.6), UF(350, 186, 'glad', 0.55)] },
    hf5EndVenner: { sted: 'festplads', himmel: 'aften', alt: 'Hele skoven står i en ring med lys til Lysfesten.',
      ting: [LYGTE(170, 222, 1), LYGTE(230, 222, 1)],
      figurer: [{ navn: 'raev', x: 60, y: 190, skala: 0.65 }, { navn: 'mus', x: 115, y: 206, skala: 0.5 }, NU(300, 196, 'glad', 0.65), KRA(355, 198, 'glad', 0.5)] },
    hf5EndHanefjed: { sted: 'lanternetrae', himmel: 'aften', alt: 'Uffe og Nusse tæller hanefjed mellem to pinde i sneen.',
      ting: [LYGTE(200, 222, 1.2), { navn: 'snedrive', x: 350, y: 240 }],
      figurer: [NU(110, 196, 'glad', 0.7), UF(290, 186, 'glad', 0.65)] },
    hf5EndMester: { sted: 'lanternetrae', himmel: 'aften', alt: 'Lanternetræet skinner over den hvide skov til Lysfesten.',
      ting: [LYGTE(120, 216), LYGTE(200, 222, 1.4), LYGTE(280, 216)],
      figurer: [NU(50, 196, 'glad', 0.6), UF(350, 186, 'glad', 0.55)] }
  };

  return {
    id: '2027-01-hanefjed-5', type: 'maaned', udgives: '2027-01-29',
    serie: { id: '2027-01-hanefjed', titel: 'Solens hanefjed' }, kapitel: 5, kapitler: 5,
    start: 'hf5Start', title: 'Lysfesten', tag: 'Januar',
    blurb: 'Siden nytår er dagene blevet mange hanefjed længere. I aften holder hele skoven Lysfest ved Lanternetræet.',
    scenes: scenes, magi: magi, mester: mester, billeder: billeder
  };
});
