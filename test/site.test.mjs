// Builds both versions and checks links, page details, fees and retired wording.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { services, unapprovedAmounts } from '../src/services.mjs';

const root = new URL('..', import.meta.url).pathname;
const env = { ...process.env, VERCEL_ENV: '' };
const files = () => readdirSync(`${root}dist`, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => [f, readFileSync(`${root}dist/${f}`, 'utf8')]);
const build = (...args) => { execFileSync('node', ['build.mjs', ...args], { cwd: root, env }); return files(); };
const pub = build();
const pubExtra = ['sitemap.xml', 'robots.txt', 'js/tools.js', 'js/main.js', 'js/logic.js'].map((f) => [f, readFileSync(`${root}dist/${f}`, 'utf8')]);

const target = (path) => [path, `${path}/index.html`, path === '/' ? 'index.html' : path].map((p) => `${root}dist/${p.replace(/^\//, '')}`).find((p) => existsSync(p) && /\.\w+$/.test(p));
function checkLinks(list) {
  for (const [file, html] of list) {
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(url)) continue;
      const [path, hash] = url.split('#');
      const dest = path ? target(path.split('?')[0]) : `${root}dist/${file}`;
      assert.ok(dest, `${file} links to missing ${url}`);
      if (hash) assert.match(readFileSync(dest, 'utf8'), new RegExp(`id="${hash}"`), `${file} links to missing ${url}`);
    }
  }
}

test('public version: no unapproved fee anywhere', () => {
  for (const [file, text] of [...pub, ...pubExtra]) for (const a of unapprovedAmounts()) assert.ok(!new RegExp(`${a}(?![\\d,])`).test(text), `${a} in ${file}`);
});
test('public version: links work', () => checkLinks(pub));
test('titles and descriptions are unique, one h1, no skipped headings', () => {
  for (const re of [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/, /rel="canonical" href="(.*?)"/]) {
    const all = pub.map(([, h]) => h.match(re)[1]);
    assert.equal(new Set(all).size, all.length);
  }
  for (const [file, html] of pub) {
    const levels = [...html.matchAll(/<h([1-6])/g)].map((m) => +m[1]);
    assert.equal(levels.filter((l) => l === 1).length, 1, file);
    levels.forEach((l, i) => assert.ok(!i || l - levels[i - 1] <= 1, `${file}: h${levels[i - 1]} then h${l}`));
  }
});
test('retired and internal wording is gone', () => {
  const old = /Starter|Growth|Most popular|Core [1-5]\b|plug-in|Company Brain|Triage Desk|Quote Pack|Front-Desk|Care Plan|Leak Snapshot|office hours|onboarding|founding|30-minute|week back|audit fee/i;
  for (const [file, html] of pub) {
    const text = html.replace(/starter template/gi, '').replaceAll('front-desk', ''); // the slug stays so older links work
    assert.ok(!old.test(text), `${file}: ${text.match(old)}`);
  }
});
test('review version: shows every proposed fee, is labelled and is not indexed', () => {
  const all = build('--review');
  checkLinks(all);
  const prices = all.find(([f]) => f === 'prices.html')[1];
  for (const s of services) if (s.price.amount) assert.ok(prices.includes(s.price.amount), s.id);
  for (const [f, html] of all) {
    assert.match(html, /noindex/);
    if (f.startsWith('public-view')) for (const a of unapprovedAmounts()) assert.ok(!new RegExp(`${a}(?![\\d,])`).test(html), `${a} in ${f}`);
  }
  build();
});
