import { byId, CHANNELS, inGroup, priceView, services, setups, setupName, totalView, unapprovedAmounts } from './services.mjs';

export const SITE = 'https://levinnovations.ie';
export const EMAIL = 'hello@levinnovations.ie';

const svg = (d, w = 2, stroke = 'currentColor') => `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const icons = {
  mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  quote: svg('<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  doc: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'),
  tick: svg('<path d="M20 6 9 17l-5-5"/>', 2.5, '#14B8A6'),
  tickDark: svg('<path d="M20 6 9 17l-5-5"/>', 2.5, '#1F2D5C'),
  people: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>', 2.2, '#14B8A6'),
  shield: svg('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>', 2.2, '#14B8A6'),
  pin: svg('<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
  form: svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h3"/>'),
  chat: svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5Z"/>'),
  sms: svg('<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1Z"/><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01"/>'),
  phone: svg('<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
};
const mark = (fill) => `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M39.13 0H66.34C79.57 0 88.4 9.56 86.92 22.79L70.01 180.15C68.54 191.91 59.72 200 47.95 200H20.75C7.51 200 -1.31 190.44 0.16 177.21L17.07 19.85C18.54 8.09 27.37 0 39.13 0Z" fill="${fill}"/><path d="M183.25 157.35H50.9C41.96 157.35 34.72 164.6 34.72 173.53V183.82C34.72 192.76 41.96 200 50.9 200H183.25C192.18 200 199.42 192.76 199.42 183.82V173.53C199.42 164.6 192.18 157.35 183.25 157.35Z" fill="${fill}"/><circle cx="147.22" cy="108.09" r="49.26" fill="#14B8A6"/></svg>`;
export { mark };

export const esc = (s) => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export const NAV = [
  ['/services.html', 'Services'], ['/industries', 'Industries'], ['/how-it-works.html', 'How it works'],
  ['/prices.html', 'Pricing'], ['/about.html', 'About'], ['/trust.html', 'Trust & data protection'],
];

const FOOTER = { audit: 'Workflow audit', enquiries: 'Enquiry management', quotes: 'Quoting &amp; follow-up', documents: 'Document processing', workspace: 'AI workspace', brief: 'Weekly brief' };

