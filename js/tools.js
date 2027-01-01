// The homepage selector, quote calculator and two examples. Everything runs in the visitor's browser.
import * as L from './logic.js';

const tool = (name) => document.querySelector(`[data-tool="${name}"]`);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---- Homepage selector ----
const selector = tool('selector');
if (selector) {
  selector.classList.add('is-live');
  const panels = [...selector.querySelectorAll('[data-panel]')];
  const empty = selector.querySelector('.panel-empty');
  const show = (scroll) => {
    const chosen = selector.querySelector('input:checked')?.value;
    panels.forEach((p) => { p.hidden = p.dataset.panel !== chosen; });
    empty.hidden = Boolean(chosen);
    // On phones the answer sits below the list, so bring it into view after a tap
    if (scroll && chosen && window.matchMedia('(max-width: 860px)').matches) {
      panels.find((p) => !p.hidden).scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
    }
  };
  selector.addEventListener('change', () => show(true));
  show(false);
  document.querySelectorAll('a[href="#time-drain"]').forEach((a) => a.addEventListener('click', () => {
    setTimeout(() => selector.querySelector('input:checked, input').focus({ preventScroll: true }), 0);
  }));
}

// ---- Quote calculator ----
const calc = tool('calculator');
if (calc) {
  calc.classList.add('is-live');
  const form = calc.querySelector('form');
  const box = calc.querySelector('[data-result]');
  const waiting = box.innerHTML;
  const names = ['quotes', 'percent', 'value'];
  const read = () => L.quoteCheck(Object.fromEntries(names.map((n) => [n, form.elements[n].value])));
  const setErrors = (errors) => names.forEach((n) => {
    if (errors[n]) form.elements[n].setAttribute('aria-invalid', 'true'); else form.elements[n].removeAttribute('aria-invalid');
    document.getElementById(`c-${n}`).textContent = errors[n] || '';
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const r = read();
    setErrors(r.errors || {});
    if (r.errors) { box.innerHTML = waiting; form.elements[Object.keys(r.errors)[0]].focus(); return; }
    box.innerHTML = `<p class="calc-figure"><strong>${L.formatEuro(r.total)}</strong> in quote value</p><p class="calc-figure"><strong>${L.formatCount(r.missed)}</strong> ${r.missed === 1 ? 'quote' : 'quotes'} a month without a follow-up</p>`;
  });
  // An old result never sits beside changed figures
  form.addEventListener('input', () => { box.innerHTML = waiting; });
  form.addEventListener('reset', () => { setErrors({}); box.innerHTML = waiting; form.elements.quotes.focus(); });
}

// ---- Shared by both examples ----
// Draws the example again after each step and moves focus to what changed.
function demo(root, start, step, draw) {
  root.classList.add('is-live');
  root.querySelector('.demo-text').open = false;
  let state = start();
  const act = (action) => {
    state = step(state, action);
    draw(root, state);
    (root.querySelector('[data-error]') || root.querySelector(`[data-focus="${action.type}"]`) || root.querySelector('[data-focus]')).focus({ preventScroll: false });
  };
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-do]');
    if (b) act({ type: b.dataset.do, ...b.dataset });
  });
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    act({ type: e.target.dataset.do, ...Object.fromEntries(new FormData(e.target)) });
  });
  draw(root, state);
}
const button = (type, label, kind = 'primary', data = '') => `<button class="btn btn--${kind}" type="button" data-do="${type}" ${data}>${label}</button>`;
const message = (title, text, status) => `<div class="sample"><p class="sample-label">${title}</p><p>${text}</p><p class="status-chip">${status}</p></div>`;

// ---- Quote follow-up example ----
const STAGES = ['request', 'details', 'dimensions', 'quote', 'follow-up'];
const TITLES = { request: 'A request arrives with details missing', details: 'A reply is drafted, asking for the size', dimensions: 'The customer sends the size', quote: 'The quote is checked and sent', 'follow-up': '' };
const DRAFT_TEXT = {
  3: 'Hi Ciara, just checking you received our quote for the 20 signs. Is there anything you’d like us to go through?',
  7: 'Hi Ciara, I’m following up on the quote for your signs. Would you like to change anything, such as the size or quantity?',
  14: 'Hi Ciara, this is my last note about the sign quote. Let me know if you’d like to go ahead, or if your plans have changed.',
};
const DRAFT_STATUS = { scheduled: 'Scheduled', waiting: 'Waiting for approval', sent: 'Approved and sent', skipped: 'Not prepared, as an earlier draft is unsent', stopped: 'Stopped' };
const CLOSED = { replied: 'Ciara replied, so the remaining follow-ups have stopped. Aoife takes it from here.', 'opted out': 'Ciara asked for no more messages, so the remaining follow-ups have stopped.', won: 'The quote is marked as won, so the remaining follow-ups have stopped.', lost: 'The quote is marked as lost, so the remaining follow-ups have stopped.' };

