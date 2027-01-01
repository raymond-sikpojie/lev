import { byId } from './services.mjs';
import { btn, checks, contact, cta, esc, head, link, pageHero, priceTag, section } from './layout.mjs';

const Q = (i) => contact(i, '&industry=quotes');
const A = (i) => contact(i, '&industry=accounting');

const overview = () => pageHero('Industries', 'Examples for your kind of business', 'We work with Irish small and medium-sized businesses in any sector. Two have detailed examples you can try.')
  + section(`<div class="grid grid-2"><article class="card"><p class="eyebrow">Signs, print, windows and doors</p><h2 class="h-card">Which quotes are still waiting for a reply?</h2><p>Enquiries wait, and sent quotes go quiet. See how a request moves from the inbox to an approved follow-up.</p><div class="card-actions">${btn('/industries/quote-follow-up#quote-check', 'Check my quote follow-up')}${link('/industries/quote-follow-up', 'See the page')}</div></article>
  <article class="card"><p class="eyebrow">Accounting and bookkeeping</p><h2 class="h-card">Which client documents are you still retyping?</h2><p>Some documents don’t suit your current software. See how details are read, checked and queued for review.</p><div class="card-actions">${btn('/industries/accounting-bookkeeping#demo', 'Try the document demo')}${link('/industries/accounting-bookkeeping', 'See the page')}</div></article></div>`)
  + section(head('Other businesses', 'Not on the list? The work is often the same', 'These problems come up in most sectors, and every service is open to you.') + `<div class="price-list">${[['Enquiries go unanswered', 'enquiries'], ['We retype the same information', 'documents'], ['We miss calls', 'front-desk'], ['Meeting decisions get lost', 'brief'], ['Staff are unsure how to use AI', 'workspace'], ['We don’t know where the time goes', 'audit']].map(([t, i]) => `<a class="price-row" href="${byId[i].path}"><span class="price-name"><b>${t}</b><span>${esc(byId[i].name)}</span></span><span class="price-amt" aria-hidden="true">→</span></a>`).join('')}</div><p class="center-btn">${btn('/services.html', 'See all services', 'outline')} ${btn(contact('unsure'), 'Tell us about a task')}</p>`, { petal: true, id: 'other' });

const nextLinks = (pairs) => `<ul class="next-links">${pairs.map(([h, l]) => `<li>${link(h, l)}</li>`).join('')}</ul>`;

