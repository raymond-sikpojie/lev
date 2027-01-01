import { byId, careFor, formatFee, priceView, setups, totalView } from './services.mjs';
import { btn, CARE_SHORT, CHANNEL_COSTS, CHANNEL_SHORT, channelRow, messageRows, checks, contact, cta, esc, head, link, pageHero, section, setupRows, TIMING } from './layout.mjs';

const Q = (i) => contact(i, '&industry=quotes');
const A = (i) => contact(i, '&industry=accounting');

// Customer need, service or setup, and the industry to choose on the form
export const QUOTE_SETUPS = [
  ['You’re happy with how you manage enquiries', 'quotes', 'quotes'],
  ['You also need help with general enquiries', 'inbox-quotes', 'quotes'],
  ['You’d also like a shared AI workspace', 'workspace-inbox-quotes', 'quotes'],
];
export const DOCUMENT_SETUPS = [
  ['You retype client documents', 'documents', 'accounting'],
  ['You’re also setting up a shared AI workspace', 'workspace-documents', 'accounting'],
];

// How we describe the two ways to buy quoting
const QUOTING_ONLY = 'You’re happy with how you manage customer enquiries, but preparing and following up on quotes takes too much time. Capture quotation requests from email, website forms, WhatsApp Business and SMS.';
const WITH_ENQUIRIES = 'Manage general customer enquiries and quotation requests from email, website forms, WhatsApp Business and SMS. Keep track of enquiries, prepare quotes and follow up on outstanding opportunities in one organised workflow.';

// The two ways to buy quoting, side by side. The industry page already shows the descriptions above, so it gets a short note.
export const quoteOptions = (review, extra = '') => {
  const option = (title, id, price, rows, label) => {
    const fee = price.unit ? price.main : '';
    const care = priceView(byId.care.price, review).unit ? formatFee(careFor[id]) : '';
    return `<article class="option"><h3>${title}</h3><p class="offer-price">${price.main}<small>${fee ? `${id === 'quotes' ? '' : 'total, '}one-off, excluding VAT` : ''}${price.proposed ? ' (proposed, not approved)' : ''}</small></p><dl>${[...rows,
      ['If you don’t choose monthly care', `${fee ? `${fee} once, then ` : ''}€0 a month to Lev Innovations`],
      ['If you choose monthly care', care ? `${fee} once, plus ${care} a month, excluding VAT` : 'Priced on request']].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${btn(contact(id, extra), label)}</article>`;
  };
  const shared = ['Quoting', 'Checks for missing details, drafts standard quotes or imports sent ones, tracks outcomes and prepares follow-ups'];
  const note = extra ? `<p class="fit-note"><strong>Already happy with how you manage enquiries?</strong> We can help you prepare and track quotes from requests that arrive by email, website form, WhatsApp Business or SMS. If you also need help sorting general enquiries and following them up before you quote, choose the combined setup.</p>` : `<p class="fit-note"><strong>Quoting only.</strong> ${QUOTING_ONLY}</p><p class="fit-note"><strong>Enquiry Management &amp; Quoting.</strong> ${WITH_ENQUIRIES}</p>`;
  return `${note}
  <div class="compare">${option(byId.quotes.name, 'quotes', priceView(byId.quotes.price, review), [['Estimated delivery', byId.quotes.timing], ['Where requests come from', 'Email, website forms, WhatsApp Business and SMS, for quote requests only'], ['General enquiries, and follow-ups before you quote', 'Not included'], shared], 'Ask about quoting only')}
  ${option('Enquiry Management &amp; Quoting', 'inbox-quotes', totalView(setups['inbox-quotes'], review), [['Estimated delivery', '5–6 weeks for both together'], ['Where requests come from', 'Email, website forms, WhatsApp Business and SMS, for all enquiries'], ['General enquiries, and follow-ups before you quote', 'Included'], shared], 'Ask about enquiries and quoting')}</div>
  <p class="list-note">${CHANNEL_SHORT} ${CHANNEL_COSTS}</p><p class="list-note">${CARE_SHORT} You pay any software, AI, API and messaging charges directly to the providers. ${TIMING}</p>`;
};

