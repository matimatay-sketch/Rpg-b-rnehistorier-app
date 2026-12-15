// Kataloget over historier. Motoren (index.html) og tools/tjek-historier.mjs læser det.
// Sagaen står i rækkefølge; månedshistorier får type 'maaned' og en udgivelsesdato 'udgives'.
LK.katalog([
  { id: 'lantern', fil: 'stories/lantern/historie.js', type: 'saga' },
  { id: 'maane', fil: 'stories/maane/historie.js', type: 'saga' },
  { id: 'vind', fil: 'stories/vind/historie.js', type: 'saga' },
  { id: 'fest', fil: 'stories/fest/historie.js', type: 'saga' },
  { id: '2026-11-pjuske-1', fil: 'stories/2026-11-pjuske-1/historie.js', type: 'maaned', udgives: '2026-11-06',
    serie: { id: '2026-11-pjuske', titel: 'Pjuskes efterårsliste' }, kapitel: 1, kapitler: 4 },
  { id: '2026-11-pjuske-2', fil: 'stories/2026-11-pjuske-2/historie.js', type: 'maaned', udgives: '2026-11-13',
    serie: { id: '2026-11-pjuske', titel: 'Pjuskes efterårsliste' }, kapitel: 2, kapitler: 4 },
  { id: '2026-11-pjuske-3', fil: 'stories/2026-11-pjuske-3/historie.js', type: 'maaned', udgives: '2026-11-20',
    serie: { id: '2026-11-pjuske', titel: 'Pjuskes efterårsliste' }, kapitel: 3, kapitler: 4 },
  { id: '2026-11-pjuske-4', fil: 'stories/2026-11-pjuske-4/historie.js', type: 'maaned', udgives: '2026-11-27',
    serie: { id: '2026-11-pjuske', titel: 'Pjuskes efterårsliste' }, kapitel: 4, kapitler: 4 },
  { id: '2026-12-julestjernen-1', fil: 'stories/2026-12-julestjernen-1/historie.js', type: 'maaned', udgives: '2026-12-04',
    serie: { id: '2026-12-julestjernen', titel: 'Julestjernen' }, kapitel: 1, kapitler: 4 },
  { id: '2026-12-julestjernen-2', fil: 'stories/2026-12-julestjernen-2/historie.js', type: 'maaned', udgives: '2026-12-11',
    serie: { id: '2026-12-julestjernen', titel: 'Julestjernen' }, kapitel: 2, kapitler: 4 },
  { id: '2026-12-julestjernen-3', fil: 'stories/2026-12-julestjernen-3/historie.js', type: 'maaned', udgives: '2026-12-18',
    serie: { id: '2026-12-julestjernen', titel: 'Julestjernen' }, kapitel: 3, kapitler: 4 },
  { id: '2026-12-julestjernen-4', fil: 'stories/2026-12-julestjernen-4/historie.js', type: 'maaned', udgives: '2026-12-25',
    serie: { id: '2026-12-julestjernen', titel: 'Julestjernen' }, kapitel: 4, kapitler: 4 },
  { id: '2027-01-hanefjed-1', fil: 'stories/2027-01-hanefjed-1/historie.js', type: 'maaned', udgives: '2027-01-01',
    serie: { id: '2027-01-hanefjed', titel: 'Solens hanefjed' }, kapitel: 1, kapitler: 5 },
  { id: '2027-01-hanefjed-2', fil: 'stories/2027-01-hanefjed-2/historie.js', type: 'maaned', udgives: '2027-01-08',
    serie: { id: '2027-01-hanefjed', titel: 'Solens hanefjed' }, kapitel: 2, kapitler: 5 }
]);
