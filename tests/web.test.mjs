import { test } from 'node:test';
import assert from 'node:assert';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const rod = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(rod, 'dist');

test('tools/byg-web.sh giver alle de filer, service workeren skal gemme, og ikke tests og docs', () => {
  execFileSync('sh', [resolve(rod, 'tools/byg-web.sh')], { stdio: 'pipe' });
  const sw = readFileSync(resolve(rod, 'sw.js'), 'utf8');
  const shell = sw.slice(sw.indexOf('const SHELL = ['), sw.indexOf('];', sw.indexOf('const SHELL = ['))).match(/'\.\/[^']*'/g).map(s => s.slice(3, -1));
  assert.ok(shell.length > 10, 'fandt SHELL i sw.js');
  for (const f of shell) assert.ok(existsSync(resolve(dist, f || 'index.html')), 'mangler i dist/: ' + (f || './'));
  // Alle historier i kataloget, også de kommende.
  const katalog = readFileSync(resolve(rod, 'stories/katalog.js'), 'utf8').match(/fil: '([^']+)'/g).map(s => s.slice(6, -1));
  for (const f of katalog) assert.ok(existsSync(resolve(dist, f)), 'mangler i dist/: ' + f);
  for (const f of ['tests', 'docs', 'tools', '.claude', '.github', 'README.md']) assert.ok(!existsSync(resolve(dist, f)), 'skal ikke udgives: ' + f);
  assert.match(readFileSync(resolve(dist, '_headers'), 'utf8'), /\/sw\.js\n\s+Cache-Control: no-cache/);
});

test('wrangler.jsonc udgiver dist/ under navnet lanterneskoven', () => {
  const tekst = readFileSync(resolve(rod, 'wrangler.jsonc'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  const k = JSON.parse(tekst);
  assert.equal(k.name, 'lanterneskoven');
  assert.equal(k.assets.directory, './dist');
  assert.equal(k.main, undefined, 'kun statiske filer, ingen Worker-kode endnu');
});
