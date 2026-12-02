// Lanterneskoven Plus: hvad der er gratis, om låsen er slået til, og om familien har Plus.
// Klassisk script, sætter self.LK.plus. Rene funktioner: index.html læser og gemmer tilstanden (nøglen 'lk-plus').
//
// Gratis for alle: sagaens Del 1 og kapitel 1 af hver serie (og månedshistorier uden serie).
// Plus låser resten op: sagaens Del 2-4 og alle de andre kapitler.
//
// LAAS_SLAAET_TIL er false, indtil betalingen via Google Play virker, så ingen familie bliver låst ude uden
// at kunne betale. Indtil da kan låsen prøves i én browser med ?plus=demo (og slås fra igen med ?plus=fra).
self.LK = self.LK || {};
(function () {
  var LAAS_SLAAET_TIL = false;

  var PLANER = [
    { id: 'aar', produkt: 'plus_aar', navn: 'Hele året', pris: '199 kr. om året', note: 'Svarer til under 17 kr. om måneden. De første 7 dage er gratis.' },
    { id: 'maaned', produkt: 'plus_maaned', navn: 'Måned for måned', pris: '29 kr. om måneden', note: 'Kan opsiges når som helst.' }
  ];

  // Tilstanden, som den gemmes: { demo: true } slår låsen til i denne browser; { aktiv, kilde, plan, udloeber } er Plus.
  function laes(tekst) {
    try { var d = JSON.parse(tekst || '{}'); return d && typeof d === 'object' ? d : {}; } catch (e) { return {}; }
  }

  // entry er katalogets post ({ type, serie, kapitel }); sagaNr er sagadelens nummer (1, 2, 3 ...).
  function erGratis(entry, sagaNr) {
    if (!entry) return true;
    if (entry.type === 'saga') return sagaNr === 1;
    if (entry.serie) return entry.kapitel === 1;
    return true;
  }

  function laasAktiv(d) { return LAAS_SLAAET_TIL || !!(d && d.demo); }

  function harPlus(d, nu) {
    if (!d || !d.aktiv) return false;
    return !d.udloeber || new Date(d.udloeber) > (nu || new Date());
  }

  function kanSpille(entry, sagaNr, d, nu) {
    return erGratis(entry, sagaNr) || !laasAktiv(d) || harPlus(d, nu);
  }

  // ?plus=demo slår låsen til (uden Plus), ?plus=fra rydder alt. Giver den nye tilstand, eller null for ingen ændring.
  function fraUrl(vaerdi) {
    if (vaerdi === 'demo') return { demo: true };
    if (vaerdi === 'fra') return {};
    return null;
  }

  // Køb. Indtil Google Play Billing er koblet på, virker det kun i demo, hvor intet betales.
  function koeb(planId, d, nu) {
    var plan = PLANER.filter(function (p) { return p.id === planId; })[0];
    if (!plan) return { ok: false, besked: 'Vælg først, hvordan I vil betale.' };
    if (d && d.demo) {
      return { ok: true, data: { demo: true, aktiv: true, kilde: 'demo', plan: plan.id, siden: (nu || new Date()).toISOString().slice(0, 10) } };
    }
    return { ok: false, besked: 'Betaling via Google Play er ikke slået til endnu.' };
  }

  // Gendan køb. Kommer med Google Play Billing; i demo er der intet at gendanne.
  function gendan(d) {
    if (harPlus(d)) return { ok: true, besked: 'I har allerede Lanterneskoven Plus.' };
    return { ok: false, besked: 'Vi fandt ikke noget køb at gendanne.' };
  }

  self.LK.plus = { PLANER: PLANER, laes: laes, erGratis: erGratis, laasAktiv: laasAktiv, harPlus: harPlus, kanSpille: kanSpille, fraUrl: fraUrl, koeb: koeb, gendan: gendan };
})();