function drawQuote(root, s) {
  const n = STAGES.indexOf(s.stage) + 1;
  const due = L.waitingDraft(s);
  const last = s.day === 14;
  const title = s.stage === 'follow-up' ? (s.status === 'open' ? `Day ${s.day} after the quote` : 'Follow-ups have stopped') : TITLES[s.stage];
  const quoteBox = `<div class="sample"><p class="sample-label">Quote Q-101, sent on day 0</p><dl><div><dt>Customer</dt><dd>Ciara, Harbour Lane Café</dd></div><div><dt>Item</dt><dd>20 shop signs, ${s.width} × ${s.height} mm</dd></div><div><dt>Example price</dt><dd>20 × €60 = €1,200 excluding VAT</dd></div></dl><p class="status-chip">Checked and sent by Aoife</p></div>`;
  const body = {
    request: () => `${message('New quote request, by WhatsApp', '“Hi, could you quote for 20 shop signs for our café? Thanks, Ciara”', 'Quote request, for Aoife to check')}<p>The width and height are missing, so nobody can price this yet.</p><div class="btn-row">${button('show-draft', 'See the draft reply')}</div>`,
    details: () => `${message('Draft reply', '“Hi Ciara, thanks for getting in touch. What width and height would you like for each sign, in millimetres?”', 'Waiting for Aoife’s approval')}<p>You’re Aoife in this example. No real message is sent.</p><div class="btn-row">${button('send-details', 'Approve and send')}</div>`,
    dimensions: () => `<p>Play the customer. Use the sample size or change it.</p><form class="demo-form" data-do="dimensions" novalidate><label class="field">Width in mm<input name="width" inputmode="numeric" value="600" autocomplete="off"${s.error ? ' aria-invalid="true" aria-describedby="size-error"' : ''}></label><label class="field">Height in mm<input name="height" inputmode="numeric" value="400" autocomplete="off"${s.error ? ' aria-invalid="true" aria-describedby="size-error"' : ''}></label><button class="btn btn--primary" type="submit">Send the size</button></form>${s.error ? `<p class="field-error" id="size-error" data-error tabindex="-1">${s.error}</p>` : ''}`,
    quote: () => `${quoteBox}<p>This size is on the example price list, so the quote was drafted from it. If you already have quoting software, sent quotes can be imported instead.</p><div class="btn-row">${button('advance', 'Move to day 3')}</div>`,
    'follow-up': () => `${quoteBox}
      <h4>Follow-up drafts</h4><ul class="draft-list">${L.DAYS.map((d) => `<li class="is-${s.drafts[d]}"><strong>Day ${d}</strong><span>${DRAFT_STATUS[s.drafts[d]]}</span></li>`).join('')}</ul>
      ${s.status !== 'open' ? `<p class="outcome">${CLOSED[s.status]}</p>` : `
      ${due ? message(`Draft for day ${due}`, `“${DRAFT_TEXT[due]}”`, 'Waiting for Aoife’s approval') : '<p class="outcome">There’s nothing waiting for approval.</p>'}
      ${due && due < s.day ? `<p>The day ${due} draft is still unsent, so no draft was prepared for day ${s.day}.</p>` : ''}
      <div class="btn-row">${due ? button('approve', 'Approve and send') : ''}${last ? '' : button('advance', `Move to day ${L.DAYS.find((d) => d > s.day)}`, due ? 'outline' : 'primary')}</div>
      <p>What does the customer do?</p><div class="btn-row btn-row--small">${[['replied', 'Customer replies'], ['opted out', 'Customer opts out'], ['won', 'Mark as won'], ['lost', 'Mark as lost']].map(([v, l]) => button('close', l, 'outline', `data-status="${v}"`)).join('')}</div>`}
      <h4>This week’s quotes</h4><div class="table-scroll" tabindex="0" role="region" aria-label="This week’s quotes"><table class="data"><thead><tr><th scope="col">Quote</th><th scope="col">Customer</th><th scope="col">Sent</th><th scope="col">Status</th></tr></thead><tbody><tr><td>Q-101</td><td>Harbour Lane Café</td><td>${s.day} days ago</td><td>${{ open: 'Quiet', replied: 'Customer replied', 'opted out': 'Opted out', won: 'Won', lost: 'Lost' }[s.status]}</td></tr><tr><td>Q-097</td><td>Millrace Gym</td><td>9 days ago</td><td>Quiet</td></tr><tr><td>Q-094</td><td>Old Forge Books</td><td>12 days ago</td><td>Won</td></tr></tbody></table></div>`,
  }[s.stage]();
  root.querySelector('.demo-stage').innerHTML = `<p class="demo-progress">Step ${n} of ${STAGES.length}</p><h3 data-focus tabindex="-1">${title}</h3>${body}<p>${button('reset', 'Start again', 'quiet')}</p>`;
}