const overview = () => pageHero('Industries', 'Examples for your kind of business', 'We work with Irish small and medium-sized businesses in any sector. Two have detailed examples you can try.')
  + section(`<div class="grid grid-2"><article class="card"><p class="eyebrow">Signs, print, windows, doors and security</p><h2 class="h-card">Which quotes are still waiting for a reply?</h2><p>Enquiries wait, and sent quotes go quiet. See how a request by email, website form, WhatsApp Business or SMS becomes a quote with approved follow-ups.</p><div class="card-actions">${btn('/industries/quote-follow-up#quote-check', 'Check my quote follow-up')}${link('/industries/quote-follow-up', 'See the page')}</div></article>
  <article class="card"><p class="eyebrow">Accounting and bookkeeping</p><h2 class="h-card">Which client documents are you still retyping?</h2><p>Some documents don’t suit your current software. See how details are read, checked and queued for review.</p><div class="card-actions">${btn('/industries/accounting-bookkeeping#demo', 'Try the document demo')}${link('/industries/accounting-bookkeeping', 'See the page')}</div></article></div>`)
  + section(head('Other businesses', 'Not on the list? The work is often the same', 'These problems come up in most sectors, and every service is open to you.') + `<div class="price-list">${[['We don’t know where the time goes', 'audit'], ['Enquiries go unanswered', 'enquiries'], ['We forget to follow up on quotes', 'quotes'], ['We retype details from documents', 'documents'], ['Staff are unsure how to use AI', 'workspace'], ['Meeting decisions get lost', 'brief'], ['We miss calls', 'front-desk']].map(([t, i]) => `<a class="price-row" href="${byId[i].path}"><span class="price-name"><b>${t}</b><span>${esc(byId[i].name)}</span></span><span class="price-amt" aria-hidden="true">→</span></a>`).join('')}</div><p class="center-btn">${btn('/services.html', 'See all services', 'outline')} ${btn(contact('unsure'), 'Tell us about a task')}</p>`, { petal: true, id: 'other' });

const nextLinks = (pairs) => `<ul class="next-links">${pairs.map(([h, l]) => `<li>${link(h, l)}</li>`).join('')}</ul>`;

const ways = (id, review) => totalView(setups[id] || [id], review).main;