const quotePage = ({ review }) => pageHero('For sign makers, printers, and window and door firms', 'Which quotes are still waiting for a reply?', 'We help you answer enquiries sooner and follow up on every quote. AI prepares the drafts. Your team checks and sends them.', `<div class="btn-row">${btn('#quote-check', 'Get a free quote leak check')}${btn('#demo', 'See how it works', 'outline')}</div>`)
  + section(head('Free quote leak check', 'How much is waiting for a follow-up?', 'Three rough figures are enough. Everything is worked out in your browser, and nothing is sent to us.') + `<div class="calc" data-tool="calculator">
  <form class="calc-form" novalidate>
    <label class="field">Quotes you send in a month<input name="quotes" type="text" inputmode="numeric" autocomplete="off" aria-describedby="c-quotes"><span class="field-error" id="c-quotes"></span></label>
    <label class="field">Percentage that don’t get a follow-up<input name="percent" type="text" inputmode="decimal" autocomplete="off" aria-describedby="h-percent c-percent"><small id="h-percent">A number from 0 to 100. Your best guess is fine.</small><span class="field-error" id="c-percent"></span></label>
    <label class="field">Average value of a quote, in euro<input name="value" type="text" inputmode="decimal" autocomplete="off" aria-describedby="c-value"><span class="field-error" id="c-value"></span></label>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Work it out</button><button class="btn btn--outline" type="reset">Reset</button></div>
  </form>
  <div class="calc-result"><p class="sample-label">Estimate</p><div data-result role="status"><p class="calc-wait">Your estimate will appear here.</p></div>
  <p>This is the estimated value of quotes without a follow-up. It does not tell you how much revenue you have lost or could recover.</p>${btn(Q('quotes'), 'Discuss my follow-up process')}</div>
  <p class="calc-fallback">The calculator needs JavaScript. To work it out yourself, multiply your monthly quotes by the percentage without a follow-up and divide by 100. Then multiply by your average quote value. For example, 40 quotes, 25% and €2,000 gives 10 quotes worth €20,000.</p>
</div>`, { id: 'quote-check' })
  + section(head('Interactive example', 'Follow one request from inbox to outcome') + `<div class="demo" data-tool="quote-demo"><p class="demo-label">Interactive example using fictional data</p><div class="demo-stage"></div>
  <details class="demo-text" open><summary>Read this example as text</summary><ol>
  <li>Ciara at a fictional café asks for 20 shop signs but doesn’t give the size. The request is logged and assigned to Aoife.</li>
  <li>A reply asking for the width and height is drafted. Aoife approves it and sends it.</li>
  <li>Ciara replies with 600 × 400 mm. That size is on the approved price list, so a standard quote is drafted. Aoife checks it and sends it. A bespoke size would go to the estimator.</li>
  <li>Three days later there’s no reply. A follow-up is drafted and waits for Aoife’s approval. Drafts for days 7 and 14 follow the same rule. A later draft is never prepared while an earlier one is unsent.</li>
  <li>Ciara replies, so the remaining follow-ups stop. They would also stop if she opted out, or if the quote was marked won or lost.</li></ol></details>
  <p class="demo-exit">${link(Q('quotes'), 'Discuss my follow-up process')}</p></div>`, { petal: true, id: 'demo' })
  + section(head('What we set up', 'Enquiries and quotes in one process') + `<div class="detail"><div class="detail-main">${checks(['Each request goes to a named person', 'Missing sizes, materials or dates are asked for in a draft reply', 'Follow-ups are drafted for days 3, 7 and 14 after the quote is sent', 'Follow-ups stop on a reply, an opt-out, a win or a loss', 'You get a weekly list of quiet quotes, each with a status'])}</div>
  <div class="detail-side"><div class="card"><h3>You choose one route</h3><p>We either draft standard quotes from your approved price list, or import quotes you’ve already sent. Your quoting software stays in place.</p></div><div class="card"><h3>Bespoke work goes to a person</h3><p>Anything that isn’t on the price list goes to your estimator, with the details already collected.</p></div><div class="card"><h3>What to measure</h3><p>Response time, overdue quotes and the share of quotes followed up. We don’t promise extra sales.</p></div></div></div>`)
  + section(head('Services and pricing', 'What you’d need') + `<div class="price-list"><a class="price-row" href="${byId.enquiries.path}"><span class="price-name"><b>${esc(byId.enquiries.name)}</b><span>The starting point. It covers enquiries up to the point where you quote.</span></span>${priceTag(byId.enquiries, review)}</a><a class="price-row" href="${byId.quotes.path}"><span class="price-name"><b>${esc(byId.quotes.name)}</b><span>An extra to Enquiry &amp; Inbox Management. Not sold on its own.</span></span>${priceTag(byId.quotes, review)}</a></div>` + nextLinks([['/prices.html', 'How pricing works'], ['/trust.html#approvals', 'What your team approves'], [Q('quotes'), 'Ask about quote follow-up']]), { petal: true })
  + section(cta('Want to see it with your own kind of quote?', 'Request a free 48-hour sample. We agree suitable sample material with you first, so please send only your contact details for now.', btn(Q('sample'), 'Request a free 48-hour sample') + `<a class="text-link" href="${Q('call')}">Book a free call</a>`));

const statement = `<div class="table-scroll" tabindex="0" role="region" aria-label="Fictional sales statement"><table class="data"><caption>Sales statement, December 2026</caption><thead><tr><th scope="col">Date</th><th scope="col">Reference</th><th scope="col">Item</th><th scope="col">Net</th><th scope="col">VAT</th><th scope="col">Total</th></tr></thead><tbody>
<tr><td>2 Dec</td><td>TW-1041</td><td>Shelving</td><td>400.00</td><td>92.00</td><td>492.00</td></tr>
<tr><td>9 Dec</td><td>(blank)</td><td>Display unit</td><td>260.00</td><td>59.80</td><td>319.80</td></tr>
<tr><td>16 Dec</td><td>TW-1043</td><td>Counter unit</td><td>600.00</td><td>138.00</td><td>738.00</td></tr>
<tr><td>16 Dec</td><td>TW-1043</td><td>Counter unit</td><td>600.00</td><td>138.00</td><td>738.00</td></tr>
<tr><td>22 Dec</td><td>TW-1045</td><td>Shelving</td><td>320.00</td><td>73.60</td><td>393.60</td></tr></tbody>
<tfoot><tr><th scope="row" colspan="3">Statement total</th><td>1,580.00</td><td>363.40</td><td>1,943.40</td></tr></tfoot></table></div>`;

