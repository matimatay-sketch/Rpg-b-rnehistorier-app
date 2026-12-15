// Månedens historier, januar 2027: Solens hanefjed, kapitel 2 af 5: Fuglenes fodderbræt. Historiefil: registrerer sig med LK.addStory og får kit-hjælperne som k.
// Et kapitel står for sig selv. Det må læse vennerne fra sagaen, men sætter aldrig venne-flag.
// Det er koldt, og småfuglene er sultne. I samler et tag, frø, bær og solsikkekerner og bygger et fodderbræt ved
// Lanternetræet, så fuglene klarer vinteren og kan komme til Lysfesten den sidste fredag i januar.
LK.addStory(function (k) {
  var PATHS = [
    { id: 'egern', to: 'hf2Egern', label: 'Gå hen til egernet, der har bygget et nyt hus' },
    { id: 'moll', to: 'hf2Moll', label: 'Bank på hos Moll, der har et stort frøforråd' },
    { id: 'rodhals', to: 'hf2Rodhals', label: 'Gå hen til den lille rødhals, der sidder helt pustet op' }
  ];
  // Det, I finder til fodderbrættet, er en gnist med sit eget navn.
  var FUND = function (c, def, col, ph) { return { c: c, def: def, col: col, ph: ph }; };

  var MESTER_TXT = {
    Mod: function (n) { return n + ' bærer det tunge bræt helt hen til Lanternetræet og holder det, mens Nusse binder det fast på den laveste gren. Det sidder helt fast.'; },
    List: function (n) { return n + ' hænger fodderbrættet i en snor, så det svinger lidt. &laquo;Så kan ingen kat nå det,&raquo; siger ' + n + '. Fuglene synes, det er det bedste fodderbræt i verden.'; },
    Venlighed: function (n) { return n + ' laver en lille plads til den mindste mejse, helt for sig selv, så hun også kan spise i fred.'; },
    Fantasi: function (n) { return n + ' tegner små fugle i sneen rundt om træet. &laquo;Så kan de se, at de er velkomne,&raquo; siger ' + n + ', og fuglene kommer straks.'; },
    Humor: function (n) { return n + ' fløjter som en lille fugl, der har fået hikke. Fuglene bliver så nysgerrige, at de kommer flyvende for at se, hvem det er.'; },
    Nysgerrighed: function (n) { return n + ' finder ud af, hvor solen skinner længst på træet, og sætter fodderbrættet dér, hvor fuglene kan sidde i solen og spise.'; }
  };

  // Venner fra sagaen, der kommer til fodderbrættet. Historiens egne linjer i stedet for k.friendLines(), som er skrevet
  // til sagaen. Nusse er med hele vejen her og nævnes derfor ikke, og Moll kun, hvis I ikke har besøgt hende i dag.
  function venneLinjer() {
    var f = k.state.flags, o = [];
    if (f.mollLoefte && k.state.visited.indexOf('moll') < 0) o.push('Moll kommer med en lille pose frø under armen. &laquo;Jeg hørte, at der skulle bygges,&raquo; siger hun.');
    if (f.tutVen) o.push('Tut kommer med en hue fuld af tørrede bær. &laquo;Jeg kan ikke spise dem selv,&raquo; gaber han. &laquo;Jeg skal bare sove videre.&raquo;');
    if (f.vindVen) o.push('Vinden blæser sneen væk fra brættet, så frøene ligger tørre.');
    if (f.maaneVen) o.push('Månen står bleg på himlen og lyser på træet, så fuglene kan finde det.');
    return o;
  }

  var scenes = {
    hf2Start: {
      title: 'Pik, pik',
      text: function () {
        var t = ['Det er en kold morgen i Lanterneskoven. Ruden er fuld af isblomster, og Uffe sidder i vindueskarmen pakket ind i sine fjer. Pik, pik, siger det på ruden. Det er en lille fugl, der kigger ind med store øjne.',
          'Lige efter kommer nissen Nusse med sin kælk. &laquo;Småfuglene fryser, og alle frøene er dækket af sne,&raquo; siger han. &laquo;Vil I hjælpe mig med at bygge et fodderbræt ved Lanternetræet? Så kan fuglene også komme til Lysfesten den sidste fredag i januar.&raquo;'];
        if (k.state.flags.nusseVen) t.push('Nusse vinker. &laquo;Det er jer! Så bliver det et godt fodderbræt.&raquo;');
        return t;
      },
      ask: 'Hvordan tror I, det er at være en lille fugl, når det er koldt?',
      choices: [{ label: 'Tag varmt tøj på, og gå med Nusse', to: 'hf2Hub' }, { label: 'Spørg Nusse, hvad et fodderbræt skal have', to: 'hf2Liste' }]
    },
    hf2Liste: {
      title: 'Hvad skal der til?',
      text: ['&laquo;Et godt fodderbræt skal have et tag, så sneen ikke dækker maden,&raquo; siger Nusse og tæller på fingrene. &laquo;Og frø og bær. Og noget fedt, så fuglene holder varmen.&raquo;',
        'Uffe nikker. &laquo;Og så skal det hænge, hvor solen kommer. Den er allerede et par hanefjed længere om dagen, siden nytår.&raquo; Han plukker en lille fjer af sin vinge. &laquo;Tag den med. Den giver held, når noget bliver svært.&raquo;'],
      gainFeather: true,
      ask: 'Hvad tror I, fugle allerhelst vil spise?',
      choices: [{ label: 'Lad os finde det hele!', to: 'hf2Hub' }]
    },
    hf2Hub: {
      title: 'Den kolde skov',
      text: function () {
        var g = k.state.gnists, v = k.state.visited.length;
        if (v === 0) return ['Sneen knirker under jeres støvler, og jeres ånde laver små skyer. Højt oppe flyver en flok småfugle rundt og leder efter mad.',
          '&laquo;Lad os se, hvad vi kan finde til brættet,&raquo; siger Nusse og trækker sin tomme kælk efter sig.'];
        var a = 'I går videre gennem den kolde skov. Nusse trækker kælken, og Uffe flyver foran.';
        var b = g === 0 ? '&laquo;Kælken er stadig tom,&raquo; siger Nusse. &laquo;Skal vi lede mere, eller gå til Lanternetræet?&raquo;'
          : g === 1 ? '&laquo;Der ligger noget på kælken nu,&raquo; siger Nusse. &laquo;Men lidt mere ville være godt. I bestemmer.&raquo;'
          : '&laquo;Kælken er ved at være fuld!&raquo; siger Nusse. &laquo;Men jo mere, jo bedre. I bestemmer.&raquo;';
        var left = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).length + (k.state.visited.indexOf('krage') < 0 ? 1 : 0);
        return [a, b + (left === 0 ? ' Der er ikke flere steder at lede.' : '')];
      },
      ask: 'Hvordan kan man hjælpe dyrene om vinteren?',
      dyn: function () {
        var c = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).map(function (p) { return { label: p.label, to: p.to }; });
        if (k.state.visited.indexOf('krage') < 0) c.push({ label: 'Find ud af, hvad kragen Kra gemmer i sneen', to: 'hf2Krage', lock: function () { return k.lockTxt('Nysgerrighed', 2); } });
        if (k.state.visited.length > 0) c.push({ label: 'Gå til Lanternetræet, og byg fodderbrættet', to: 'hf2Trae' });
        return c;
      }
    },
    hf2Egern: {
      title: 'Egernets gamle tag', path: 'egern',
      text: ['Egernet har bygget et nyt hus højt oppe i en gran. Det løber op og ned og op og ned, og det snakker hele tiden. &laquo;Det gamle tag? Det må I gerne få! Jeg smider det ned!&raquo;',
        'Men egernet har så travlt, at det ikke kigger, hvor det smider. Taget kan lande hvor som helst, også midt i den dybe sne.'],
      ask: 'Hvordan griber man noget, der falder ned?',
      choices: [
        { label: 'Stil jer klar, og grib taget', roll: { stat: 'Mod', target: 6, win: 'hf2EgernOk', lose: 'hf2EgernFejl' } },
        { label: 'Hold Nusses kælk frem som en stor kurv', roll: { stat: 'List', target: 6, win: 'hf2EgernOk', lose: 'hf2EgernFejl' } },
        { label: 'Bed egernet sige "nu!", lige før det smider', roll: { stat: 'Venlighed', target: 6, win: 'hf2EgernOk', lose: 'hf2EgernFejl' } }
      ]
    },
    hf2EgernOk: {
      title: 'Taget', gain: true, gnist: FUND('brune', 'Taget', '#8A5A2B', 'Bræt'),
      text: ['Taget kommer dalende ned, og I får det lige i favnen. Det er et lille, skråt tag af bark, med en kant af mos. Det er præcis stort nok til et fodderbræt.',
        '&laquo;Godt grebet!&raquo; råber egernet oppefra. Nusse lægger taget på kælken. &laquo;Nu bliver maden ikke våd,&raquo; siger han.'],
      ask: 'Hvad ville I bygge, hvis I havde et lille tag?',
      next: 'hf2Hub'
    },
    hf2EgernFejl: {
      title: 'Puf i sneen',
      text: ['Taget flyver forbi, lige forbi jeres hænder, og lander PUF dybt nede i en snedrive. Kun et lille hjørne af mos stikker op.',
        'Egernet holder sig for munden. &laquo;Undskyld! Jeg tager det op til foråret,&raquo; siger det og løber op igen. Nusse griner. &laquo;Så finder vi noget andet at sætte over maden.&raquo;'],
      ask: 'Hvad gør I, når noget ikke går, som I havde tænkt?',
      next: 'hf2Hub'
    },
    hf2Moll: {
      title: 'Molls frøforråd', path: 'moll',
      text: ['Moll har et stort frøforråd i sin hule. Men i nat væltede alle krukkerne, og nu er alle frøene blandet sammen i én stor bunke: solsikke, hirse, korn, og nogle små sten.',
        '&laquo;I må gerne få en skål frø til fuglene,&raquo; siger Moll. &laquo;Men stenene skal ud. Fugle kan ikke spise sten.&raquo;'],
      ask: 'Hvordan sorterer I ting derhjemme, når de er blandet sammen?',
      choices: [
        { label: 'Kig godt efter, og tag stenene ud én ad gangen', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf2MollOk', lose: 'hf2MollFejl' } },
        { label: 'Ryst frøene gennem Molls si', roll: { stat: 'List', target: 6, win: 'hf2MollOk', lose: 'hf2MollFejl' } },
        { label: 'Lav sorteringen til en leg om, hvem der finder flest sten', roll: { stat: 'Humor', target: 6, win: 'hf2MollOk', lose: 'hf2MollFejl' } }
      ]
    },
    hf2MollOk: {
      title: 'Frøene', gain: true, gnist: FUND('gule', 'Frøene', '#E3B23C', 'Kerne'),
      text: ['Til sidst er alle stenene ude, og frøene ligger i en fin, gylden bunke. Moll hælder en stor skål op til fuglene.',
        '&laquo;Og stenene gemmer jeg,&raquo; siger hun og putter dem i lommen. &laquo;De er gode at tælle med, når jeg ikke kan sove.&raquo;'],
      ask: 'Hvad tæller I, når I ikke kan sove?',
      next: 'hf2Hub'
    },
    hf2MollFejl: {
      title: 'Atju-frø',
      text: ['I sorterer og sorterer, men så kommer noget frøstøv op i Molls næse. &laquo;ATJU!&raquo; Frøene flyver op i luften og drysser ned over hele hulen, i hendes bøger og i jeres huer.',
        'Moll griner, så brillerne hopper. &laquo;Så må jeg feje i aften. Men jeres huer er fulde af frø nu.&raquo; Uffe kigger på jer. &laquo;Det må fuglene gerne få, men det er ikke nok til et helt fodderbræt.&raquo;'],
      ask: 'Hvornår har I sidst grinet af et uheld?',
      next: 'hf2Hub'
    },
    hf2Rodhals: {
      title: 'Den lille rødhals', path: 'rodhals',
      text: ['På en lav gren sidder en lille rødhals og har pustet sig op, så hun ligner en rund kugle med et rødt bryst. Hun ryster lidt.',
        '&laquo;Jeg ved, hvor de sødeste rønnebær hænger,&raquo; hvisker hun. &laquo;Men de store dyr skræmmer mig. Kom helt stille, hvis I vil høre det.&raquo;'],
      ask: 'Hvordan kommer man tæt på et lille dyr uden at skræmme det?',
      choices: [
        { label: 'Gør jer så små som en mus, og kom helt stille', bevaeg: { goer: 'Gør jer så små som en mus. Kryb langsomt fra den ene ende af stuen til den anden, helt uden en lyd.', stat: 'List', target: 6, win: 'hf2RodhalsOk', lose: 'hf2RodhalsFejl' } },
        { label: 'Sæt jer helt stille, og vent, til hun selv kommer', roll: { stat: 'Venlighed', target: 6, win: 'hf2RodhalsOk', lose: 'hf2RodhalsFejl' } },
        { label: 'Hvisk som et lille fuglepip, så hun ikke bliver bange', roll: { stat: 'Fantasi', target: 6, win: 'hf2RodhalsOk', lose: 'hf2RodhalsFejl' } }
      ]
    },
    hf2RodhalsOk: {
      title: 'Rønnebærrene', gain: true, gnist: FUND('røde', 'Rønnebærrene', '#E0525A', 'Bær'),
      text: ['Rødhalsen hopper helt tæt på. &laquo;Bag den store sten ved bækken,&raquo; hvisker hun. &laquo;Under sneen hænger der en hel busk.&raquo;',
        'Og det gør der. Røde, blanke rønnebær, så mange at Nusse kan fylde en hel hue. Rødhalsen spiser det første bær lige ud af hånden. &laquo;Tak,&raquo; pipper hun.'],
      ask: 'Hvordan tror I, det føles, når et lille dyr tør komme helt tæt på?',
      next: 'hf2Hub'
    },
    hf2RodhalsFejl: {
      title: 'Op på en højere gren',
      text: ['Knirk! Sneen knirker under en støvle, og rødhalsen flagrer op på en højere gren. &laquo;Det var ikke farligt,&raquo; pipper hun deroppefra. &laquo;Jeg blev bare lidt forskrækket.&raquo;',
        'Hun bliver siddende deroppe og pudser fjerene. &laquo;Jeg kommer til fodderbrættet senere,&raquo; siger hun. Nusse vinker op til hende. &laquo;Så finder vi noget andet godt.&raquo;'],
      ask: 'Er det i orden at vakle, når man prøver at være helt stille? Hvad gør man så?',
      next: 'hf2Hub'
    },
    hf2Krage: {
      title: 'Kras skat', path: 'krage',
      text: ['Kragen Kra hopper rundt i sneen og kigger sig over skulderen. Han graver et hul, putter noget i, og dækker det til. Så graver han det op igen og flytter det.',
        '&laquo;Det er solsikkekerner,&raquo; hvisker Uffe. &laquo;Kra har fundet en hel pose. Fuglene ville elske dem. Men Kra gemmer alt.&raquo;'],
      ask: 'Hvorfor tror I, det kan være svært at dele noget, man holder af?',
      choices: [
        { label: 'Spørg Kra, om han vil være fodderbrættets chef', roll: { stat: 'Fantasi', target: 6, win: 'hf2KrageOk', lose: 'hf2KrageFejl' } },
        { label: 'Fortæl Kra, hvor glade småfuglene bliver', roll: { stat: 'Venlighed', target: 6, win: 'hf2KrageOk', lose: 'hf2KrageFejl' } },
        { label: 'Byd Kra en blank knap for en håndfuld kerner', roll: { stat: 'List', target: 6, win: 'hf2KrageOk', lose: 'hf2KrageFejl' } }
      ]
    },
    hf2KrageOk: {
      title: 'Solsikkekernerne', gain: true, gnist: FUND('sorte', 'Solsikkekernerne', '#3B3B46', 'Kerne'),
      text: ['Kra tænker sig længe om. Så graver han posen op og lægger den på Nusses kælk. &laquo;Kra. Men jeg vil sidde på taget af fodderbrættet,&raquo; siger han. &laquo;Og sige, hvem der er næste.&raquo;',
        '&laquo;Det er en aftale,&raquo; siger Nusse. Kra puster sig op og ser meget vigtig ud.'],
      ask: 'Hvad ville I være chef for, hvis I måtte vælge?',
      next: 'hf2Hub'
    },
    hf2KrageFejl: {
      title: 'Hvor var det nu?',
      text: ['Kra bliver så forvirret af at tænke over det, at han glemmer, hvor han lige gravede posen ned. Han graver her. Og dér. Og dér.',
        'Snart er der små huller over hele sneen, men ingen pose. &laquo;Kra! Den kommer frem til foråret,&raquo; siger han og griner af sig selv. &laquo;Så får fuglene den dér.&raquo;'],
      ask: 'Har I nogensinde gemt noget så godt, at I ikke kunne finde det igen?',
      next: 'hf2Hub'
    },
    hf2Trae: {
      title: 'Ved Lanternetræet',
      text: function () {
        var g = k.state.gnists;
        var a = 'I kommer frem til Lanternetræet. Solen står lavt og skinner på stammen. Oppe i grenene sidder småfuglene og kigger ned på jer.';
        var b = g >= 3 ? '&laquo;' + k.joinNames(k.gnistNames()) + '!&raquo; siger Nusse og kigger på kælken. &laquo;Det bliver det fineste fodderbræt i hele skoven.&raquo;'
          : g >= 1 ? '&laquo;Vi har ' + k.joinNames(k.gnistNames()) + ',&raquo; siger Nusse. &laquo;Det er en god begyndelse.&raquo;'
          : '&laquo;Kælken er tom,&raquo; siger Nusse lidt stille. Uffe lægger en vinge om ham. &laquo;Men vi har hinanden. Og skoven har mange venner.&raquo;';
        return [a, b];
      },
      ask: 'Hvor ville I sætte fodderbrættet, så fuglene kan lide det?',
      dyn: function () {
        var c = [];
        if (k.state.gnists > 0) c.push({ label: 'Byg fodderbrættet af det, I har fundet', to: 'hf2EndBraet' });
        c.push({ label: 'Råb på skovens venner, så de kan hjælpe', to: 'hf2EndVenner' });
        c.push({ label: 'Lad Uffe lokke fuglene med sit bedste fuglefløjt', to: 'hf2EndFloejt', lock: function () { return k.partyStat('Humor') >= 3 || k.partyStat('Fantasi') >= 3 ? null : 'Kræver Humor 3 eller Fantasi 3'; } });
        return c;
      }
    },
    hf2EndBraet: {
      title: 'Fodderbrættet', end: true, all: true,
      text: function () {
        var t = ['I bygger fodderbrættet af ' + k.joinNames(k.gnistNames()) + ', og Nusse binder det fast på den laveste gren. Det er lidt skævt, men det holder.',
          'Først kommer én mejse. Så to. Så en hel flok, der pipper og spiser og pipper igen. &laquo;Hu-hu! Det er fugle-restaurant,&raquo; siger Uffe.'];
        t.push('&laquo;Om tre fredage holder vi Lysfest her,&raquo; siger Nusse. &laquo;Så har fuglene noget at spise imens.&raquo;');
        return t;
      },
      ask: 'Hvad var det bedste valg, I tog i dag?'
    },
    hf2EndVenner: {
      title: 'Alle hjælper', end: true, all: true,
      text: function () {
        var fl = venneLinjer();
        var a = 'I råber ud i den kolde skov: &laquo;Vi bygger et fodderbræt! Kan nogen hjælpe?&raquo; Lidt efter knaser det i sneen.';
        var slut = 'Egernet kommer med et lille tag, musene kommer med frø, og rødhalsen viser vej til en busk med røde bær. Alle hjælper, og snart hænger der et fodderbræt i Lanternetræet. Fuglene kommer i hele flokke.';
        var t = fl.length ? [a, fl.join(' '), slut] : [a, slut];
        t.push('&laquo;Om tre fredage er det Lysfest,&raquo; siger Nusse glad. &laquo;Nu kan fuglene også komme.&raquo;');
        return t;
      },
      ask: function () { return venneLinjer().length ? 'Hvem var I gladest for at se i dag?' : 'Hvem har hjulpet jer med noget i denne uge?'; }
    },
    hf2EndFloejt: {
      title: 'Uffes fuglefløjt', end: true, all: true,
      text: function () {
        var t = ['&laquo;Se her,&raquo; siger Uffe og puster sig op. &laquo;Pip-pip-hu-hu!&raquo; Det lyder slet ikke som en lille fugl. Det lyder som en ugle, der prøver at være en lille fugl.',
          'Småfuglene bliver så nysgerrige, at de alle sammen flyver ned for at se, hvem der laver den mærkelige lyd. Og så finder de fodderbrættet, som Nusse har sat op imens.'];
        if (k.state.gnists > 0) t.push('På brættet ligger ' + k.joinNames(k.gnistNames()) + '.');
        t.push('&laquo;Det var med vilje,&raquo; siger Uffe stolt. &laquo;Om tre fredage er det Lysfest. Til den tid kan jeg fløjte endnu bedre.&raquo;');
        return t;
      },
      ask: 'Hvilken dyrelyd er I bedst til?'
    },
    hf2EndMester: {
      title: 'Mesterens fodderbræt', end: true, all: true,
      text: function () {
        var m = k.state.mester || { name: 'Jeres helt', stat: 'Mod' };
        var how = MESTER_TXT[m.stat] || MESTER_TXT.Mod;
        return [how(k.esc(m.name)), 'Snart pipper det fra hele Lanternetræet. &laquo;Om tre fredage holder vi Lysfest,&raquo; siger Nusse. &laquo;Og nu har alle fuglene fået mad nok til at komme.&raquo;'];
      },
      ask: 'Hvad er I blevet rigtig gode til? Hvordan lærte I det?'
    }
  };

  var magi = {
    hf2Egern: {
      gnist: { l: 'Skab en gnist, der bærer taget sikkert ned', to: 'hf2EgernOk' },
      dyr: { l: 'Bed egernet på egernsprog om at sige til, før det smider', to: 'hf2EgernOk' },
      syn: { l: 'Se, hvor taget vil lande', to: 'hf2EgernOk' },
      latter: { l: 'Strø latterstøv, så egernet sidder stille af grin et øjeblik', to: 'hf2EgernOk' },
      skift: { l: 'Bliv til et egern, og bær taget ned ad stammen', to: 'hf2EgernOk' }
    },
    hf2Moll: {
      gnist: { l: 'Skab en gnist, der lyser på stenene, så de er lette at se', to: 'hf2MollOk' },
      dyr: { l: 'Spørg Molls edderkop, hvor stenene ligger', to: 'hf2MollOk' },
      syn: { l: 'Se forskel på frø og sten med det samme', to: 'hf2MollOk' },
      latter: { l: 'Strø latterstøv, så stenene hopper ud af bunken af grin', to: 'hf2MollOk' },
      skift: { l: 'Bliv til en lille fugl, og pik frøene fra stenene', to: 'hf2MollOk' }
    },
    hf2Rodhals: {
      gnist: { l: 'Skab en varm gnist, så rødhalsen holder op med at ryste', to: 'hf2RodhalsOk' },
      dyr: { l: 'Tal med rødhalsen på fuglesprog', to: 'hf2RodhalsOk' },
      syn: { l: 'Se busken med rønnebær under sneen', to: 'hf2RodhalsOk' },
      latter: { l: 'Strø latterstøv, så rødhalsen fniser og glemmer at være bange', to: 'hf2RodhalsOk' },
      skift: { l: 'Bliv til en rødhals, og sæt jer ved siden af hende', to: 'hf2RodhalsOk' }
    },
    hf2Krage: {
      gnist: { l: 'Skab en gnist, der glimter, som Kra kan få i bytte', to: 'hf2KrageOk' },
      dyr: { l: 'Tal med Kra på kragesprog om at dele', to: 'hf2KrageOk' },
      syn: { l: 'Se, hvor Kra sidst gravede posen ned', to: 'hf2KrageOk' },
      latter: { l: 'Strø latterstøv, så Kra griner og taber posen', to: 'hf2KrageOk' },
      skift: { l: 'Bliv til en krage, og spørg Kra som krage til krage', to: 'hf2KrageOk' }
    },
    hf2Hub: {
      syn: { l: 'Se, hvad kragen Kra gemmer i sneen', to: 'hf2Krage', show: function () { return k.state.visited.indexOf('krage') < 0 && !!k.lockTxt('Nysgerrighed', 2); } }
    },
    hf2Trae: {
      gnist: { l: 'Skab ekstra mad til fodderbrættet', to: 'hf2Trae', eff: function (h) { k.state.gnists++; k.state.gnistList.push({ key: 'magi_' + h.id + '_' + k.state.gnists, c: 'magiske', def: k.gen(h.name) + ' mejsebold', col: '#F2C94C', ph: 'Bold', name: '' }); } },
      dyr: { l: 'Kald alle skovens dyr til at hjælpe', to: 'hf2EndVenner' },
      latter: { l: 'Strø latterstøv, så Uffe får lyst til at fløjte', to: 'hf2EndFloejt' },
      skift: { l: 'Bliv til en mejse, og vis de andre fugle vej til træet', to: 'hf2EndVenner' }
    }
  };

  /* Mester-valg: når en helt har 5 i et træk, åbner der sig et ekstra valg i scenen (uden terning). */
  var mester = {
    hf2Egern: [
      { stat: 'Mod', l: 'Stil jer lige under egernet, og grib taget', to: 'hf2EgernOk', n: function (n) { return n + ' stiller sig roligt under granen, kigger op og griber taget, før det når sneen.'; } }
    ],
    hf2Moll: [
      { stat: 'Nysgerrighed', l: 'Se med det samme, hvad der er frø, og hvad der er sten', to: 'hf2MollOk', n: function (n) { return n + ' kan se forskel på frø og sten med et enkelt blik og har bunken sorteret på et øjeblik.'; } },
      { stat: 'List', l: 'Lav en si af Nusses hue', to: 'hf2MollOk', n: function (n) { return n + ' ryster frøene gennem Nusses strikkede hue, så stenene bliver tilbage.'; } }
    ],
    hf2Rodhals: [
      { stat: 'Venlighed', l: 'Hold hånden helt stille med et bær i', to: 'hf2RodhalsOk', n: function (n) { return n + ' holder hånden helt stille med et lille bær i, og rødhalsen hopper op og spiser det.'; } }
    ],
    hf2Krage: [
      { stat: 'Fantasi', l: 'Tegn et skilt til Kra: "Fodderbrættets chef"', to: 'hf2KrageOk', n: function (n) { return n + ' tegner et fint skilt i sneen: "Kra, fodderbrættets chef". Kra er så stolt, at han giver hele posen.'; } }
    ],
    hf2Trae: []
  };
  k.stats.forEach(function (t) {
    mester.hf2Trae.push({ stat: t[0], l: 'Brug mester-trækket ' + t[0] + ' til at bygge fodderbrættet', to: 'hf2EndMester', eff: function (h, stat) { k.state.mester = { name: h.name, stat: stat }; } });
  });

  /* Billeder til scenerne, tegnet med delene i art/dele.js (LK.art.scene). Koordinater i en ramme på 400 x 250. */
  var SNE = { navn: 'snefald', x: 200, y: 125 };
  var driver = function (a, b) { return [{ navn: 'snedrive', x: a, y: 238 }, { navn: 'snedrive', x: b, y: 242, skala: 1.2 }]; };
  var FUGLE = function (x, y, n) { return { navn: 'fugleflok', x: x, y: y, skala: 0.5, antal: n || 5 }; };
  var FUNDET = function (x, y, farve, s) { return { navn: 'gnist', x: x, y: y, skala: s || 1, taendt: true, farve: farve }; };
  var NU = function (x, y, h, s) { return { navn: 'nusse', x: x, y: y, skala: s || 0.75, humoer: h }; };
  var UF = function (x, y, h, s) { return { navn: 'uffe', x: x, y: y, skala: s || 0.7, humoer: h }; };
  var KRA = function (x, y, h, s) { return { navn: 'krage', x: x, y: y, skala: s || 0.6, humoer: h }; };
  var billeder = {
    hf2Start: { sted: 'vindue', himmel: 'dag', alt: 'Uffe sidder pakket ind i sine fjer, og udenfor står Nusse med sin kælk.',
      ting: [FUGLE(300, 60, 3)],
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'overrasket' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'bekymret' }] },
    hf2Liste: { sted: 'vindue', himmel: 'dag', alt: 'Nusse tæller på fingrene, hvad et fodderbræt skal have.',
      ting: [FUGLE(300, 60, 3)],
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'glad' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'glad' }] },
    hf2Hub: { sted: 'skovsti', himmel: 'dag', alt: 'Nusse trækker sin kælk gennem den kolde skov, og småfuglene flyver over træerne.',
      ting: driver(70, 330).concat([FUGLE(200, 60)]),
      figurer: [NU(120, 194, 'rolig'), UF(300, 186, 'rolig')] },
    hf2Egern: { sted: 'skovsti', himmel: 'dag', alt: 'Højt oppe i granen har egernet travlt, og Nusse kigger op.',
      ting: driver(70, 330),
      figurer: [NU(140, 194, 'overrasket'), UF(320, 186, 'rolig', 0.6)] },
    hf2EgernOk: { sted: 'skovsti', himmel: 'dag', alt: 'Nusse har fået det lille tag med mos på kanten.',
      ting: driver(70, 330).concat([FUNDET(240, 130, '#8A5A2B')]),
      figurer: [NU(140, 194, 'glad'), UF(320, 186, 'glad', 0.6)] },
    hf2EgernFejl: { sted: 'skovsti', himmel: 'dag', alt: 'Taget er landet dybt i en snedrive, og Nusse griner.',
      ting: [{ navn: 'snedrive', x: 250, y: 240, skala: 1.5 }, { navn: 'snedrive', x: 70, y: 238 }],
      figurer: [NU(120, 194, 'glad'), UF(330, 186, 'overrasket', 0.6)] },
    hf2Moll: { sted: 'hule', himmel: 'dag', alt: 'Moll står ved en stor bunke frø og sten, der er blandet sammen.',
      figurer: [{ navn: 'moll', x: 210, y: 192, humoer: 'bekymret' }, UF(330, 186, 'rolig', 0.6)] },
    hf2MollOk: { sted: 'hule', himmel: 'dag', alt: 'Moll har en skål med gyldne frø til fuglene.',
      ting: [FUNDET(120, 150, '#E3B23C')],
      figurer: [{ navn: 'moll', x: 210, y: 192, humoer: 'glad' }, UF(330, 186, 'glad', 0.6)] },
    hf2MollFejl: { sted: 'hule', himmel: 'dag', alt: 'Moll har nyst, og frøene drysser ned over hele hulen.',
      ting: [{ navn: 'snefald', x: 200, y: 125, skala: 0.6 }],
      figurer: [{ navn: 'moll', x: 210, y: 192, humoer: 'overrasket' }, UF(330, 186, 'glad', 0.6)] },
    hf2Rodhals: { sted: 'tornekrat', himmel: 'dag', alt: 'I busken sidder en lille, pustet rødhals, og Nusse står helt stille.',
      ting: [FUNDET(270, 168, 'roed', 0.6), { navn: 'snedrive', x: 90, y: 240 }, SNE],
      figurer: [NU(110, 196, 'rolig', 0.7)] },
    hf2RodhalsOk: { sted: 'baek', himmel: 'dag', alt: 'Under sneen ved bækken hænger en busk med røde rønnebær.',
      ting: [FUNDET(230, 140, 'roed'), { navn: 'snedrive', x: 320, y: 216 }, SNE],
      figurer: [NU(110, 182, 'glad', 0.7), UF(330, 176, 'glad', 0.55)] },
    hf2RodhalsFejl: { sted: 'tornekrat', himmel: 'dag', alt: 'Den lille rødhals er hoppet højere op i busken og pudser fjerene.',
      ting: [FUNDET(300, 120, 'roed', 0.6), { navn: 'snedrive', x: 90, y: 240 }, SNE],
      figurer: [NU(110, 196, 'glad', 0.7), UF(200, 190, 'rolig', 0.55)] },
    hf2Krage: { sted: 'lysning', himmel: 'dag', alt: 'Kragen Kra graver noget ned i sneen og kigger sig over skulderen.',
      ting: driver(80, 330),
      figurer: [KRA(220, 194, 'bekymret'), NU(90, 196, 'rolig', 0.7)] },
    hf2KrageOk: { sted: 'lysning', himmel: 'dag', alt: 'Kra har lagt posen med solsikkekerner på Nusses kælk og ser vigtig ud.',
      ting: driver(80, 330).concat([FUNDET(160, 130, '#3B3B46')]),
      figurer: [KRA(240, 194, 'glad'), NU(90, 196, 'glad', 0.7)] },
    hf2KrageFejl: { sted: 'lysning', himmel: 'dag', alt: 'Der er små huller over hele sneen, og Kra griner af sig selv.',
      ting: [{ navn: 'snedrive', x: 330, y: 240 }],
      figurer: [KRA(220, 194, 'glad'), NU(90, 196, 'overrasket', 0.7)] },
    hf2Trae: { sted: 'slukkettrae', himmel: 'dag', alt: 'Ved Lanternetræet sidder småfuglene i grenene og kigger ned.',
      ting: driver(70, 340).concat([FUGLE(200, 50, 7)]),
      figurer: [NU(110, 196, 'rolig', 0.7), UF(288, 98, 'rolig', 0.55)] },
    hf2EndBraet: { sted: 'lanternetrae', himmel: 'aften', alt: 'Fodderbrættet hænger i Lanternetræet, og en flok fugle kommer.',
      ting: [FUNDET(130, 120, '#8A5A2B', 0.8), FUNDET(270, 110, '#E3B23C', 0.8), FUGLE(200, 40, 9), { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [NU(110, 196, 'glad', 0.7), UF(300, 186, 'glad', 0.65)] },
    hf2EndVenner: { sted: 'lanternetrae', himmel: 'aften', alt: 'Ræv, mus og krage har hjulpet med fodderbrættet i Lanternetræet.',
      ting: [FUGLE(200, 40, 9), { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [{ navn: 'raev', x: 60, y: 190, skala: 0.7 }, { navn: 'mus', x: 135, y: 204, skala: 0.6 }, NU(255, 196, 'glad', 0.7), KRA(345, 196, 'glad')] },
    hf2EndFloejt: { sted: 'lanternetrae', himmel: 'aften', alt: 'Uffe fløjter, og småfuglene kommer nysgerrigt flyvende.',
      ting: [FUGLE(220, 60, 7), { navn: 'snedrive', x: 80, y: 240 }],
      figurer: [NU(120, 196, 'glad', 0.7), UF(290, 186, 'glad', 0.7)] },
    hf2EndMester: { sted: 'lanternetrae', himmel: 'aften', alt: 'Det pipper fra hele Lanternetræet, hvor fodderbrættet hænger.',
      ting: [FUGLE(200, 40, 9), { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [NU(110, 196, 'glad', 0.7), UF(300, 186, 'glad', 0.65)] }
  };

  return {
    id: '2027-01-hanefjed-2', type: 'maaned', udgives: '2027-01-08',
    serie: { id: '2027-01-hanefjed', titel: 'Solens hanefjed' }, kapitel: 2, kapitler: 5,
    start: 'hf2Start', title: 'Fuglenes fodderbræt', tag: 'Januar',
    blurb: 'Det er koldt, og småfuglene er sultne. Byg et fodderbræt i Lanternetræet, så fuglene klarer vinteren til Lysfesten.',
    scenes: scenes, magi: magi, mester: mester, billeder: billeder
  };
});