const quotePage = ({ review }) => pageHero('For sign makers, printers, window and door firms, and fire and security firms', 'Which quotes are still waiting for a reply?', 'Whether a customer emails you, completes a website form, sends a WhatsApp message or texts you, capture their requirements, prepare quotes faster and follow up consistently. Choose standalone quoting or combine it with enquiry management. Your team stays in control.', `<div class="btn-row">${btn('#quote-check', 'Get a free quote leak check')}${btn('#demo', 'See how it works', 'outline')}</div>`)
  + section(`<div class="grid grid-2 two-ways"><article class="card"><h2 class="h-card">Quoting only</h2><p>${QUOTING_ONLY}</p><p class="offer-price">${ways('quotes', review)}</p>${btn(Q('quotes'), 'Ask about quoting only')}</article><article class="card"><h2 class="h-card">Enquiry Management &amp; Quoting</h2><p>${WITH_ENQUIRIES}</p><p class="offer-price">${ways('inbox-quotes', review)}</p>${btn(Q('inbox-quotes'), 'Ask about enquiries and quoting', 'outline')}</article></div><p class="list-note">One-off setup fees, excluding VAT. ${CARE_SHORT} ${link('#options', 'Compare the two')}</p>`)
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
</div>`, { petal: true, id: 'quote-check' })
  + section(head('Interactive example', 'Follow one request from first message to outcome') + `<div class="demo" data-tool="quote-demo"><p class="demo-label">Interactive example using fictional data</p><div class="demo-stage"></div>
  <details class="demo-text" open><summary>Read this example as text</summary><ol>
  <li>Ciara at a fictional café sends a WhatsApp message asking for 20 shop signs but doesn’t give the size. The quote request is logged for Aoife to check.</li>
  <li>A reply asking for the width and height is drafted. Aoife approves it and sends it.</li>
  <li>Ciara replies with 600 × 400 mm. That size is on the approved price list, so a standard quote is drafted. Aoife checks it and sends it. A bespoke size would go to the estimator.</li>
  <li>Three days later there’s no reply. A follow-up is drafted and waits for Aoife’s approval. Drafts for days 7 and 14 follow the same rule. A later draft is never prepared while an earlier one is unsent.</li>
  <li>Ciara replies, so the remaining follow-ups stop. They would also stop if she opted out, or if the quote was marked won or lost.</li></ol></details>
  <p class="demo-exit">${link(Q('quotes'), 'Discuss my follow-up process')}</p><p class="care-note">This example covers quote requests, which quoting handles on its own. Sorting general enquiries is part of the combined setup.</p></div>`, { id: 'demo' })
  + section(head('Example messages', 'However they ask, it’s captured', 'Made-up messages, and what would be prepared for your team to check.') + channelRow + messageRows([
    ['“We need an A-board and lettering for two windows. How much would that be?”', 'Website form', 'A draft reply asks for the window sizes and the artwork.'],
    ['“Can you price six replacement windows and a front door?”', 'Email', 'The items are listed for the quote, and a draft reply asks for approximate sizes.'],
    ['“We’re moving into a new unit and need an alarm installed. Can you quote?”', 'WhatsApp Business', 'It’s logged as an installation and passed to a named person, as it needs a site visit.'],
    ['“Our fire alarm is due its yearly service. What would that cost?”', 'SMS, where available', 'A draft quote uses your approved maintenance price, if it’s on your list.'],
    ['“Any news on the quote for our new sign?”', 'WhatsApp Business', 'The quote is found and a draft update is ready to check.'],
    ['A quote for printed brochures, sent seven days ago with no decision', 'Email', 'The day 7 follow-up is drafted, if the first one was sent and the customer hasn’t replied.'],
  ]), { petal: true, id: 'messages' })
  + section(head('What we set up', 'From quote request to outcome') + `<div class="detail"><div class="detail-main">${checks(byId.quotes.receives)}<h3>What stays with your team</h3><p>${byId.quotes.staff}</p></div>
  <div class="detail-side"><div class="card"><h3>You choose one route</h3><p>We either draft standard quotes from one approved price list and template, or import quotes you’ve already sent. Both cost the same. Your quoting software stays in place.</p></div><div class="card"><h3>Fire and electronic security firms</h3><p>Standard items can be quoted from your approved prices. Your staff keep the judgement on inspection findings and bespoke work.</p></div><div class="card"><h3>What to measure</h3><p>Response time, overdue quotes and the share of quotes followed up. We don’t promise extra sales.</p></div></div></div>`)
  + section(head('Two ways to buy', 'On its own, or with enquiry management') + quoteOptions(review, '&industry=quotes'), { petal: true, id: 'options' })
  + section(head('Suggested setups', 'What firms like yours might choose') + setupRows(QUOTE_SETUPS, review) + nextLinks([['/services.html', 'See individual services'], ['/prices.html', 'See all pricing'], ['/trust.html#approvals', 'What your team approves']]))
  + section(cta('Want to see it with your own kind of quote?', 'We’ll prepare your free sample within 3–5 working days of receiving suitable material agreed with you. Places are limited, so we’ll confirm a slot first. Please send only your contact details for now.', btn(Q('sample'), 'Request a free sample') + `<a class="text-link" href="${Q('call')}">Request a free call</a>`), { tight: true });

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
  <li>Two lines have the same date, reference and amounts. Staff compare them and decide. Leaving one out makes the lines match the statement total. Keeping both leaves a warning to check the totals.</li>
  <li>One VAT figure was read as 76.30 where the document says 73.60. Net plus VAT doesn’t match the total, so it’s flagged and staff correct it.</li>
  <li>Staff preview a structured export. They make any financial entries themselves.</li></ol></details>
  <p class="demo-exit">${link(A('documents'), 'Discuss a document workflow')}</p></div>`, { id: 'demo' })
  + section(head('What we set up', 'One kind of document at a time') + `<div class="detail"><div class="detail-main">${checks(['One document type, in up to three formats, going to one review destination', 'Documents collected from an agreed email inbox or folder', 'The fields you need, read and laid out for review', 'Checks for missing details, totals that don’t match and duplicates', 'Draft requests for missing information, for staff to approve'])}</div>
  <div class="detail-side"><div class="card"><h3>Your staff make the entries</h3><p>They review the output and enter financial records themselves. Nothing is posted to your accounting software.</p></div><div class="card"><h3>Keep what already works</h3><p>If your software reads routine bills and receipts well, keep using it for those.</p></div><div class="card"><h3>Fee proposals, if you need them</h3><p><a class="text-link" href="${byId.quotes.path}">Quoting</a> can draft fee proposals from your approved fee list. Fees that aren’t listed, and your engagement terms, stay with the practice.</p></div><div class="card"><h3>What to measure</h3><p>Minutes per document, and the percentage that need a correction.</p></div></div></div>`, { petal: true })
  + section(head('Client messages', 'Enquiries and updates, in one place', 'Clients also email, fill in your website form, send WhatsApp messages and text. These made-up examples show what Customer Enquiry Management would prepare for your team to check.') + channelRow + messageRows([
    ['“We’ve just set up a limited company and need an accountant.”', 'Website form', 'It’s assigned as a new client enquiry, with a draft reply asking about the business.'],
    ['“Could I move Thursday’s appointment to next week?”', 'WhatsApp Business', 'It’s passed to whoever keeps the diary, with a draft reply.'],
    ['“Do you look after payroll for small teams?”', 'Email', 'A draft reply uses your approved service information.'],
    ['“Is there any update on my accounts?”', 'SMS, where available', 'It’s assigned to the person handling the file, with a draft reply.'],
    ['Two records are still outstanding for a client', 'Email', 'A draft reminder says what’s missing and points to your secure upload channel.'],
  ]) + `<p class="care-box"><strong>Keep sensitive documents out of SMS and WhatsApp.</strong> Financial records, identity documents and confidential details should go through a secure channel your practice has chosen. Draft replies can point clients to it.</p><p class="list-note">${link(byId.enquiries.path, 'See Customer Enquiry Management')} ${CHANNEL_SHORT} ${CHANNEL_COSTS}</p><p class="center-btn">${btn(A('enquiries'), 'Discuss my enquiries', 'outline')}</p>`, { id: 'messages' })
  + section(head('Suggested setups', 'What practices like yours might choose') + setupRows(DOCUMENT_SETUPS, review) + nextLinks([['/services.html', 'See individual services'], ['/prices.html', 'See all pricing'], ['/trust.html#data', 'How client data is handled'], ['/trust.html#approvals', 'What your team approves']]), { petal: true })
  + section(cta('Which document takes the longest?', 'Describe it in a sentence. Please don’t send client documents. We’ll agree a safe way to look at an example.', btn(A('documents'), 'Discuss a document workflow') + `<a class="text-link" href="${A('call')}">Request a free call</a>`), { tight: true });

export const industryPages = [
  { path: '/industries', title: 'Industries we help | Lev Innovations', description: 'Detailed examples for sign, print, window, door and security firms and for accounting practices, plus help for Irish businesses in any other sector.', render: overview },
  { path: '/industries/quote-follow-up', title: 'Quote follow-up for sign, print, door and security firms | Lev', description: 'Capture quote requests from email, website forms, WhatsApp Business and SMS, and follow up on time. Try the free calculator, no email needed.', render: quotePage, module: true },
  { path: '/industries/accounting-bookkeeping', title: 'Document processing for accountants and bookkeepers | Lev', description: 'Still retyping client documents? Try an interactive example that reads a sales statement and flags gaps, duplicates and mismatched totals.', render: accountingPage, module: true },
];
