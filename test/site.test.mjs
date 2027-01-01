// Builds both versions and checks links, page details, fees and retired wording.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { byId, careFor, inGroup, pilot, priceView, services, setups, setupTotal, totalView, unapprovedAmounts } from '../src/services.mjs';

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
  const old = /Starter|Growth|Most popular|Core [1-5]\b|plug-in|Company Brain|Triage Desk|Quote Pack|Front-Desk|Care Plan|Leak Snapshot|office hours|onboarding|founding|30-minute|week back|audit fee|Book a free|48-hour|one working day|biggest time drain|proposed, not|Five ways|specialist extras/i;
  for (const [file, html] of pub) {
    const text = html.replace(/starter template/gi, '').replaceAll('front-desk', ''); // the slug stays so older links work
    assert.ok(!old.test(text), `${file}: ${text.match(old)}`);
  }
});
const page = (f, list = pub) => list.find(([n]) => n === f)[1];
const CORE = ['audit', 'enquiries', 'quotes', 'documents', 'workspace', 'brief'];

test('six core services in the public order, everywhere they are listed', () => {
  assert.deepEqual(inGroup('core').map((s) => s.id), CORE);
  const links = (html) => [...html.matchAll(/href="(\/services\/[\w-]+)"/g)].map((m) => m[1]);
  const paths = CORE.map((i) => byId[i].path);
  const inOrder = (html, name) => assert.deepEqual(links(html).filter((l) => paths.includes(l)), paths, name);
  for (const [file, html] of pub) inOrder(html.slice(html.indexOf('<footer')), `${file} footer`);
  inOrder(page('index.html').split('Six ways we can help')[1].split('</section>')[0], 'home');
  inOrder(page('services.html').split('Core services')[1].split('</section>')[0], 'services');
  inOrder(page('prices.html').split('id="fees"')[1].split('</section>')[0], 'pricing');
  const group = page('contact.html').split('label="Core services"')[1].split('</optgroup>')[0];
  assert.deepEqual([...group.matchAll(/data-slug="([\w-]+)"/g)].map((m) => m[1]), CORE);
});
test('fees, conditional fees and totals', () => {
  const fees = Object.fromEntries(services.map((s) => [s.id, s.price.fee]));
  assert.deepEqual(fees, { audit: 950, enquiries: 2600, quotes: 2500, documents: 2800, workspace: 1850, brief: 1750, 'front-desk': [950, 1250], workshop: 1250, care: [300, 450] });
  assert.deepEqual([['quotes'], setups['inbox-quotes'], setups['workspace-inbox-quotes'], ['documents'], setups['workspace-documents']].map(setupTotal), [2500, 4100, 5950, 2800, 4650]);
  assert.equal(setupTotal(['enquiries', 'brief']), 3850);
  assert.equal(setupTotal(['documents', 'brief']), 4050);
  assert.equal(setupTotal(['quotes', 'brief']), 4250, 'quoting does not reduce the weekly brief');
  assert.equal(setupTotal(['workspace', 'workshop']), 2800);
  assert.deepEqual([pilot.fee, careFor], [650, { quotes: 300, 'inbox-quotes': 450 }]);
  const prices = page('prices.html');
  for (const a of ['€950', '€2,600', '€2,500', '€2,800', '€1,850', '€1,750', '€1,500', '€1,250', '€950–€1,250', '€650', '€300–€450', '€4,100', '€5,950', '€4,650', '€0 a month', '€300 a month', '€450 a month']) assert.ok(prices.includes(a), a);
  assert.match(prices, /no mandatory monthly payment/);
  for (const [f, html] of pub) for (const m of html.matchAll(/€1,500(.{0,60})/g)) assert.match(m[1], /when purchased with/, f);
});
test('approval control: an unapproved fee and its totals stay hidden', () => {
  const hidden = { kind: 'setup', fee: 777, approved: false };
  assert.ok(!priceView(hidden, false).main.includes('777'));
  assert.ok(priceView(hidden, true).proposed);
  assert.deepEqual(unapprovedAmounts([hidden, { fee: 888, approved: true }]), ['€777']);
  byId.quotes.price.approved = false;
  try {
    assert.ok(!/€/.test(totalView(setups['inbox-quotes'], false).main));
    assert.ok(unapprovedAmounts().includes('€4,100'));
  } finally { byId.quotes.price.approved = true; }
});
test('optional care is explained wherever an automation is priced', () => {
  for (const f of ['prices.html', 'services.html', 'trust.html', 'how-it-works.html', 'contact.html', 'industries/quote-follow-up/index.html', 'industries/accounting-bookkeeping/index.html', ...services.filter((s) => s.automation).map((s) => `${s.path.slice(1)}/index.html`)]) assert.match(page(f), /Monthly care is optional|no mandatory monthly payment/, f);
});
test('production files hold no preview parts; no link sits inside another', () => {
  for (const [f, text] of [...pub, ...pubExtra, ['css', readFileSync(`${root}css/styles.css`, 'utf8')]]) assert.ok(!/review-bar|public-view|noindex, nofollow"(?![\s\S]*Page not found)|\[TEST/.test(text), f);
  assert.ok(!existsSync(`${root}dist/public-view`));
  for (const [f, html] of pub) for (const m of html.matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)) assert.ok(!m[1].includes('<a '), f);
  const map = pubExtra[0][1];
  assert.equal(map.match(/<loc>/g).length, 20);
});
test('preview: labelled, not indexed, shows the same approved fees in both versions', () => {
  const all = build('--review');
  checkLinks(all);
  for (const [f, html] of all) { assert.match(html, /noindex/); assert.match(html, /review-bar/, f); }
  for (const f of ['prices.html', 'public-view/prices.html']) assert.ok(page(f, all).includes('€4,100'));
  build();
});
test('enquiry form: short labels keep the full submitted value', () => {
  const contact = page('contact.html');
  for (const [value, label] of [
    ['Customer Enquiry Management + Quote Preparation &amp; Follow-Up', 'Enquiry Management + Quoting'],
    ['Business AI Workspace Setup + Customer Enquiry Management + Quote Preparation &amp; Follow-Up', 'AI Workspace + Enquiries + Quoting'],
    ['Business AI Workspace Setup + Document Processing &amp; Data Extraction', 'AI Workspace + Documents'],
    ['Customer Enquiry Management + Missed Calls &amp; Customer Support', 'Enquiries + Missed Calls &amp; Support'],
    ['Signs, print, windows, doors or fire and security', 'Print, signage, windows, doors &amp; security'],
  ]) assert.match(contact, new RegExp(`<option value="${value.replaceAll('+', '\\+')}"[^>]*>${label.replaceAll('+', '\\+')}</option>`), label);
});
test('pricing: every jump link has a target, before the pilot', () => {
  const prices = page('prices.html');
  const nav = prices.split('<nav class="jump"')[1].split('</nav>')[0];
  const ids = [...nav.matchAll(/href="#([\w-]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, 7);
  for (const id of ids) assert.equal(prices.split(`id="${id}"`).length, 2, id);
  assert.ok(prices.indexOf('class="jump"') < prices.indexOf('id="pilot"') && prices.indexOf('id="pilot"') < prices.indexOf('id="fees"'));
});
const FOUR = /email[^<]{0,12}website (enquiry )?forms?[^<]{0,12}WhatsApp (Business|message)[^<]{0,12}(SMS|texts)/i;
test('all four channels are named wherever channel support is described, with no limits or per-channel charge', () => {
  for (const f of ['index.html', 'services.html', 'prices.html', 'industries/index.html', 'industries/quote-follow-up/index.html', 'industries/accounting-bookkeeping/index.html', ...['customer-enquiry-management', 'quote-follow-up', 'monitoring-support'].map((x) => `services/${x}/index.html`)]) assert.match(page(f), FOUR, f);
  for (const [f, html] of pub) assert.ok(!/one (email )?inbox|one web form|email or website form|one communication channel|up to three (enquiry )?channels|three-channel|new channels|channels[^<]{0,30}quoted separately/i.test(html), f);
  const prices = page('prices.html');
  assert.match(prices, /Four communication channels included/);
  for (const q of ['Which communication channels do you support?', 'Do I pay extra to connect more channels?', 'Can I keep my existing business phone number?', 'Can customers reply directly to text messages?', 'Can I use WhatsApp and SMS for quoting without purchasing enquiry management?', 'Will AI send messages without my approval?']) assert.equal(prices.split(q).length, 2, q);
  // Text replies stay conditional until an Irish provider has passed a send-and-reply test
  for (const [f, html] of pub) assert.ok(!/two-way SMS is configured|reply directly to text messages\?<\/h3><\/summary><p>Yes/i.test(html), f);
  for (const f of ['index.html', 'services.html', 'prices.html']) assert.match(page(f), /SMS depends on your number and provider/, f);
  for (const f of ['prices.html', 'services/customer-enquiry-management/index.html', 'services/quote-follow-up/index.html', 'industries/quote-follow-up/index.html', 'industries/accounting-bookkeeping/index.html']) assert.match(page(f), /We don’t promise incoming texts or text replies until/, f);
  assert.match(page('services/missed-calls-customer-support/index.html'), /Replying to the text itself isn’t available as standard/);
});
test('enquiry form: contact methods are optional native checkboxes', () => {
  const boxes = [...page('contact.html').matchAll(/<input type="checkbox" name="customer_contact_methods" value="([^"]+)">/g)].map((m) => m[1]);
  assert.deepEqual(boxes, ['Email', 'Website enquiry form', 'WhatsApp', 'SMS (text messages)', 'Phone calls', 'Other']);
});
test('renamed service: no old name, and "inbox" only means an email inbox', () => {
  for (const [f, text] of [...pub, ...pubExtra]) {
    const rest = text.replace(/service=(workspace-)?inbox-quotes/g, '').replace(/(data-slug="|\[')(workspace-)?inbox-quotes/g, '').replace(/email inbox/gi, '');
    assert.ok(!/inbox/i.test(rest), `${f}: ${rest.match(/.{0,40}inbox.{0,40}/i)}`);
  }
  const old = '/services/enquiry-inbox-management';
  const rule = JSON.parse(readFileSync(`${root}vercel.json`, 'utf8')).redirects.find((r) => r.source === old);
  assert.deepEqual(rule, { source: old, destination: byId.enquiries.path, statusCode: 301 });
  assert.ok(page('services/customer-enquiry-management/index.html').includes('<link rel="canonical" href="https://levinnovations.ie/services/customer-enquiry-management">'));
  assert.ok(pubExtra[0][1].includes('/services/customer-enquiry-management<'));
});
