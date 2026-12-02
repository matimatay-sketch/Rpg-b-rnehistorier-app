// Lanterneskoven Plus: låsen er slået fra som standard; med ?plus=demo er Del 2-4 og kapitel 2+ låst,
// Plus-siden har en forældrespærre, og et (demo)køb låser op.
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { chromium } = require('playwright');
const { startServer } = require('../helpers/server.cjs');
const { aabnHistorie, startHistorie, tilForsiden } = require('../helpers/forside.cjs');

let server, browser;
before(async () => { server = await startServer(); browser = await chromium.launch(); });
after(async () => { if (browser) await browser.close(); if (server) server.stop(); });

const HELT = {
  id: 'h1', name: 'Asta', skin: '#F6D3B8', cloak: '#2F6A9E', hat: 'ingen', hatCol: '#2C7A4B', hair: 'kort', hairCol: '#2A1D14',
  eyes: 'prik', brows: 'rolig', mouth: 'smil', spots: 'ingen', gear: 'ingen', pat: 'ingen', acc: 'ingen', bgc: 'none',
  stats: { Mod: 1, List: 1, Venlighed: 1, Fantasi: 1, Humor: 1, Nysgerrighed: 1 }, pts: 0, lastMonth: 999999, bonusMonth: -1, stories: 0, magic: 'gnist', magic2: ''
};

// Math.random = 0 giver forældrespærren "6 gange 6".
async function nySide() {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  await context.addInitScript((lib) => {
    try { localStorage.setItem('lk-heroes', lib); localStorage.setItem('lk-welcomed', '1'); localStorage.setItem('lk-prefs', '{"bevaeg":false}'); } catch (e) {}
    Math.random = () => 0;
  }, JSON.stringify({ heroes: [HELT], play: { h1: true }, world: {} }));
  const page = await context.newPage();
  const fejl = [];
  page.on('pageerror', e => fejl.push(e.message));
  return { context, page, fejl };
}

test('uden demo er intet låst', async () => {
  const { context, page, fejl } = await nySide();
  await page.goto(server.base + 'index.html');
  await tilForsiden(page);
  assert.equal(await page.locator('#stien .st.plus').count(), 0);
  await aabnHistorie(page, 'maane');
  assert.equal((await page.textContent('#ark-start')).trim(), 'Start eventyret');
  assert.deepEqual(fejl, []);
  await context.close();
});

test('med ?plus=demo: lås, forældrespærre og køb', async () => {
  const { context, page, fejl } = await nySide();
  await page.goto(server.base + 'index.html?plus=demo');
  await tilForsiden(page);
  // Del 1 er gratis, Del 2-4 er låst.
  assert.equal(await page.locator('#stien .st.plus[data-story="lantern"]').count(), 0);
  for (const id of ['maane', 'vind', 'fest']) assert.equal(await page.locator('#stien .st.plus[data-story="' + id + '"]').count(), 1, id);
  await aabnHistorie(page, 'maane');
  assert.equal((await page.textContent('#ark-start')).trim(), 'Lås op med Plus');
  await page.click('#ark-start');
  await page.waitForSelector('.plus-side h2');
  // Forældrespærren: forkert svar giver et nyt regnestykke, rigtigt svar viser priserne.
  await page.click('#plus-voksen');
  assert.match(await page.textContent('#gate-q'), /6 gange 6/);
  await page.fill('#gate-svar', '35');
  await page.click('#gate-ok');
  assert.match(await page.textContent('#gate-besked'), /ikke rigtigt/);
  assert.equal(await page.locator('.plan').count(), 0);
  await page.fill('#gate-svar', '36');
  await page.press('#gate-svar', 'Enter');
  await page.waitForSelector('.plan[data-plan="aar"][aria-pressed="true"]');
  assert.equal((await page.textContent('#plus-koeb')).trim(), 'Start 7 dages gratis prøve');
  await page.click('.plan[data-plan="maaned"]');
  assert.equal((await page.textContent('#plus-koeb')).trim(), 'Køb Plus');
  await page.click('#plus-koeb');
  await page.waitForSelector('.plus-ok');
  assert.match(await page.textContent('.plus-ok'), /låst op/);
  // Plus huskes, og alt er låst op.
  await page.reload();
  await tilForsiden(page);
  assert.equal(await page.locator('#stien .st.plus').count(), 0);
  await aabnHistorie(page, 'maane');
  assert.equal((await page.textContent('#ark-start')).trim(), 'Start eventyret');
  // ?plus=fra rydder demo og Plus.
  await page.goto(server.base + 'index.html?plus=fra');
  await tilForsiden(page);
  assert.equal(await page.locator('#stien .st.plus').count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem('lk-plus')), '{}');
  assert.deepEqual(fejl, []);
  await context.close();
});

test('med ?plus=demo fører "næste del" på slutskærmen til Plus', async () => {
  const { context, page, fejl } = await nySide();
  await page.goto(server.base + 'index.html?plus=demo');
  await startHistorie(page, 'lantern', 'raev');
  // Den korteste vej: gåden hos Moll, så Lanternetræet og vennerne.
  await page.click('#choices button:has-text("Følg med Uffe")');
  await page.click('#choices button:has-text("jordbunken")');
  await page.click('#choices button:has-text("En bog")');
  await page.click('#choices button');
  await page.click('#choices button:has-text("Lanternetræet")');
  await page.click('#choices button:has-text("Råb på skovens venner")');
  await page.waitForSelector('#nextstory');
  assert.equal((await page.textContent('#nextstory')).trim(), 'Næste del: lås op med Plus');
  await page.click('#nextstory');
  await page.waitForSelector('.plus-side h2');
  assert.deepEqual(fejl, []);
  await context.close();
});

test('forhåndsvisningen er aldrig låst', async () => {
  const { context, page, fejl } = await nySide();
  await page.goto(server.base + 'index.html?plus=demo&preview=2026-12-julestjernen-2');
  await page.waitForSelector('#stage .story');
  assert.equal(await page.locator('.plus-side').count(), 0);
  assert.deepEqual(fejl, []);
  await context.close();
});
