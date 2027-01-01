// Builds the site into dist/.
//   node build.mjs            public site: fees appear only when approved in src/services.mjs
//   node build.mjs --review   review site, with the public version under /public-view
// On Vercel, preview deployments get the review site. Everything else gets the public site.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pages } from './src/pages.mjs';
import { shell, SITE } from './src/layout.mjs';
import { unapprovedAmounts } from './src/services.mjs';

const preview = process.argv.includes('--review') || process.env.VERCEL_ENV === 'preview';
const out = new URL('./dist/', import.meta.url).pathname;
const write = (file, text) => { mkdirSync(dirname(out + file), { recursive: true }); writeFileSync(out + file, text); };
const fileFor = (path) => (path.endsWith('.html') ? path.slice(1) : `${path.slice(1)}${path === '/' ? '' : '/'}index.html`);

rmSync(out, { recursive: true, force: true });
for (const dir of ['assets', 'css', 'fonts', 'js']) cpSync(new URL(`./${dir}`, import.meta.url).pathname, out + dir, { recursive: true });

function build({ base, review }) {
  for (const page of pages) {
    const ctx = { base, review, preview };
    const html = shell({ ...page, body: page.render(ctx) }, ctx);
    if (!review) {
      const leak = unapprovedAmounts().find((a) => new RegExp(`${a}(?![\\d,])`).test(html));
      if (leak) throw new Error(`Unapproved fee ${leak} would be public on ${page.path}`);
    }
    write(base.slice(1) + (base ? '/' : '') + fileFor(page.path), html);
  }
}

if (preview) {
  build({ base: '', review: true });
  build({ base: '/public-view', review: false });
  write('robots.txt', 'User-agent: *\nDisallow: /\n');
} else {
  build({ base: '', review: false });
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => p.path !== '/404.html').map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
}
console.log(`Built ${pages.length} pages (${preview ? 'review, plus public version in /public-view' : 'public'})`);
