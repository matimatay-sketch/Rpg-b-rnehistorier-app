// Månedens historier, januar 2027: Solens hanefjed, kapitel 3 af 5: Snestormen. Historiefil: registrerer sig med LK.addStory og får kit-hjælperne som k.
// Et kapitel står for sig selv. Det må læse vennerne fra sagaen, men sætter aldrig venne-flag.
// Vinden har leget for vildt i nat, og en snestorm har dækket stien til Lanternetræet. I finder den gamle sti,
// samler pinde og rødt garn, så stien kan mærkes op til Lysfesten, og lærer Vinden at blæse blidt.
LK.addStory(function (k) {
  var PATHS = [
    { id: 'vind', to: 'hf3Vind', label: 'Gå op på bakken, hvor Vinden stadig hvirvler sne rundt' },
    { id: 'raev', to: 'hf3Raev', label: 'Gå hen til rævehulen, hvor rævemor ved, hvor stien gik' },
    { id: 'pinde', to: 'hf3Pinde', label: 'Gå ind i krattet, hvor der ligger pinde under sneen' }
  ];
  // Det, I finder til stien, er en gnist med sit eget navn.
  var FUND = function (c, def, col, ph) { return { c: c, def: def, col: col, ph: ph }; };

  var MESTER_TXT = {
    Mod: function (n) { return n + ' går forrest gennem den dybe sne og træder et spor helt hen til Lanternetræet. Alle de andre går i sporet bagefter.'; },
    List: function (n) { return n + ' sætter pindene op, så de peger på hinanden, som en lang pil hen til Lanternetræet. Ingen kan fare vild.'; },
    Venlighed: function (n) { return n + ' tager Vinden i hånden og går stien igennem sammen med den. Vinden blæser blidt hele vejen, og sneen lægger sig pænt til side.'; },
    Fantasi: function (n) { return n + ' tegner små lanterner i sneen ved hver pind. Når mørket kommer, ser det ud, som om stien lyser.'; },
    Humor: function (n) { return n + ' går hele stien som en pingvin og lader fodsporene vise vejen. Alle følger efter og vralter og griner.'; },
    Nysgerrighed: function (n) { return n + ' finder de gamle sten, der ligger langs stien under sneen, og sætter en pind ved hver sten. Så er stien præcis, hvor den altid har været.'; }
  };

  // Venner fra sagaen, der kommer til stien. Historiens egne linjer i stedet for k.friendLines(), som er skrevet
  // til sagaen. Nusse er med hele vejen her og nævnes derfor ikke, og Moll og Vinden kun, hvis I ikke har mødt dem i dag.
  function venneLinjer() {
    var f = k.state.flags, o = [];
    if (f.mollLoefte && k.state.visited.indexOf('garn') < 0) o.push('Moll graver en lang tunnel under sneen og stikker snuden op lige ved Lanternetræet. &laquo;Her slutter stien,&raquo; siger hun.');
    if (f.tutVen) o.push('Tut har sovet hele snestormen og kommer gabende frem. &laquo;Var der storm? Det lagde jeg slet ikke mærke til.&raquo;');
    if (f.vindVen && k.state.visited.indexOf('vind') < 0) o.push('Vinden kommer blidt susende og ser flov ud. &laquo;Undskyld for sneen. Jeg hjælper.&raquo;');
    if (f.maaneVen) o.push('Månen kommer frem bag skyerne og lyser stien op.');
    return o;
  }

  var scenes = {
    hf3Start: {
      title: 'Efter stormen',
      text: function () {
        var t = ['I nat var der snestorm. Det susede om huset, og sneen føg mod ruden. Nu er det stille igen, og alt udenfor er hvidt og rundt og blødt. Uffe sidder i vindueskarmen og har sne på hovedet.',
          'Så banker det på ruden. Det er nissen Nusse, og han ser bekymret ud. &laquo;Stien til Lanternetræet er væk under sneen,&raquo; siger han. &laquo;Den sidste fredag i januar holder vi Lysfest, fordi dagene nu bliver et hanefjed længere. Men hvordan skal gæsterne finde vej?&raquo;'];
        if (k.state.flags.nusseVen) t.push('Så får Nusse øje på jer og smiler. &laquo;Det er jer! Så finder vi stien.&raquo;');
        return t;
      },
      ask: 'Har I prøvet en snestorm? Hvordan lød den?',
      choices: [{ label: 'Tag varmt tøj på, og gå med Nusse', to: 'hf3Hub' }, { label: 'Spørg Uffe, hvorfor der kom snestorm', to: 'hf3Hvorfor' }]
    },
    hf3Hvorfor: {
      title: 'Vinden legede',
      text: ['Uffe ryster sneen af hovedet. &laquo;Det var Vinden,&raquo; siger han. &laquo;Den blev så glad for al den nye sne, at den legede alt for vildt. Den mente det ikke ondt. Den glemte bare at være blid.&raquo;',
        '&laquo;Vi kan mærke stien op med pinde,&raquo; siger Nusse. &laquo;Og bede Vinden om at hjælpe i stedet.&raquo; Uffe plukker en lille fjer af sin vinge. &laquo;Tag den med. Den giver held, når noget bliver svært.&raquo;'],
      gainFeather: true,
      ask: 'Hvad gør I, når I kommer til at lege lidt for vildt?',
      choices: [{ label: 'Lad os finde stien!', to: 'hf3Hub' }]
    },
    hf3Hub: {
      title: 'Den hvide skov',
      text: function () {
        var g = k.state.gnists, v = k.state.visited.length;
        if (v === 0) return ['Skoven er som et stort, hvidt tæppe. Der er ingen sti, ingen spor og ingen sten. Kun bløde bunker af sne og træer med tunge, hvide hatte.',
          '&laquo;Hvis vi finder pinde og noget at binde på dem, kan vi mærke stien op,&raquo; siger Nusse. &laquo;Men først skal vi vide, hvor den gik.&raquo;'];
        var a = 'I vader videre gennem sneen. Nusse trækker sin kælk, og Uffe flyver foran.';
        var b = g === 0 ? '&laquo;Vi har ikke fundet noget endnu,&raquo; siger Nusse. &laquo;Skal vi lede mere, eller prøve at finde stien alligevel?&raquo;'
          : g === 1 ? '&laquo;Det er en god begyndelse,&raquo; siger Nusse. &laquo;Men lidt mere ville hjælpe. I bestemmer.&raquo;'
          : '&laquo;Nu har vi meget, der kan hjælpe,&raquo; siger Nusse. &laquo;Men jo mere, jo bedre. I bestemmer.&raquo;';
        var left = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).length + (k.state.visited.indexOf('garn') < 0 ? 1 : 0);
        return [a, b + (left === 0 ? ' Der er ikke flere steder at lede.' : '')];
      },
      ask: 'Hvordan kan man finde vej, når alt ser ens ud?',
      dyn: function () {
        var c = PATHS.filter(function (p) { return k.state.visited.indexOf(p.id) < 0; }).map(function (p) { return { label: p.label, to: p.to }; });
        if (k.state.visited.indexOf('garn') < 0) c.push({ label: 'Følg den røde tråd, der stikker op af sneen', to: 'hf3Garn', lock: function () { return k.lockTxt('Fantasi', 2); } });
        if (k.state.visited.length > 0) c.push({ label: 'Gå ud, og mærk stien op til Lanternetræet', to: 'hf3Sti' });
        return c;
      }
    },
    hf3Vind: {
      title: 'Vinden på bakken', path: 'vind',
      text: ['Oppe på bakken hvirvler Vinden stadig sneen rundt i store ringe. &laquo;Wiiii!&raquo; suser den. Så får den øje på jer og stopper brat. Sneen drysser ned. &laquo;Var det mig, der gjorde stien væk?&raquo; spørger den med en lille stemme.',
        '&laquo;Du kan hjælpe os,&raquo; siger Nusse. &laquo;Men så skal du blæse blidt. Helt, helt blidt.&raquo; Vinden har aldrig prøvet at blæse langsomt. Den vil gerne have, at nogen viser, hvordan man gør.'],
      ask: 'Hvordan ville I vise en anden, hvordan man er blid?',
      choices: [
        { label: 'Vis Vinden, hvordan man bevæger sig blidt og langsomt', bevaeg: { goer: 'Stil jer over for hinanden. Den ene er Vinden og bevæger armene langsomt som en blid brise. Den anden gør præcis det samme som et spejl.', stat: 'Venlighed', target: 6, win: 'hf3VindOk', lose: 'hf3VindFejl' } },
        { label: 'Fortæl Vinden, hvor smukt sne er, når den daler stille', roll: { stat: 'Fantasi', target: 6, win: 'hf3VindOk', lose: 'hf3VindFejl' } },
        { label: 'Lær Vinden at tælle langsomt til ti, før den blæser', roll: { stat: 'List', target: 6, win: 'hf3VindOk', lose: 'hf3VindFejl' } }
      ]
    },
    hf3VindOk: {
      title: 'Vindens løfte', gain: true, gnist: FUND('blå', 'Vindens løfte', '#7FB2E0', 'Brise'),
      text: ['Vinden prøver. Først lidt for hårdt. Så lidt blødere. Så så blødt, at sneen bare drysser som sukker fra grenene. &laquo;Sådan?&raquo; hvisker den.',
        '&laquo;Præcis sådan,&raquo; siger Nusse. Vinden er så stolt, at den lover at blæse stien fri for løs sne til Lysfesten. Helt blidt.'],
      ask: 'Hvad er det sværeste ved at gøre noget langsomt?',
      next: 'hf3Hub'
    },
    hf3VindFejl: {
      title: 'Wiiii igen',
      text: ['Vinden prøver at være blid, men så bliver den glad igen. &laquo;Wiiii!&raquo; Den hvirvler rundt og rundt, og nu har I alle sammen sne i håret og ned i ærmerne.',
        'Vinden griner. &laquo;Undskyld! Det er bare så sjovt!&raquo; Nusse ryster sneen af sin hue og griner også. &laquo;Du må øve dig lidt mere,&raquo; siger han. &laquo;Vi finder stien uden dig i dag.&raquo;'],
      ask: 'Hvad er I ved at øve jer på lige nu?',
      next: 'hf3Hub'
    },
    hf3Raev: {
      title: 'Rævemor', path: 'raev',
      text: ['Ved rævehulen sidder rævemor og vasker sin hale. &laquo;Stien?&raquo; siger hun. &laquo;Jeg har gået på den i tusind år. Den lugter af sten og gran og lidt af nisse.&raquo;',
        '&laquo;Kan du vise os, hvor den gik?&raquo; spørger Nusse. Rævemor stikker næsen ned i sneen. Men hun vil gerne have, at I hjælper med at lede.'],
      ask: 'Hvad lugter jeres yndlingssted af?',
      choices: [
        { label: 'Snus i sneen sammen med rævemor', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf3RaevOk', lose: 'hf3RaevFejl' } },
        { label: 'Følg rævemors poter, så I går lige der, hvor hun går', roll: { stat: 'List', target: 6, win: 'hf3RaevOk', lose: 'hf3RaevFejl' } },
        { label: 'Grav forsigtigt med vanterne, hvor hun peger', roll: { stat: 'Mod', target: 6, win: 'hf3RaevOk', lose: 'hf3RaevFejl' } }
      ]
    },
    hf3RaevOk: {
      title: 'Den gamle sti', gain: true, gnist: FUND('orange', 'Den gamle sti', '#D9772E', 'Sten'),
      text: ['Under sneen finder I en flad, grå sten. Og lidt længere fremme én til. Og én til. &laquo;Det er stenene langs stien,&raquo; siger rævemor. &laquo;De går hele vejen hen til Lanternetræet.&raquo;',
        'Nusse tegner en streg i sneen fra sten til sten. Nu ved I, hvor stien gik.'],
      ask: 'Hvordan ville I lave en sti, så ingen farer vild?',
      next: 'hf3Hub'
    },
    hf3RaevFejl: {
      title: 'Atju-ræv',
      text: ['Rævemor stikker næsen helt ned i sneen. Så nyser hun. &laquo;ATJU!&raquo; Sneen sprøjter op over jer alle sammen, og nu ligner I små snemænd med huer på.',
        'Rævemor griner så meget, at hun må sætte sig. &laquo;Undskyld! Sneen kildede.&raquo; Men nu har hun glemt, hvor hun var. &laquo;Stenene ligger der et sted,&raquo; siger hun. &laquo;Det er jeg sikker på.&raquo;'],
      ask: 'Hvad får jer til at nyse?',
      next: 'hf3Hub'
    },
    hf3Pinde: {
      title: 'Pindene i krattet', path: 'pinde',
      text: ['Inde i krattet ligger der mange lige pinde under sneen, som stormen har knækket af. De er perfekte til at mærke stien op med.',
        'Men buskene er tunge af sne. Hvis man støder ind i dem, falder der en hel bunke ned. &laquo;Forsigtigt,&raquo; siger Nusse.'],
      ask: 'Hvordan henter man noget, uden at det hele vælter ned over én?',
      choices: [
        { label: 'Kryb ind mellem buskene uden at røre dem', roll: { stat: 'List', target: 6, win: 'hf3PindeOk', lose: 'hf3PindeFejl' } },
        { label: 'Kig efter de pinde, der stikker op af sneen', roll: { stat: 'Nysgerrighed', target: 6, win: 'hf3PindeOk', lose: 'hf3PindeFejl' } },
        { label: 'Hold de tunge grene til side for hinanden', roll: { stat: 'Mod', target: 6, win: 'hf3PindeOk', lose: 'hf3PindeFejl' } }
      ]
    },
    hf3PindeOk: {
      title: 'Pindene', gain: true, gnist: FUND('brune', 'Pindene', '#8A5A2B', 'Pind'),
      text: ['Til sidst har I en hel armfuld lige pinde, og ikke et eneste snefnug er faldet ned i nakken. Nusse binder dem sammen og lægger dem på kælken.',
        '&laquo;Én pind for hvert tiende skridt,&raquo; siger han. &laquo;Så kan selv den mindste mus finde vej til Lysfesten.&raquo;'],
      ask: 'Hvad kan man ellers bruge pinde til?',
      next: 'hf3Hub'
    },
    hf3PindeFejl: {
      title: 'Snebygen',
      text: ['PUF! En busk ryster, og hele dens sne falder ned over jer på én gang. Nu står der små snemænd i krattet, og de holder hver en pind.',
        'Uffe griner, så han næsten falder af grenen. Pindene er blevet våde og bløde, så de knækker. &laquo;Vi finder noget andet at mærke stien med,&raquo; siger Nusse og børster jer af.'],
      ask: 'Hvad er det sjoveste, der er sket for jer i sneen?',
      next: 'hf3Hub'
    },
    hf3Garn: {
      title: 'Den røde tråd', path: 'garn',
      text: ['En lang, rød tråd stikker op af sneen og snor sig ind mellem træerne. I følger den, og for enden sidder Moll og vikler. &laquo;Mit garnnøgle trillede væk i stormen,&raquo; siger hun. &laquo;Nu ligger det under en snedrive.&raquo;',
        '&laquo;I må gerne få garnet til stien, hvis I hjælper mig med at finde nøglet. Men tråden må ikke gå i stykker.&raquo;'],
      ask: 'Hvordan finder man noget, der er gemt under sne?',
      choices: [
        { label: 'Følg tråden helt forsigtigt, hånd for hånd', roll: { stat: 'List', target: 6, win: 'hf3GarnOk', lose: 'hf3GarnFejl' } },
        { label: 'Lad som om I er garnet, og gæt, hvor I ville trille hen', roll: { stat: 'Fantasi', target: 6, win: 'hf3GarnOk', lose: 'hf3GarnFejl' } },
        { label: 'Vikl tråden op, mens I går, så den ikke filtrer', roll: { stat: 'Venlighed', target: 6, win: 'hf3GarnOk', lose: 'hf3GarnFejl' } }
      ]
    },
    hf3GarnOk: {
      title: 'Det røde garn', gain: true, gnist: FUND('røde', 'Det røde garn', '#E0525A', 'Tråd'),
      text: ['Under en lille snedrive ligger nøglet, rundt og rødt og helt tørt. Moll klapper i sine små hænder. &laquo;Hele tråden er der!&raquo;',
        'Hun giver jer en lang stump. &laquo;Bind en sløjfe på hver pind,&raquo; siger hun. &laquo;Så kan man se stien helt nede fra bækken.&raquo;'],
      ask: 'Hvad ville I strikke, hvis I havde et stort, rødt nøgle?',
      next: 'hf3Hub'
    },
    hf3GarnFejl: {
      title: 'Et stort net',
      text: ['Tråden snor sig om et træ. Og om jeres ben. Og om Nusse. Og om Uffe. Til sidst står I alle sammen viklet ind i rødt garn som en stor, rød pakke.',
        'Moll griner, så hun må tørre brillerne. &laquo;Det er den fineste pakke, jeg har set,&raquo; siger hun og vikler jer fri. Nøglet bliver i sneen til i morgen.'],
      ask: 'Hvad ville I helst være pakket ind i?',
      next: 'hf3Hub'
    },
    hf3Sti: {
      title: 'Stien skal mærkes op',
      text: function () {
        var g = k.state.gnists;
        var a = 'I står ved kanten af skoven. Langt fremme kan I se toppen af Lanternetræet stikke op over sneen. Men alt imellem er hvidt.';
        var b = g >= 3 ? '&laquo;' + k.joinNames(k.gnistNames()) + '!&raquo; siger Nusse. &laquo;Med alt det får vi den fineste sti.&raquo;'
          : g >= 1 ? '&laquo;Vi har ' + k.joinNames(k.gnistNames()) + ',&raquo; siger Nusse. &laquo;Det må kunne vise vejen.&raquo;'
          : '&laquo;Vi fandt ikke noget,&raquo; siger Nusse lidt stille. Uffe lægger en vinge om ham. &laquo;Men vi kan se træet derhenne. Og skovens venner kan hjælpe.&raquo;';
        return [a, b];
      },
      ask: 'Hvordan ville I vise vej, hvis I ikke havde noget med?',
      dyn: function () {
        var c = [];
        if (k.state.gnists > 0) c.push({ label: 'Mærk stien op med det, I har fundet', to: 'hf3EndSti' });
        c.push({ label: 'Råb på skovens venner, så alle går stien sammen', to: 'hf3EndVenner' });
        c.push({ label: 'Bed Vinden om at blæse stien fri, helt blidt', to: 'hf3EndVind', lock: function () { return k.partyStat('Venlighed') >= 3 || k.partyStat('Humor') >= 3 ? null : 'Kræver Venlighed 3 eller Humor 3'; } });
        return c;
      }
    },
    hf3EndSti: {
      title: 'Stien til Lysfesten', end: true, all: true,
      text: function () {
        var t = ['Med ' + k.joinNames(k.gnistNames()) + ' mærker I stien op, skridt for skridt, helt hen til Lanternetræet. Bag jer står en lang række, der viser vejen.',
          'Solen går ned, og himlen bliver lyserød. &laquo;Hu-hu! Se,&raquo; siger Uffe. &laquo;Solen går ned lidt senere end i går. Et hanefjed.&raquo;'];
        t.push('&laquo;Nu kan alle finde vej til Lysfesten,&raquo; siger Nusse glad. &laquo;Om to fredage.&raquo;');
        return t;
      },
      ask: 'Hvad var det bedste valg, I tog i dag?'
    },
    hf3EndVenner: {
      title: 'Alle går stien sammen', end: true, all: true,
      text: function () {
        var fl = venneLinjer();
        var a = 'I råber ud over den hvide skov: &laquo;Kom og hjælp os med at finde stien!&raquo; Lidt efter knaser det i sneen fra alle sider.';
        var slut = 'Ræven, haren, musene og egernet kommer, og I går alle sammen i en lang række hen til Lanternetræet. Når mange går samme vej, bliver der et fast spor i sneen. Bag jer ligger stien, tydelig og trådt.';
        var t = fl.length ? [a, fl.join(' '), slut] : [a, slut];
        t.push('&laquo;Sådan laver man en sti,&raquo; siger Nusse. &laquo;Om to fredage går vi den igen til Lysfesten.&raquo;');
        return t;
      },
      ask: function () { return venneLinjer().length ? 'Hvem var I gladest for at se i dag?' : 'Hvem går I helst tur sammen med?'; }
    },
    hf3EndVind: {
      title: 'Vindens sti', end: true, all: true,
      text: function () {
        var t = ['&laquo;Vinden! Vil du hjælpe os? Helt blidt?&raquo; Først sker der ingenting. Så kommer en lille, forsigtig brise ned over skoven.',
          'Vinden blæser så blidt, den kan. Den løse sne løfter sig fra stien og lægger sig pænt til siderne som to hvide volde. Midt imellem ligger stien, helt fri, lige hen til Lanternetræet.'];
        if (k.state.gnists > 0) t.push('Langs stien sætter I ' + k.joinNames(k.gnistNames()) + '.');
        t.push('&laquo;Var det blidt nok?&raquo; hvisker Vinden. &laquo;Det var perfekt,&raquo; siger Nusse. &laquo;Kom til Lysfesten om to fredage.&raquo;');
        return t;
      },
      ask: 'Hvornår har I været rigtig blide ved nogen?'
    },
    hf3EndMester: {
      title: 'Mesterens sti', end: true, all: true,
      text: function () {
        var m = k.state.mester || { name: 'Jeres helt', stat: 'Mod' };
        var how = MESTER_TXT[m.stat] || MESTER_TXT.Mod;
        return [how(k.esc(m.name)), 'Nu går stien lige hen til Lanternetræet. &laquo;Om to fredage holder vi Lysfest,&raquo; siger Nusse. &laquo;Og nu kan alle finde vej.&raquo;'];
      },
      ask: 'Hvad er I blevet rigtig gode til? Hvordan lærte I det?'
    }
  };

  var magi = {
    hf3Vind: {
      gnist: { l: 'Skab en lille gnist, som Vinden skal bære helt blidt', to: 'hf3VindOk' },
      dyr: { l: 'Bed en sommerfugl vise Vinden, hvor blidt den flyver', to: 'hf3VindOk' },
      syn: { l: 'Se, at Vinden egentlig gerne vil være blid', to: 'hf3VindOk' },
      latter: { l: 'Strø latterstøv, så Vinden fniser stille i stedet for at hvirvle', to: 'hf3VindOk' },
      skift: { l: 'Bliv til en fjer, og vis Vinden, hvor blidt den skal bære jer', to: 'hf3VindOk' }
    },
    hf3Raev: {
      gnist: { l: 'Skab gnister, der lyser op over stenene under sneen', to: 'hf3RaevOk' },
      dyr: { l: 'Spørg rævemor på rævesprog, hvor stien lugter stærkest', to: 'hf3RaevOk' },
      syn: { l: 'Se de flade sten under sneen', to: 'hf3RaevOk' },
      latter: { l: 'Strø latterstøv, så sneen kildes og triller af stenene', to: 'hf3RaevOk' },
      skift: { l: 'Bliv til en ræv, og snus jer frem til stenene', to: 'hf3RaevOk' }
    },
    hf3Pinde: {
      gnist: { l: 'Skab en gnist, der smelter sneen på buskene', to: 'hf3PindeOk' },
      dyr: { l: 'Bed et egern hente pindene ud til jer', to: 'hf3PindeOk' },
      syn: { l: 'Se, hvor pindene ligger, uden at røre buskene', to: 'hf3PindeOk' },
      latter: { l: 'Strø latterstøv, så buskene griner og holder på sneen', to: 'hf3PindeOk' },
      skift: { l: 'Bliv til en mus, og smut ind mellem buskene', to: 'hf3PindeOk' }
    },
    hf3Garn: {
      gnist: { l: 'Skab en gnist, der løber langs tråden hen til nøglet', to: 'hf3GarnOk' },
      dyr: { l: 'Spørg en mus, hvor det røde nøgle trillede hen', to: 'hf3GarnOk' },
      syn: { l: 'Se nøglet under snedriven', to: 'hf3GarnOk' },
      latter: { l: 'Strø latterstøv, så nøglet hopper op af sneen', to: 'hf3GarnOk' },
      skift: { l: 'Bliv til en kat, og find nøglet med poterne', to: 'hf3GarnOk' }
    },
    hf3Hub: {
      syn: { l: 'Se, hvor den røde tråd i sneen fører hen', to: 'hf3Garn', show: function () { return k.state.visited.indexOf('garn') < 0 && !!k.lockTxt('Fantasi', 2); } }
    },
    hf3Sti: {
      gnist: { l: 'Skab ekstra lys til stien', to: 'hf3Sti', eff: function (h) { k.state.gnists++; k.state.gnistList.push({ key: 'magi_' + h.id + '_' + k.state.gnists, c: 'magiske', def: k.gen(h.name) + ' lygte', col: '#F2C94C', ph: 'Lygte', name: '' }); } },
      dyr: { l: 'Kald alle skovens dyr til at gå stien sammen', to: 'hf3EndVenner' },
      latter: { l: 'Strø latterstøv, så Vinden får lyst til at hjælpe', to: 'hf3EndVind' },
      skift: { l: 'Bliv til en elg, og træd en bred sti gennem sneen', to: 'hf3EndVenner' }
    }
  };

  /* Mester-valg: når en helt har 5 i et træk, åbner der sig et ekstra valg i scenen (uden terning). */
  var mester = {
    hf3Vind: [
      { stat: 'Venlighed', l: 'Tag Vinden i hånden, og gå langsomt sammen', to: 'hf3VindOk', n: function (n) { return n + ' tager Vinden i hånden og går langsomt med den hen over bakken. Vinden går med, helt blidt.'; } }
    ],
    hf3Raev: [
      { stat: 'Nysgerrighed', l: 'Find den første sten, og regn ud, hvor de næste ligger', to: 'hf3RaevOk', n: function (n) { return n + ' finder den første sten og ser, at de ligger med lige store skridt imellem. Så er resten let.'; } }
    ],
    hf3Pinde: [
      { stat: 'List', l: 'Træk pindene ud med en lang gren, uden at røre buskene', to: 'hf3PindeOk', n: function (n) { return n + ' fisker pindene ud med en lang gren, én ad gangen, uden at et eneste snefnug falder.'; } },
      { stat: 'Mod', l: 'Gå ind i krattet, og hold buskene til side for de andre', to: 'hf3PindeOk', n: function (n) { return n + ' holder de tunge buske til side, så de andre kan hente pindene. Sneen falder kun på ' + n + ', som bare griner.'; } }
    ],
    hf3Garn: [
      { stat: 'Fantasi', l: 'Forestil jer, hvor et trillende nøgle ville stoppe', to: 'hf3GarnOk', n: function (n) { return n + ' forestiller sig, at nøglet triller ned ad den lille skråning og stopper ved den første drive. Og dér ligger det.'; } }
    ],
    hf3Sti: []
  };
  k.stats.forEach(function (t) {
    mester.hf3Sti.push({ stat: t[0], l: 'Brug mester-trækket ' + t[0] + ' til at mærke stien op', to: 'hf3EndMester', eff: function (h, stat) { k.state.mester = { name: h.name, stat: stat }; } });
  });

  /* Billeder til scenerne, tegnet med delene i art/dele.js (LK.art.scene). Koordinater i en ramme på 400 x 250. */
  var SNE = { navn: 'snefald', x: 200, y: 125 };
  var driver = function (a, b) { return [{ navn: 'snedrive', x: a, y: 238 }, { navn: 'snedrive', x: b, y: 242, skala: 1.2 }]; };
  var FUNDET = function (x, y, farve, s) { return { navn: 'gnist', x: x, y: y, skala: s || 1, taendt: true, farve: farve }; };
  var NU = function (x, y, h, s) { return { navn: 'nusse', x: x, y: y, skala: s || 0.75, humoer: h }; };
  var UF = function (x, y, h, s) { return { navn: 'uffe', x: x, y: y, skala: s || 0.7, humoer: h }; };
  var VIND = function (x, y, h, s) { return { navn: 'vinden', x: x, y: y, skala: s || 0.8, humoer: h }; };
  var billeder = {
    hf3Start: { sted: 'vindue', himmel: 'dag', alt: 'Uffe har sne på hovedet, og udenfor står Nusse og ser bekymret ud.',
      ting: [{ navn: 'snefald', x: 200, y: 100, skala: 0.65 }],
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'overrasket' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'bekymret' }] },
    hf3Hvorfor: { sted: 'vindue', himmel: 'dag', alt: 'Uffe ryster sneen af og fortæller om Vinden, der legede for vildt.',
      ting: [{ navn: 'snefald', x: 200, y: 100, skala: 0.65 }],
      figurer: [{ navn: 'uffe', x: 145, y: 141, skala: 0.9, humoer: 'rolig' }, { navn: 'nusse', x: 270, y: 142, skala: 0.5, humoer: 'rolig' }] },
    hf3Hub: { sted: 'skovsti', himmel: 'dag', alt: 'Skoven er dækket af sne, og stien er helt væk.',
      ting: [{ navn: 'snedrive', x: 200, y: 244, skala: 1.8 }, { navn: 'snedrive', x: 60, y: 238 }, { navn: 'snedrive', x: 340, y: 240, skala: 1.2 }, SNE],
      figurer: [NU(110, 192, 'bekymret'), UF(300, 184, 'rolig')] },
    hf3Vind: { sted: 'bjerg', himmel: 'dag', alt: 'Vinden hvirvler sne rundt oppe på bakken.',
      ting: [{ navn: 'snedrive', x: 80, y: 236 }, SNE],
      figurer: [VIND(250, 110, 'overrasket'), NU(100, 196, 'rolig', 0.7)] },
    hf3VindOk: { sted: 'bjerg', himmel: 'dag', alt: 'Vinden blæser så blidt, at sneen bare drysser.',
      ting: [{ navn: 'snedrive', x: 80, y: 236 }, FUNDET(170, 120, '#7FB2E0'), { navn: 'snefald', x: 200, y: 125, skala: 0.6 }],
      figurer: [VIND(270, 110, 'glad'), NU(100, 196, 'glad', 0.7)] },
    hf3VindFejl: { sted: 'bjerg', himmel: 'dag', alt: 'Vinden hvirvler rundt, og alle har sne i håret.',
      ting: [{ navn: 'snedrive', x: 80, y: 236 }, SNE, { navn: 'snefald', x: 200, y: 100, skala: 1.2 }],
      figurer: [VIND(250, 110, 'glad'), NU(100, 196, 'overrasket', 0.7)] },
    hf3Raev: { sted: 'lysning', himmel: 'dag', alt: 'Rævemor sidder ved rævehulen og vasker sin hale.',
      ting: driver(60, 340),
      figurer: [{ navn: 'raev', x: 160, y: 190, skala: 0.75, humoer: 'rolig' }, NU(290, 192, 'rolig', 0.7)] },
    hf3RaevOk: { sted: 'lysning', himmel: 'dag', alt: 'Under sneen ligger en flad, grå sten fra den gamle sti.',
      ting: driver(60, 340).concat([FUNDET(220, 140, '#D9772E')]),
      figurer: [{ navn: 'raev', x: 130, y: 190, skala: 0.75, humoer: 'glad' }, NU(300, 192, 'glad', 0.7)] },
    hf3RaevFejl: { sted: 'lysning', himmel: 'dag', alt: 'Rævemor har nyst, og sneen er sprøjtet op over alle.',
      ting: [{ navn: 'snedrive', x: 300, y: 240, skala: 1.4 }, { navn: 'snefald', x: 200, y: 125, skala: 0.8 }],
      figurer: [{ navn: 'raev', x: 130, y: 190, skala: 0.75, humoer: 'glad' }, NU(300, 196, 'overrasket', 0.7)] },
    hf3Pinde: { sted: 'tornekrat', himmel: 'dag', alt: 'Inde i krattet er buskene tunge af sne.',
      ting: [{ navn: 'snedrive', x: 90, y: 240 }, { navn: 'gren', x: 230, y: 226, skala: 0.5 }, SNE],
      figurer: [NU(110, 196, 'rolig', 0.7), UF(320, 186, 'bekymret', 0.6)] },
    hf3PindeOk: { sted: 'tornekrat', himmel: 'dag', alt: 'Nusse har en armfuld lige pinde og ser glad ud.',
      ting: [{ navn: 'snedrive', x: 90, y: 240 }, FUNDET(240, 140, '#8A5A2B'), SNE],
      figurer: [NU(150, 196, 'glad', 0.7), UF(320, 186, 'glad', 0.6)] },
    hf3PindeFejl: { sted: 'tornekrat', himmel: 'dag', alt: 'Sneen er faldet ned fra buskene, og der står små snemænd i krattet.',
      ting: [{ navn: 'snedrive', x: 200, y: 244, skala: 1.6 }, SNE],
      figurer: [NU(100, 196, 'overrasket', 0.7), UF(320, 186, 'glad', 0.6)] },
    hf3Garn: { sted: 'skovsti', himmel: 'dag', alt: 'Moll sidder i sneen og vikler på en lang, rød tråd.',
      ting: driver(80, 330).concat([FUNDET(260, 210, 'roed', 0.6)]),
      figurer: [{ navn: 'moll', x: 160, y: 192, skala: 0.9, humoer: 'bekymret' }, UF(320, 184, 'rolig', 0.6)] },
    hf3GarnOk: { sted: 'skovsti', himmel: 'dag', alt: 'Moll har fået sit røde garnnøgle igen.',
      ting: driver(80, 330).concat([FUNDET(250, 140, 'roed')]),
      figurer: [{ navn: 'moll', x: 160, y: 192, skala: 0.9, humoer: 'glad' }, NU(320, 192, 'glad', 0.7)] },
    hf3GarnFejl: { sted: 'skovsti', himmel: 'dag', alt: 'Alle er viklet ind i rødt garn, og Moll griner.',
      ting: driver(80, 330),
      figurer: [{ navn: 'moll', x: 140, y: 192, skala: 0.9, humoer: 'glad' }, NU(260, 192, 'overrasket', 0.7), UF(345, 184, 'overrasket', 0.55)] },
    hf3Sti: { sted: 'skovsti', himmel: 'skumring', alt: 'Langt fremme stikker toppen af Lanternetræet op over den hvide sne.',
      ting: [{ navn: 'snedrive', x: 200, y: 244, skala: 1.8 }, { navn: 'snedrive', x: 60, y: 238 }],
      figurer: [NU(110, 192, 'rolig'), UF(300, 184, 'rolig')] },
    hf3EndSti: { sted: 'lanternetrae', himmel: 'aften', alt: 'Stien er mærket op med pinde helt hen til Lanternetræet.',
      ting: [FUNDET(70, 200, '#8A5A2B', 0.6), FUNDET(130, 190, 'roed', 0.6), { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [NU(200, 196, 'glad', 0.7), UF(300, 186, 'glad', 0.65)] },
    hf3EndVenner: { sted: 'lanternetrae', himmel: 'aften', alt: 'Ræv, mus og krage har gået stien sammen med Nusse.',
      ting: [{ navn: 'snedrive', x: 340, y: 240 }],
      figurer: [{ navn: 'raev', x: 60, y: 190, skala: 0.7 }, { navn: 'mus', x: 135, y: 204, skala: 0.6 }, NU(255, 196, 'glad', 0.7), { navn: 'krage', x: 345, y: 196, skala: 0.6 }] },
    hf3EndVind: { sted: 'lanternetrae', himmel: 'aften', alt: 'Vinden blæser blidt, og stien ligger fri mellem to hvide volde.',
      ting: [{ navn: 'snedrive', x: 60, y: 240 }, { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [VIND(110, 100, 'glad', 0.7), NU(200, 196, 'glad', 0.7), UF(310, 186, 'glad', 0.6)] },
    hf3EndMester: { sted: 'lanternetrae', himmel: 'aften', alt: 'Stien går lige hen til Lanternetræet i aftenlyset.',
      ting: [{ navn: 'snedrive', x: 60, y: 240 }, { navn: 'snedrive', x: 340, y: 240 }],
      figurer: [NU(150, 196, 'glad', 0.7), UF(290, 186, 'glad', 0.65)] }
  };

  return {
    id: '2027-01-hanefjed-3', type: 'maaned', udgives: '2027-01-15',
    serie: { id: '2027-01-hanefjed', titel: 'Solens hanefjed' }, kapitel: 3, kapitler: 5,
    start: 'hf3Start', title: 'Snestormen', tag: 'Januar',
    blurb: 'Vinden har leget for vildt, og en snestorm har dækket stien til Lanternetræet. Find stien, og mærk den op til Lysfesten.',
    scenes: scenes, magi: magi, mester: mester, billeder: billeder
  };
});