const accountingPage = ({ review }) => pageHero('For accounting and bookkeeping practices', 'Which client documents are you still retyping?', 'We help with the recurring documents your current software struggles to read. The details are extracted and checked, and your staff review them before use.', `<div class="btn-row">${btn('#demo', 'Try the document demo')}${btn(A('documents'), 'Discuss a document workflow', 'outline')}</div>`)
  + section(head('Interactive example', 'Check a monthly sales statement', 'Tidewater Interiors is a made-up client. Three things on its statement need a person to look at them.') + `<div class="demo" data-tool="document-demo"><p class="demo-label">Interactive example using fictional data</p>
  <div class="demo-docs"><div><h3>The document</h3>${statement}</div><div class="extracted"></div></div><div class="demo-stage"></div>
  <details class="demo-text" open><summary>Read this example as text</summary><ol>
  <li>A sales statement arrives in the agreed folder. Five lines are read into a review list.</li>
  <li>One line has no reference. It’s flagged, and a request to the client is drafted. Nothing is sent until a member of staff approves it. The line stays on hold.</li>
  <li>Two lines have the same date, reference and amounts. Staff compare them and decide. Leaving one out makes the lines match the statement total.</li>
  <li>One VAT figure was read as 76.30 where the document says 73.60. Net plus VAT doesn’t match the total, so it’s flagged and staff correct it.</li>
  <li>Staff preview a structured export. They make any financial entries themselves.</li></ol></details>
  <p class="demo-exit">${link(A('documents'), 'Discuss a document workflow')}</p></div>`, { id: 'demo' })
  + section(head('What we set up', 'One kind of document at a time') + `<div class="detail"><div class="detail-main">${checks(['One document type, in up to three formats, going to one review destination', 'Documents collected from an agreed inbox or folder', 'The fields you need, read and laid out for review', 'Checks for missing details, totals that don’t match and duplicates', 'Draft requests for missing information, for staff to approve'])}</div>
  <div class="detail-side"><div class="card"><h3>Your staff make the entries</h3><p>They review the output and enter financial records themselves. Nothing is posted to your accounting software.</p></div><div class="card"><h3>Keep what already works</h3><p>If your software reads routine bills and receipts well, keep using it for those.</p></div><div class="card"><h3>What to measure</h3><p>Minutes per document, and the percentage that need a correction.</p></div></div></div>`, { petal: true })
  + section(head('Service and pricing', 'What you’d need') + `<div class="price-list"><a class="price-row" href="${byId.documents.path}"><span class="price-name"><b>${esc(byId.documents.name)}</b><span>${esc(byId.documents.short)}</span></span>${priceTag(byId.documents, review)}</a></div>` + nextLinks([['/prices.html', 'How pricing works'], ['/trust.html#data', 'How client data is handled'], ['/trust.html#approvals', 'What your team approves']]))
  + section(cta('Which document takes the longest?', 'Describe it in a sentence. Please don’t send client documents. We’ll agree a safe way to look at an example.', btn(A('documents'), 'Discuss a document workflow') + `<a class="text-link" href="${A('call')}">Book a free call</a>`), { tight: true });

export const industryPages = [
  { path: '/industries', title: 'Industries we help | Lev Innovations', description: 'Detailed examples for sign, print, window and door firms and for accounting practices, plus help for Irish businesses in any other sector.', render: overview },
  { path: '/industries/quote-follow-up', title: 'Quote follow-up for sign, print, window and door firms | Lev', description: 'Check how many of your quotes are waiting for a follow-up, and see how drafts on days 3, 7 and 14 work. Free calculator, no email needed.', render: quotePage, module: true },
  { path: '/industries/accounting-bookkeeping', title: 'Document processing for accountants and bookkeepers | Lev', description: 'Still retyping client documents? Try an interactive example that reads a sales statement and flags gaps, duplicates and mismatched totals.', render: accountingPage, module: true },
];