// ---- Document example ----
function drawDocument(root, s) {
  const lines = L.docLines(s);
  root.querySelector('.extracted').innerHTML = `<h3>What was read from it</h3><div class="table-scroll" tabindex="0" role="region" aria-label="Extracted details"><table class="data"><caption>Review list</caption><thead><tr><th scope="col">Date</th><th scope="col">Reference</th><th scope="col">Net</th><th scope="col">VAT</th><th scope="col">Total</th><th scope="col">Status</th></tr></thead><tbody>${lines.map((l) => `<tr class="${l.ok ? '' : 'is-flagged'}"><td>${l.date}</td><td>${l.ref || '(blank)'}</td><td>${L.money(l.net)}</td><td>${L.money(l.vat)}</td><td>${L.money(l.total)}</td><td>${l.status}</td></tr>`).join('')}</tbody></table></div>`;
  const open = L.openItems(s);
  const vatOk = !open.includes('the VAT figure');
  const total = L.exportTotal(s);
  const done = (ok) => `<p class="status-chip">${ok ? 'Dealt with' : 'Needs a person'}</p>`;
  root.querySelector('.demo-stage').innerHTML = `<div class="issues">
  <section class="issue"><h3 data-focus="flag-reference" tabindex="-1">1. Missing reference</h3>${done(s.request === 'approved')}<p>The line for 9 December has no reference.</p>${{
    none: button('flag-reference', 'Flag it and draft a request'),
    draft: `<blockquote>“Hi, the 9 December line on your sales statement has no reference. Could you send it to us?”</blockquote><p>The request is waiting for approval. No real message is sent.</p>${button('approve-request', 'Approve the request')}`,
    approved: '<p class="outcome">The request is approved. The line stays on hold until the client answers.</p>' }[s.request]}</section>
  <section class="issue"><h3 data-focus="duplicate" tabindex="-1">2. Possible duplicate</h3>${s.duplicate === 'keep' ? '<p class="status-chip">Check totals</p>' : done(s.duplicate !== 'open')}<p>Two lines share a date, reference and amounts: 16 December, TW-1043, €738.00.</p>${s.duplicate === 'open'
    ? `<div class="btn-row btn-row--small">${button('duplicate', 'Leave one out', 'primary', 'data-choice="leave out"')}${button('duplicate', 'Keep both', 'outline', 'data-choice="keep"')}</div>`
    : `<p class="outcome">${s.duplicate === 'keep' ? `Both lines are kept. The lines add up to €${L.money(L.exportTotal(s))}, but the statement says €${L.money(L.STATEMENT_TOTAL)}. Check the totals before you use this.` : 'One line is left out. The original document isn’t changed.'}</p>${button('duplicate', 'Change my answer', 'quiet', 'data-choice="open"')}`}</section>
  <section class="issue"><h3 data-focus="vat" tabindex="-1">3. VAT doesn’t match</h3>${done(vatOk)}${vatOk ? `<p class="outcome">Corrected to €${L.money(s.vat)}. Net plus VAT now matches the total.</p>` : `<p>Look at 22 December on the document and correct the VAT.</p><form class="demo-form" data-do="vat" novalidate><label class="field">VAT<input name="value" inputmode="decimal" autocomplete="off" value="${(s.vat / 100).toFixed(2)}"${s.error ? ' aria-invalid="true" aria-describedby="vat-error"' : ''}></label><button class="btn btn--primary" type="submit">Save</button></form>${s.error ? `<p class="field-error" id="vat-error" data-error tabindex="-1">${s.error}</p>` : ''}`}</section></div>
  <div class="export"><h3 data-focus="export" tabindex="-1">Structured export</h3>${s.exported
    ? `<p>${open.length ? `Still to review: ${open.join(', ')}.` : 'Everything has been looked at. One line is on hold until the client sends the reference.'}</p><p>Lines add up to <strong>€${L.money(total)}</strong>. The statement says <strong>€${L.money(L.STATEMENT_TOTAL)}</strong>. ${total === L.STATEMENT_TOTAL ? 'They match.' : 'They don’t match. Check the totals.'}</p>${s.duplicate === 'leave out' ? '<p>One line is left out as a duplicate: 16 December, TW-1043, €738.00.</p>' : ''}<pre tabindex="0" aria-label="Export preview">${L.exportCsv(s)}</pre><p>Staff check this and make any financial entries themselves.</p>`
    : `<p>See how the reviewed details would look, ready for a spreadsheet.</p>${button('export', 'Preview the export')}`}</div>
  <p>${button('reset', 'Start again', 'quiet')}</p>`;
}

const quoteDemo = tool('quote-demo');
if (quoteDemo) demo(quoteDemo, L.quoteStart, L.quoteStep, drawQuote);
const docDemo = tool('document-demo');
if (docDemo) demo(docDemo, L.docStart, L.docStep, drawDocument);