export const contact = (interest, extra = '') => `/contact.html?service=${interest}${extra}`;
export const btn = (href, label, kind = 'primary') => `<a class="btn btn--${kind}" href="${href}">${label}</a>`;
export const link = (href, label) => `<a class="text-link" href="${href}">${label} <span aria-hidden="true">→</span></a>`;
export const checks = (items, cls = '') => `<ul class="check-list ${cls}">${items.map((i) => `<li><span>${esc(i)}</span></li>`).join('')}</ul>`;
export const pageHero = (eyebrow, h1, lead, after = '') => `<div class="hero"><section class="page-hero-copy">
  <p class="eyebrow">${eyebrow}</p>
  <h1>${h1}</h1>
  <p class="lead">${lead}</p>${after}
</section></div>`;
export const head = (eyebrow, h2, lead = '') => `<div class="section-head"><p class="eyebrow">${eyebrow}</p><h2>${h2}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
export const section = (inner, { petal, dark, id, tight } = {}) => `<section class="section${petal ? ' section--petal' : ''}${dark ? ' section--dark' : ''}${tight ? ' section--tight' : ''}"${id ? ` id="${id}"` : ''}><div class="container">${inner}</div></section>`;
export const cta = (h2, text, actions) => `<div class="cta-panel"><div class="copy"><h2>${h2}</h2><p class="lead">${text}</p></div><div class="action">${actions}</div></div>`;

export const sample = (s, heading = 'h3') => `<div class="sample">
  <p class="sample-label">Illustrative example</p>
  <${heading} class="sample-title">${esc(s.title)}</${heading}>
  <dl>${s.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  <p class="status-chip">${esc(s.status)}</p>
</div>`;

export const CARE_SHORT = 'Monthly care is optional and charged separately. You can run the setup yourself after handover.';
export const CARE_FULL = '<strong>There is no mandatory monthly payment to Lev Innovations.</strong> Your one-off setup includes testing, training and a written handover. You own the setup and can run it yourself. If you would like us to monitor it, investigate issues and make ongoing improvements, you can choose monthly care. You can cancel care with 30 days’ notice and keep your setup. You pay any software, AI, API and messaging charges directly to the providers.';
export const TIMING = 'Delivery times are estimates. They start on the agreed project start date, once the access and materials we need are available.';
const CHANNEL_ICONS = [icons.mail, icons.form, icons.chat, icons.sms];
export const channelRow = `<ul class="channels" aria-label="Supported communication channels">${CHANNELS.map((c, i) => `<li>${CHANNEL_ICONS[i]}${c}</li>`).join('')}</ul>`;
export const CHANNEL_COSTS = 'WhatsApp Business and SMS depend on suitable accounts, provider support and technical checks. We don’t promise incoming texts or text replies until they’ve been tested with your setup. If they aren’t available, we can use WhatsApp Business or a callback form instead. Third-party subscriptions, messaging fees and telephone number charges may apply. We confirm any expected costs with you before work begins.';
export const SMS_NOTE = 'SMS depends on your number and provider. We check what’s possible before work begins.';
export const CHANNEL_SHORT = 'Email, website forms, WhatsApp Business and SMS are included in the setup fee. There’s no extra setup charge for using more of them.';
export const CALL_LABEL = 'Request a free call';

const tag = (p) => `<span class="price-amt"><b>${p.main}</b>${[p.unit, ...p.notes].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join('')}${p.proposed ? '<span class="proposed">Proposed, not approved</span>' : ''}</span>`;
export const priceTag = (s, review) => tag(priceView(s.price, review));
// A list of services where the whole row opens the service page
export const serviceRows = (list, review, { prices = true, ids = false, intros = false } = {}) => `<div class="price-list">${list.map((s) => `<a class="price-row" href="${s.path}"${ids ? ` id="${s.id}"` : ''}><span class="price-name"><b>${esc(s.name)}</b><span>${esc((intros && (s.card || s.intro)) || s.short)}</span></span>${prices ? priceTag(s, review) : '<span class="price-amt" aria-hidden="true">→</span>'}</a>`).join('')}</div>`;

// Rows with a price and their own action. The name opens the service page, the button opens the form.
const askRow = (name, lines, price, href, label, about) => `<li class="price-row price-row--ask"><div class="price-name">${name}${lines.filter(Boolean).map((l) => `<span>${l}</span>`).join('')}</div>${tag(price)}<a class="btn btn--outline btn--small" href="${href}">${label}<span class="sr-only"> ${esc(about)}</span></a></li>`;
const nameLink = (s) => `<a class="price-link" href="${s.path}">${esc(s.name)}</a>`;
export const feeRows = (list, review) => `<ul class="price-list">${list.map((s) => askRow(nameLink(s), [esc(s.formal || s.short), s.timing && s.group === 'core' && `Estimated delivery: ${s.timing}`], priceView(s.price, review), contact(s.id), s.id === 'care' ? 'Ask about support' : 'Request a quote', s.id === 'care' ? '' : `for ${s.name}`)).join('')}</ul>`;
// Suggested combinations: [customer need, service or setup id, industry]
// Examples of messages: [message, channel, what is prepared]
export const messageRows = (rows) => `<ul class="price-list message-list">${rows.map(([said, channel, then]) => `<li class="price-row"><span class="price-name"><b>${said}</b><span><strong>${channel}.</strong> ${then}</span></span></li>`).join('')}</ul>`;
export const setupRows = (rows, review) => `<ul class="price-list">${rows.map(([need, id, industry]) => {
  const ids = setups[id] || [id];
  return askRow(`<b>${esc(need)}</b>`, [ids.map((i) => `<a class="text-link" href="${byId[i].path}">${esc(byId[i].name)}</a>`).join(' + ')], totalView(ids, review), contact(id, industry ? `&industry=${industry}` : ''), 'Request a quote', `for ${setupName(ids)}`);
}).join('')}</ul><p class="list-note">Totals are one-off setup fees. They exclude VAT, monthly care, software and messaging charges. ${rows.some(([, id]) => (setups[id] || [id]).some((i) => byId[i].channels)) ? `${CHANNEL_SHORT} ` : ''}${CARE_SHORT}</p>`;

export function shell({ path, title, description, body, module, jsonld }, { base, review, preview }) {
  const canonical = SITE + (path === '/' ? '/' : path);
  const current = (href) => (href === path ? ' aria-current="page"' : (href === '/industries' && path.startsWith('/industries/')) || (href === '/services.html' && path.startsWith('/services/')) ? ' aria-current="true"' : '');
  const other = base ? path : `/public-view${path === '/' ? '' : path}`;
  const banner = !preview ? '' : `<style>.review-bar{background:#FDE68A;color:#1F2D5C;padding:10px 24px;text-align:center;font-size:15px}.review-bar a{text-decoration:underline;color:#1F2D5C;font-weight:600}</style><aside class="review-bar" aria-label="Preview notice">${base
    ? `<strong>Preview of the public version.</strong> This is what visitors would see. <a data-raw href="${other}">See the review version</a>`
    : `<strong>Private preview.</strong> ${unapprovedAmounts().length ? 'Fees marked “proposed” aren’t approved and won’t be published.' : 'All fees shown are approved.'} <a data-raw href="${other}">See the public version</a>`}</aside>`;
  const html = `<!doctype html>
<html lang="en-IE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${preview || path === '/404.html' ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lev Innovations">
<meta property="og:locale" content="en_IE">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/assets/social.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Lev Innovations. AI consulting and automation for Irish SMEs.">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#FCF5F7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1530" media="(prefers-color-scheme: dark)">
<script>document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/outfit-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/styles.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ''}</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
${banner}
<header class="site-header">
  <div class="container">
    <nav class="nav" aria-label="Main">
      <a class="logo" href="/" aria-label="Lev Innovations home">${mark('currentColor')}<span>lev <span>innovations</span></span></a>
      <div class="nav-links" id="nav-links">${NAV.map(([h, l]) => `<a href="${h}"${current(h)}>${esc(l)}</a>`).join('')}<a class="mobile-only" href="/contact.html"${current('/contact.html')}>Get started</a></div>
      <div class="nav-actions">
      <button class="theme-toggle" type="button" aria-label="Switch to dark mode">${svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>')}${svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>')}</button>
      <a class="btn btn--primary nav-cta" href="/contact.html">Get started</a>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">${svg('<path d="M4 7h16M4 12h16M4 17h10"/>')}</button>
      </div>
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="logo" href="/" aria-label="Lev Innovations home">${mark('#FFFFFF')}<span>lev <span>innovations</span></span></a>
        <p>AI prepares the drafts.<br>Your team decides what goes out.</p>
        <span class="contact">Dublin, Ireland · <a href="mailto:${EMAIL}">${EMAIL}</a></span>
      </div>
      <div class="footer-cols">
        <div><span class="eyebrow">Services</span><a href="/services.html">All services</a>${inGroup('core').map((c) => `<a href="${c.path}">${FOOTER[c.id]}</a>`).join('')}<a href="/prices.html">Pricing</a></div>
        <div><span class="eyebrow">Industries</span><a href="/industries/quote-follow-up">Signs, print, doors &amp; security</a><a href="/industries/accounting-bookkeeping">Accounting &amp; bookkeeping</a><a href="/industries#other">Other businesses</a></div>
        <div><span class="eyebrow">Company</span><a href="/how-it-works.html">How it works</a><a href="/trust.html">Trust &amp; data protection</a><a href="/about.html">About</a><a href="/contact.html">Get started</a></div>
      </div>
    </div>
    <div class="footer-bottom"><span>© <span data-year>2027</span> Lev Innovations. Made in Dublin.</span><span><a href="/trust.html">Trust &amp; data protection</a> · <a href="/privacy.html">Privacy</a></span></div>
  </div>
</footer>
<script src="/js/main.js" defer></script>
${module ? '<script type="module" src="/js/tools.js"></script>\n' : ''}</body>
</html>
`;
  // Page links get the version's folder; shared files and the version switch don't.
  return html.replace(/(<a (?![^>]*data-raw)[^>]*href=")(\/(?!\/)[^"]*)"/g, (_, a, h) => `${a}${base}${h === '/' && base ? '' : h}"`);
}
export { services };
