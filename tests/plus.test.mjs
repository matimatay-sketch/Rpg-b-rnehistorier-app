import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { indlaes } from './helpers/indlaes.mjs';

const { LK } = indlaes(['js/plus.js']);
const P = LK.plus;
const saga = { type: 'saga' };
const kap = (n) => ({ type: 'maaned', serie: { id: 's', titel: 'S' }, kapitel: n, kapitler: 4 });

test('gratis: sagaens Del 1 og kapitel 1 af en serie, og månedshistorier uden serie', () => {
  assert.equal(P.erGratis(saga, 1), true);
  assert.equal(P.erGratis(saga, 2), false);
  assert.equal(P.erGratis(kap(1)), true);
  assert.equal(P.erGratis(kap(2)), false);
  assert.equal(P.erGratis({ type: 'maaned', udgives: '2026-12-01' }), true);
  assert.equal(P.erGratis(undefined), true);
});

test('låsen er slået fra for alle, indtil betalingen virker', () => {
  const kilde = readFileSync(new URL('../js/plus.js', import.meta.url), 'utf8');
  assert.match(kilde, /var LAAS_SLAAET_TIL = false;/, 'Slå først låsen til, når Google Play Billing virker');
  assert.equal(P.laasAktiv({}), false);
  assert.equal(P.kanSpille(saga, 4, {}), true);
});

test('demo slår låsen til, og kun Plus låser op', () => {
  assert.equal(P.laasAktiv({ demo: true }), true);
  assert.equal(P.kanSpille(saga, 1, { demo: true }), true);
  assert.equal(P.kanSpille(saga, 2, { demo: true }), false);
  assert.equal(P.kanSpille(kap(3), 0, { demo: true }), false);
  assert.equal(P.kanSpille(kap(3), 0, { demo: true, aktiv: true }), true);
});

test('Plus med udløbsdato gælder kun indtil da', () => {
  const d = { demo: true, aktiv: true, udloeber: '2027-01-01T00:00:00Z' };
  assert.equal(P.harPlus(d, new Date('2026-12-31T12:00:00Z')), true);
  assert.equal(P.harPlus(d, new Date('2027-01-02T00:00:00Z')), false);
});

test('?plus=demo og ?plus=fra; andre værdier ændrer intet', () => {
  assert.deepEqual(P.fraUrl('demo'), { demo: true });
  assert.deepEqual(P.fraUrl('fra'), {});
  assert.equal(P.fraUrl(null), null);
  assert.equal(P.fraUrl('betalt'), null);
});

test('køb virker kun i demo, indtil Google Play Billing er koblet på', () => {
  const nu = new Date('2026-12-02T10:00:00Z');
  const demo = P.koeb('aar', { demo: true }, nu);
  assert.equal(demo.ok, true);
  assert.equal(P.harPlus(demo.data, nu), true);
  assert.equal(demo.data.plan, 'aar');
  assert.equal(P.koeb('aar', {}, nu).ok, false);
  assert.equal(P.koeb('ukendt', { demo: true }, nu).ok, false);
});

test('laes tåler tom og ødelagt tilstand', () => {
  assert.deepEqual(P.laes(null), {});
  assert.deepEqual(P.laes('ikke json'), {});
  assert.deepEqual(P.laes('{"demo":true}'), { demo: true });
});
