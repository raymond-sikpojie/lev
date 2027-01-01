import { readFileSync } from 'node:fs';
import { byId, inGroup, pilot, priceView, services, setups, setupName, showsFee, formatFee, careFor } from './services.mjs';
import { btn, CARE_FULL, CARE_SHORT, CHANNEL_COSTS, CHANNEL_SHORT, SMS_NOTE, channelRow, feeRows, setupRows, TIMING, checks, contact, cta, EMAIL, esc, head, icons, link, pageHero, priceTag, sample, section, serviceRows, SITE, mark } from './layout.mjs';
import { industryPages, quoteOptions, QUOTE_SETUPS, DOCUMENT_SETUPS } from './industries.mjs';

const CALL = contact('call');

// The homepage selector. Each answer shows an example, the service and one next action.
const tasks = [
  { id: 'enquiries', label: 'Enquiries go unanswered', text: 'Enquiries from email, website forms, WhatsApp Business and SMS each get a named owner and a draft reply to check.', service: 'enquiries', action: [contact('enquiries'), 'Discuss my enquiries'] },
  { id: 'quotes', label: 'We forget to follow up on quotes', text: 'Each sent quote gets a dated follow-up draft, until the customer replies.', service: 'quotes', action: ['/industries/quote-follow-up#quote-check', 'Check my quote follow-up'], more: [contact('quotes'), 'Ask about quoting only'] },
  { id: 'documents', label: 'We retype details from documents', text: 'Details are read from your documents for you, and anything doubtful goes to a review queue.', service: 'documents', action: ['/industries/accounting-bookkeeping#demo', 'Try the document demo'] },
  { id: 'ai', label: 'Staff are unsure how to use AI', text: 'Approved templates give everyone a safe place to start. Practical training shows them how to check the results.', service: 'workspace', action: [contact('workspace'), 'Ask about a workspace'], more: [byId.workshop.path, 'See practical staff training'] },
  { id: 'meetings', label: 'Meeting decisions get lost', text: 'Actions are listed with proposed owners and due dates, for approval.', service: 'brief', action: [contact('brief'), 'Ask about a weekly brief'] },
  { id: 'calls', label: 'We miss calls', text: 'A voicemail becomes a callback task with a name and a time on it.', service: 'front-desk', action: [contact('front-desk'), 'Discuss missed calls'] },
];

const taskPanel = (t) => `<div class="task-panel" data-panel="${t.id}"><div><h3>${t.label}</h3><p>${t.text}</p>${sample(byId[t.service].sample, 'h4')}</div>
  <div class="panel-next"><p><span class="muted">Relevant service</span><br><a class="text-link" href="${byId[t.service].path}">${esc(byId[t.service].name)}</a></p>${btn(...t.action)}${t.more ? link(...t.more) : ''}</div></div>`;

const selector = `<div class="selector" data-tool="selector">
  <fieldset class="choices"><legend>Which task takes up too much of your week?</legend>
  ${[...tasks, { id: 'other', label: 'Something else' }].map((t) => `<label class="choice"><input type="radio" name="task" value="${t.id}"><span>${t.label}</span></label>`).join('')}
  </fieldset>
  <div class="panels" aria-live="polite">
    <p class="panel-empty">Choose a task to see an example of the work we’d prepare. You can change your answer at any time.</p>
    ${tasks.map(taskPanel).join('')}
    <div class="task-panel" data-panel="other"><div><h3>Something else</h3><p>Tell us about the task in a sentence or two. If you’re not sure where the time goes, an audit looks at up to three processes and ranks what to fix.</p></div>
    <div class="panel-next">${btn(contact('unsure'), 'Tell us about a task')}${link(byId.audit.path, 'See the workflow audit')}</div></div>
  </div>
</div>`;

const steps = [
  ['Choose one task', 'Pick one recurring task. We check whether software you already have can solve it.', 'We look at how the work is done today and where it gets stuck. If a feature in your current software would do the job, we’ll tell you.', 'One task to work on, and a clear reason for it'],
  ['Agree the plan', 'Scope, timing, fee and a starting figure, in writing.', 'We confirm the scope, timing, one-off fee, any optional care and the third-party costs in writing, and agree who owns the work on your side. We also choose something to measure, such as response time or minutes per document, and record where you start.', 'A written scope and a starting figure'],
  ['Set it up', 'Built in accounts your business owns.', 'We configure the workflow in accounts you own, using your approved information and the tools your team already uses where we can.', 'A working setup that belongs to you'],
  ['Test it side by side', 'Staff compare it with the way you work now.', 'The workflow runs alongside your current process. Your staff review the drafts and exceptions, and we compare the results before anything goes live.', 'Evidence that it works before you rely on it'],
  ['Hand it over', 'Training and written guidance, so your team can run it.', 'We train the people who’ll use it, hand over the setup and give you written guidance. Your team can then run it. Monthly care is optional and charged separately, if you’d like us to look after it.', 'A trained team and a written guide'],
];

const AUTO = 'Two fixed messages can go out automatically when configured. These are a pre-approved acknowledgement for new enquiries and a pre-approved text after a missed call.';
const careFee = (id, review) => (showsFee(byId.care.price, review) ? `${formatFee(careFor[id])} a month` : 'priced on request');

const home = ({ review }) => {
  const allApproved = [...services.map((s) => s.price), pilot].every((p) => showsFee(p, false));
  const task = (icon, text, status) => `<div class="task"><span class="icon-chip">${icon}</span><span>${text}<small>${status}</small></span></div>`;
  return `<div class="hero"><section class="container hero-grid">
  <div class="hero-copy">
    <span class="pill"><span class="dot"></span>AI consulting and automation for Irish SMEs</span>
    <h1>Less admin. Faster responses. Fewer missed opportunities.</h1>
    <p class="lead">We help Irish businesses organise enquiries, follow up on quotes and check documents using the tools their teams already use. AI prepares the drafts. Your team decides what goes out.</p>
    <div class="btn-row">${btn('#time-drain', 'Choose a task to improve')}${btn('/services.html', 'Explore our services', 'outline')}</div>
    <p><a class="text-link" href="${CALL}">Request a free call</a></p>
    <ul class="ticks">${['Staff approval built in', 'You own the setup', 'Based in Ireland', ...(allApproved ? ['Clear pricing'] : [])].map((t) => `<li>${icons.tick}${t}</li>`).join('')}</ul>
  </div>
  <div class="hero-visual">
    <div class="deco deco-ball" aria-hidden="true" style="width:250px;height:250px;right:-10px;top:-20px"></div>
    <div class="monday-card">
      <div><p class="sample-label">Illustrative example</p><p class="title">Ready for your team</p></div>
      ${task(icons.chat, 'WhatsApp enquiry assigned to Niamh', 'Draft reply ready to check')}
      ${task(icons.quote, 'Quote follow-up, day 3', 'Waiting for approval')}
      ${task(icons.doc, 'Sales statement: VAT doesn’t match', 'Flagged for review')}
    </div>
    <div class="float-pill"><span class="dot"></span>Drafts wait for your approval</div>
    <p class="hero-links">${link('/industries/quote-follow-up#quote-check', 'Check my quote follow-up')}${link('/industries/accounting-bookkeeping#demo', 'Try the document demo')}</p>
  </div>
</section></div>
${section(head('Your week', 'What is slowing your team down?', 'Pick the one that sounds most like you. No email needed.') + selector, { id: 'time-drain' })}
${section(head('Industries', 'Two examples of what we do') + `<div class="grid grid-2 on-petal">
  <article class="card"><p class="eyebrow">Signs, print, windows, doors and security</p><h3>Sent quotes that go quiet</h3><p>Enquiries wait for a reply, and nobody is sure which quotes were followed up.</p><p><strong>What we prepare:</strong> a request for missing sizes, then follow-up drafts on days 3, 7 and 14.</p><div class="card-actions">${btn('/industries/quote-follow-up#quote-check', 'Check my quote follow-up')}${link('/industries/quote-follow-up', 'See the full example')}</div></article>
  <article class="card"><p class="eyebrow">Accounting and bookkeeping</p><h3>Documents your team still retypes</h3><p>Some client documents don’t suit the software you have, so someone types them in.</p><p><strong>What we prepare:</strong> the details in a review list, with gaps, mismatches and duplicates flagged.</p><div class="card-actions">${btn('/industries/accounting-bookkeeping#demo', 'Try the document demo')}${link('/industries/accounting-bookkeeping', 'See the full example')}</div></article>
  </div><p class="center-btn">${btn('/services.html', 'Explore solutions for other businesses', 'outline')}</p>`, { petal: true })}
${section(head('Services', 'Six ways we can help', 'For small and medium-sized businesses in any sector. Each one is scoped to your business.') + serviceRows(inGroup('core'), review, { prices: false, intros: true }) + `<p class="channels-label">Channels for enquiries and quotes</p>${channelRow}<p class="channels-note">${SMS_NOTE}</p><p class="more-links">Also available: <a class="text-link" href="${byId['front-desk'].path}">missed calls and customer support</a>, <a class="text-link" href="${byId.workshop.path}">staff training</a>, <a class="text-link" href="${byId.care.path}">optional monthly care</a> and <a class="text-link" href="/prices.html">pricing</a>.</p>`)}
${section(head('How it works', 'Start with one task') + `<div class="steps">${steps.map(([t, s], i) => `<div class="step"><span class="step-num" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${s}</p></div>`).join('')}</div><p class="center-btn">${btn('/how-it-works.html', 'See the full process', 'outline')}</p>`, { petal: true })}
${section(head('Trust', 'Your team stays in charge') + `<div class="grid grid-2">
  <div class="promise"><span class="icon-chip">${icons.people}</span><div><h3>Staff approve what goes out</h3><p>Your team reviews and sends AI-drafted replies, quotes, follow-ups and document requests. The only automatic messages are two fixed ones you choose and approve.</p></div></div>
  <div class="promise"><span class="icon-chip">${icons.shield}</span><div><h3>You own the setup</h3><p>Everything is built in accounts your business owns. If you stop working with us, you keep it.</p></div></div>
  </div><p class="center-btn">${btn('/trust.html', 'Read about trust and data protection', 'accent')}</p>`, { dark: true })}
${section(cta('What would you like to spend less time doing?', 'Tell us about one recurring task and the tools you use. We’ll help you work out whether a simpler setup could solve it.', btn(contact('unsure'), 'Tell us about a task') + `<a class="text-link" href="${CALL}">Request a free call</a>`))}`;
};

const servicesPage = ({ review }) => pageHero('Services', 'Practical help with everyday work', 'Our services suit small and medium-sized businesses in any sector. Start with one. Each of our six core services has a one-off fee. You can choose just one or combine several. Monthly care is optional.')
  + section(head('Core services', 'Choose the problem you want to fix', 'All prices exclude VAT.') + serviceRows(inGroup('core'), review, { ids: true, intros: true }) + `<p class="channels-label">Channels included for enquiries and quotes</p>${channelRow}<p class="channels-note">${SMS_NOTE}</p><p class="list-note">${CARE_SHORT}</p>`)
  + section(head('Specialist extra', 'Add to Customer Enquiry Management', 'Missed Calls & Customer Support is available as an optional extra with Customer Enquiry Management. You need that service first.') + serviceRows(inGroup('extra'), review, { ids: true }), { petal: true, id: 'extras' })
  + section(head('Training', 'Help your team use AI well') + serviceRows([byId.workshop], review, { ids: true }), { id: 'support' })
  + section(head('Optional monthly care', 'If you’d like us to look after it', CARE_SHORT) + serviceRows([byId.care], review, { ids: true }), { petal: true })
  + section(head('Ways to start', 'Start as small as you like', 'You can skip any of these and ask about a service directly.') + `<div class="grid grid-3 ">
  <article class="card"><h3>Check your quotes</h3><p>A free calculator. No contact details needed.</p>${link('/industries/quote-follow-up#quote-check', 'Get a free quote leak check')}</article>
  <article class="card"><h3>Try the document demo</h3><p>An interactive example with made-up data.</p>${link('/industries/accounting-bookkeeping#demo', 'Try the demo')}</article>
  <article class="card"><h3>Get a Free Workflow Sample</h3><p>We agree suitable sample material with you, then prepare the sample within 3–5 working days of receiving it.</p>${link(contact('sample'), 'Request a free sample')}</article>
  <article class="card"><h3>Talk it through</h3><p>An optional free call about one recurring task.</p>${link(CALL, 'Request a free call')}</article>
  <article class="card"><h3>Test one workflow</h3><p>A limited paid pilot, with an agreed starting figure and measure of success.</p>${link('/prices.html#pilot', 'About the pilot')}</article>
  <article class="card"><h3>Look at the whole picture</h3><p>A paid audit of up to three processes, with a 90-day plan.</p>${link(byId.audit.path, 'See the audit')}</article></div>`)
  + section(head('What we don’t do', 'Good to know before you ask') + `<div class="narrow">${checks(['Live AI call answering', 'Bookkeeping, payments or chasing unpaid invoices', 'Entries posted to your accounts', 'Messages sent by AI without your approval'], 'no-list')}</div>`, { petal: true })
  + section(cta('Not sure which one fits?', 'Tell us about one task that takes too long. We’ll suggest the smallest step that would help.', btn(contact('unsure'), 'Tell us about a task') + `<a class="text-link" href="${CALL}">Request a free call</a>`));

const servicePage = (s) => ({ review }) => {
  const p = priceView(s.price, review);
  const related = (s.related || []).map((i) => byId[i]);
  const kind = { core: 'Core service', extra: 'Specialist extra', support: s.formal || 'Training' }[s.group];
  const quoting = s.id === 'quotes';
  const actions = quoting
    ? btn(contact('quotes'), 'Ask about quoting only') + btn(contact('inbox-quotes'), 'Ask about enquiries and quoting', 'outline')
    : s.tool ? btn(...s.tool) + btn(contact(s.id), s.action, 'outline') : btn(contact(s.id), s.action);
  return pageHero(`<a href="/services.html">Services</a> / ${kind}`, esc(s.name), esc(s.intro || s.short), `${s.channels ? channelRow : ''}<div class="btn-row">${actions}</div>${quoting ? `<p>${link(...s.tool)}</p>` : ''}`)
    + (quoting ? section(head('Two ways to buy', 'On its own, or with enquiry management') + quoteOptions(review), { id: 'options' }) : '')
    + section(`${s.requires ? `<p class="prereq"><strong>Needs <a class="text-link" href="${byId[s.requires].path}">${esc(byId[s.requires].name)}</a>.</strong> This is an extra to that service and isn’t sold on its own.</p>` : ''}${s.id === 'care' ? `<p class="care-box care-box--top">${CARE_FULL}</p>` : ''}
  <div class="detail"><div class="detail-main"><p class="lead">${esc(s.who)}</p><h2>What you receive</h2>${checks(s.receives)}<h2>What stays with your team</h2><p>${esc(s.staff)}</p>${s.text ? `<h2>${s.text[0]}</h2>${s.text[1].map((t) => `<p>${esc(t)}</p>`).join('')}` : ''}<h2>What’s covered</h2><p>${esc(s.limits)}</p>${s.id === 'care' ? `<h2>What it costs</h2><ul class="plain-list"><li><strong>Quote Preparation &amp; Follow-Up on its own:</strong> ${careFee('quotes', review)}</li><li><strong>Customer Enquiry Management with quoting:</strong> ${careFee('inbox-quotes', review)}</li><li><strong>Other live workflows:</strong> ${p.main}${p.unit ? ' a month' : ''}, with the scope agreed in writing</li><li><strong>No care:</strong> €0 a month to Lev Innovations</li></ul><p>All care prices exclude VAT and are separate from the setup fee.</p>` : ''}${s.timing ? `<h2>${s.id === 'care' ? 'Notice' : 'Estimated delivery'}</h2><p>${esc(s.timing)}.${s.id === 'care' ? '' : ` ${TIMING}`}</p>` : ''}</div>
  <div class="detail-side">${sample(s.sample, 'h2')}
  <div class="card price-card"><h2>Price</h2><p class="offer-price">${p.main}</p>${p.unit ? `<p>${esc(p.unit)}</p>` : ''}${p.notes.map((n) => `<p>${esc(n)}${/€/.test(n) ? ', excluding VAT' : ''}</p>`).join('')}${p.proposed ? '<p class="proposed">Proposed, not approved</p>' : ''}${s.channels ? `<p>${CHANNEL_SHORT}</p>` : ''}${s.automation ? `<p>${CARE_SHORT}</p>` : ''}<p>You pay software, AI subscriptions, API and messaging charges directly to the provider.</p>${s.channels ? `<p>${CHANNEL_COSTS}</p>` : ''}${btn(contact(s.id), s.id === 'care' ? 'Ask about support' : 'Request a quote')}${link('/prices.html', 'See all pricing')}</div></div></div>`, { petal: quoting })
    + (related.length ? section(head('Related services', 'You may also want to look at') + serviceRows(related, review), { petal: !quoting }) : '')
    + section(`<p class="more-links">${link('/trust.html#approvals', 'How approval works')} ${link('/how-it-works.html', 'How we set it up')} ${link('/services.html', 'All services')}</p>`, { petal: quoting });
};

const faq = (items) => `<div class="grid grid-2">${items.map(([q, a]) => `<details class="card card--white acc" open><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('')}</div>`;

const JUMPS = [['pilot', 'Paid pilot'], ['fees', 'Core services'], ['specialist-extra', 'Specialist extra'], ['training', 'Training'], ['monthly-care', 'Optional monthly care'], ['setups', 'Suggested combinations'], ['faqs', 'FAQs']];
const pricesPage = ({ review }) => {
  const fee = showsFee(pilot, review);
  return pageHero('Fees and ways to start', 'Pricing', 'Each setup has a one-off fee. Ongoing help is optional and priced separately. Ask about any service directly, with no call, audit or pilot needed first.', `<div class="btn-row">${btn(contact('unsure'), 'Tell us about a task', 'outline')}</div>
  <nav class="jump" aria-labelledby="jump-label"><p id="jump-label">Jump to</p><ul>${JUMPS.map(([id, label]) => `<li><a class="text-link" href="#${id}">${label}</a></li>`).join('')}</ul></nav>`)
  + section(`<div class="narrow"><h2>Test one workflow first</h2><p class="lead">A paid pilot is a limited test of one workflow. We agree a starting figure and a measure of success, then compare the two.</p>${fee ? `<p><strong>${formatFee(pilot.fee)}, one-off, excluding VAT.</strong> If you go ahead with the matching full setup within 30 days, the full ${formatFee(pilot.fee)} comes off its price. Your written pilot terms confirm when the 30 days start.${pilot.approved ? '' : ' <span class="proposed">Proposed, not approved</span>'}</p>` : ''}<p>${btn(contact('pilot'), 'Ask about a pilot')}</p></div>`, { petal: true, id: 'pilot' })
  + section(`<h2 class="list-title">One-off setup fees</h2><p class="list-note"><strong>All prices exclude VAT.</strong> ${TIMING}</p>
  <div class="care-box channel-box" id="channels"><h3>Four communication channels included</h3><p>Email, website enquiry forms, WhatsApp Business and SMS are included in the setup fee for Customer Enquiry Management and Quote Preparation &amp; Follow-Up. Use one, several or all four without additional setup charges based on the number of channels.</p>${channelRow}<p class="small">${CHANNEL_COSTS}</p></div>${feeRows(inGroup('core'), review)}
  <h2 class="list-title" id="specialist-extra">Specialist extra, one-off</h2><p class="list-note">Added to Customer Enquiry Management, which you need first.</p>${feeRows(inGroup('extra'), review)}
  <h2 class="list-title" id="training">Training, one-off</h2>${feeRows([byId.workshop], review)}
  <h2 class="list-title" id="monthly-care">Optional monthly care</h2><p class="care-box">${CARE_FULL}</p>${feeRows([byId.care], review)}
  <p class="list-note">Care is ${careFee('quotes', review)} for quoting on its own and ${careFee('inbox-quotes', review)} for enquiry management with quoting. For other live workflows, we agree the scope in writing. All prices exclude VAT. You don’t need monthly care to keep using email, website forms, WhatsApp Business or SMS.</p>
  <div class="includes"><strong>Every setup includes</strong><span>✓ Accounts you own</span><span>✓ Staff approval</span><span>✓ Testing and training</span><span>✓ Written handover</span></div>`, { id: 'fees' })
  + section(head('Quoting', 'Two ways to buy quoting') + quoteOptions(review), { petal: true, id: 'quoting' })
  + section(head('Suggested setups', 'Common combinations', 'You can buy any of our six core services on its own, whatever your industry. Missed Calls & Customer Support is available only with Customer Enquiry Management.') + `<h3 class="list-title">Firms that send a lot of quotes</h3>${setupRows(QUOTE_SETUPS, review)}<h3 class="list-title">Accounting and bookkeeping practices</h3>${setupRows(DOCUMENT_SETUPS, review)}<p class="center-btn">${btn('/services.html', 'See individual services', 'outline')}</p>`, { id: 'setups' })
  + section(head('Questions', 'Good questions, straight answers') + faq([
    ['Is there a monthly payment?', `No, not unless you choose one. ${CARE_SHORT}`],
    ['Can I purchase quoting without Customer Enquiry Management?', 'Yes. Quote Preparation &amp; Follow-Up is available independently. It captures quotation requests from email, website forms, WhatsApp Business and SMS. If you also need help managing general customer enquiries, you can combine both services at a reduced setup fee.'],
    ['Which communication channels do you support?', `We support email, website enquiry forms, WhatsApp Business and SMS for enquiry management and quotation workflows. ${SMS_NOTE}`],
    ['Do I pay extra to connect more channels?', 'No. All four supported channels are included in the relevant setup fee. You can use one, several or all four. Third-party software and messaging charges may still apply.'],
    ['Can I use WhatsApp and SMS for quoting without purchasing enquiry management?', `Yes. Quote Preparation &amp; Follow-Up can capture quotation requests from email, website forms, WhatsApp Business and SMS independently of our general enquiry management service. ${SMS_NOTE}`],
    ['Can I keep my existing business phone number?', 'Where possible, yes. It depends on your current provider, number and account setup. In some cases, a dedicated business messaging number may be required. We check this with you before work begins.'],
    ['Can customers reply directly to text messages?', 'Not yet as standard. Before work begins, we confirm whether text replies are possible with your setup, and we test them before you rely on them. Otherwise, your texts can link customers to WhatsApp Business or a callback form.'],
    ['What else will I pay for?', 'Your own software, AI subscriptions, and any API, messaging or phone number charges. You pay those providers directly.'],
    ['What will I get in writing?', 'The scope, timing, one-off fee, any optional care and the third-party costs, before work starts.'],
    ['What if I need something outside the scope?', 'We quote for it separately, and you decide before any work starts.'],
    ['Do I have to start with a call, pilot or audit?', 'No. You can ask about any service directly.'],
    ['Will AI send messages without my approval?', 'No. Your team reviews and approves AI-drafted replies, quotations and follow-ups before they are sent. Pre-approved acknowledgements and missed-call text messages can be sent automatically when configured. They use fixed wording and aren’t written by AI.'],
    ['Can software I already have do this?', 'Sometimes. We check first, and if it can, we’ll tell you.'],
  ]), { petal: true, id: 'faqs' })
  + section(cta('Want a price for your business?', 'Tell us about the task and the tools you use. We’ll tell you which service fits and what it won’t do.', btn(contact('unsure'), 'Request a quote') + `<a class="text-link" href="${CALL}">Request a free call</a>`));
};

const howPage = () => pageHero('How it works', 'One task, five steps', 'We start with one recurring task, test it alongside the way you work now, and hand over a setup you own.')
  + section(`<ol class="timeline">${steps.map(([t, , long, get], i) => `<li class="t-step"><span class="t-num" aria-hidden="true">${i + 1}</span><div class="t-body"><h2>${t}</h2><p>${long}</p><span class="you-get"><b>YOU GET</b>${get}</span></div></li>`).join('')}</ol>`)
  + section(`<p class="care-box">${CARE_FULL}</p><p class="list-note">${TIMING}</p>`, { tight: true })
  + section(head('Measuring results', 'Compared with where you started', 'We don’t promise extra sales or a number of hours saved. We measure before and after, and show you what changed.') + `<div class="grid grid-4">${[['Response time', 'How long a customer waits for a person to reply'], ['Quotes followed up', 'The share of sent quotes that got a follow-up'], ['Time per document', 'Minutes spent entering or checking each one'], ['Actions finished', 'Meeting actions completed on time']].map(([a, b]) => `<article class="card card--white"><h3>${a}</h3><p>${b}</p></article>`).join('')}</div>`, { petal: true })
  + section(cta('Which task would you start with?', 'Describe one recurring task and we’ll tell you whether a simpler setup could help.', btn(contact('unsure'), 'Tell us about a task') + `<a class="text-link" href="${CALL}">Request a free call</a>`));

const trustPage = () => pageHero('Trust & data protection', 'How we look after your business', 'Who owns what, who approves what, how data is handled, and what happens if something goes wrong.')
  + section(`<article class="prose">
<h2 id="approvals">Your team approves what goes out</h2>
<p>Your team reviews and sends AI-drafted replies, quotes, follow-ups and document requests. ${AUTO}</p>
<ul><li>The enquiry acknowledgement is off unless you ask for it to be switched on.</li><li>Neither automatic message is written by AI. You approve the exact wording.</li><li>Neither comes with Quote Preparation &amp; Follow-Up on its own, which sends nothing automatically.</li><li>The meeting owner approves actions before they reach a task list.</li><li>Staff make financial entries themselves.</li><li>Complaints and billing disputes go to a person.</li></ul>
<h2 id="ownership">You own the accounts and files</h2>
<ul><li>Workflows are set up in accounts your business owns, including files and trackers.</li><li>If you stop working with us, you keep the setup and the written guidance.</li></ul>
<h2 id="access">Access</h2>
<ul><li>We agree which accounts and folders we need before we start, and ask only for what the work requires.</li><li>You control that access, and can remove it when the work ends.</li></ul>
<h2 id="data">How data is used</h2>
<ul><li>We agree how data will be handled, in writing, before any personal data is processed.</li><li>Data is used only for the workflow you’ve agreed.</li><li>Sensitive content isn’t used with AI unless you’ve explicitly authorised it.</li><li>Please don’t send client documents or sensitive details through this website.</li><li>SMS and WhatsApp aren’t suitable for financial records, identity documents or confidential details. Use a secure channel for those.</li></ul>
<p>For enquiries made through this website, see our <a href="/privacy.html">privacy policy</a>.</p>
<h2 id="tools">Other companies’ tools</h2>
<ul><li>A workflow may use AI, automation or messaging tools from other companies. We tell you which ones before you agree to the work.</li><li>You hold those accounts and pay those providers directly. See <a href="/prices.html">pricing</a>.</li><li>Each provider has its own terms on where and how it handles data. We go through the ones that matter with you, as they differ.</li></ul>
<h2 id="testing">Testing</h2>
<ul><li>New workflows run alongside your current process first.</li><li>Your staff review the drafts and exceptions before you rely on it.</li></ul>
<h2 id="issues">If something goes wrong</h2>
<ul><li>Your email inbox, files and existing software stay in place, so staff can go back to doing the task by hand.</li><li>The handover guide explains how to pause the workflow and carry on without it.</li></ul>
<h2 id="support">Handover and support</h2>
<ul><li>Every setup ends with a handover: training and written guidance for the people who’ll use it.</li><li>${CARE_SHORT}</li><li>With <a href="${byId.care.path}">optional monthly care</a>, we respond to problems by the next business day, during business hours. What’s covered is agreed in writing. We don’t offer round-the-clock cover or promise a fixed time to solve a problem.</li></ul>
<h2 id="cancel">Cancelling</h2>
<ul><li>Monthly care, if you choose it, rolls from month to month. You can cancel it with 30 days’ notice.</li><li>You keep your accounts, files and setup when it ends.</li></ul>
</article>`)
  + section(cta('Is there something we haven’t covered?', 'Ask us before you share any data or agree to any work.', btn(contact('unsure'), 'Ask a question')), { tight: true });

const aboutPage = () => pageHero('About', 'Practical AI help, based in Ireland', 'Lev Innovations helps Irish small and medium-sized businesses spend less time on recurring admin, without changing how the whole business works.')
  + section(`<div class="grid grid-2"><article class="card mission"><p class="eyebrow">Our mission</p><h2>Make AI useful, not complicated</h2><p>Help Irish SMEs put AI to work on everyday tasks, with their own team in charge and no technical staff needed.</p></article>
  <article class="card vision"><p class="eyebrow">Our approach</p><h2>Fix one thing properly</h2><p>A small change that your team uses every day is worth more than a big system nobody trusts.</p></article></div>
  <div class="name-story">${mark('currentColor')}<div><h2 style="font-size:24px">Why “Lev”?</h2><p>Lev is short for leverage. Our logo is a sturdy L lifting a small ball: a small push, a big result.</p></div></div>`)
  + section(head('How we think', 'Why we work this way') + `<div class="grid grid-3">${[['We start small', 'One task is easier to test, easier to measure and easier to stop if it isn’t working.'], ['We use the tools you have', 'Your team already knows them. We add to them where we can, and leave working systems in place.'], ['We’ll suggest the simpler fix', 'If a setting, a template or a feature you already pay for would solve it, we’ll say so.']].map(([a, b]) => `<article class="card card--white"><h3>${a}</h3><p>${b}</p></article>`).join('')}</div>`, { petal: true })
  + section(head('Who we help', 'Irish SMEs in any sector') + `<div class="narrow"><p class="lead">Enquiries, quotes, documents and meetings take up time in most businesses. We’ve prepared detailed examples for ${`<a class="text-link" href="/industries/quote-follow-up">sign, print, window and door firms</a>`} and ${`<a class="text-link" href="/industries/accounting-bookkeeping">accounting and bookkeeping practices</a>`}. If yours isn’t one of them, <a class="text-link" href="/services.html">all our services</a> are open to you.</p></div>`)
  + section(cta('Tell us what takes too long', 'A couple of sentences is enough to start.', btn(contact('unsure'), 'Tell us about a task') + `<a class="text-link" href="${CALL}">Request a free call</a>`), { tight: true });

// The value is what's sent, so it keeps the full name. `narrow` is a shorter label for phones.
const option = (v, label, slug, narrow) => `<option value="${esc(v)}"${slug ? ` data-slug="${slug}"` : ''}${narrow ? ` data-narrow="${esc(narrow)}"` : ''}>${esc(label || v)}</option>`;
// Shorter dropdown labels for the enquiry form only
const SHORT = { 'inbox-quotes': 'Enquiry Management + Quoting', 'workspace-inbox-quotes': 'AI Workspace + Enquiries + Quoting', 'workspace-documents': 'AI Workspace + Documents', 'front-desk': 'Enquiries + Missed Calls & Support' };
const NARROW = { audit: 'Workflow Audit & Roadmap', documents: 'Document Processing', brief: 'Weekly Operations Brief' };
const contactPage = ({ preview }) => `<div class="hero"><section class="container contact-grid">
  <div class="contact-copy">
    <p class="eyebrow">Get started</p>
    <h1>How can we help?</h1>
    <p class="lead">A few details are enough to start. We’ll reply within two working days.</p>
    <ul class="contact-details">
      <li><span class="icon-chip">${icons.mail}</span><a href="mailto:${EMAIL}">${EMAIL}</a></li>
      <li><span class="icon-chip">${icons.pin}</span>Based in Dublin, Ireland</li>
    </ul>
    <p class="note"><strong>Please leave out sensitive data and client documents.</strong> If we need an example, we’ll agree a safe way to share it first.</p>
  </div>
  <form class="form-card" id="contact-form" action="https://formspree.io/f/xqpbbpwk" method="POST">
    <h2 data-form-heading>Send an enquiry</h2>
    <p class="form-intro" data-form-intro aria-live="polite" hidden></p>
    <div class="form-success" hidden tabindex="-1">
      <span class="success-icon">${icons.tickDark}</span>
      <h2>Thanks, we’ve received your enquiry</h2>
      <p data-success-text>We’ll reply within two working days. Check your spam folder if you don’t hear from us.</p>
      <button class="btn btn--outline" type="button" data-send-another>Send another enquiry</button>
    </div>
    <label class="field">What are you interested in?
      <select name="service" aria-describedby="full-service">
        ${option('Not sure yet', 'Unsure', 'unsure')}
<optgroup label="Ways to start">${option('Request a free call', '', 'call')}${option('Free Workflow Sample', '', 'sample')}${option('Paid pilot', '', 'pilot')}</optgroup>
        <optgroup label="Core services">${inGroup('core').map((s) => option(s.name, '', s.id, NARROW[s.id])).join('')}</optgroup>
        <optgroup label="Services together">${Object.entries(setups).map(([id, ids]) => option(setupName(ids), SHORT[id], id)).join('')}</optgroup>
        <optgroup label="Extra for enquiry management">${inGroup('extra').map((s) => option(`${byId[s.requires].name} + ${s.name}`, SHORT[s.id], s.id)).join('')}</optgroup>
        <optgroup label="Training">${option(byId.workshop.name, '', 'workshop')}</optgroup>
        <optgroup label="Support for a live workflow">${option(`Ask about support (${byId.care.name.toLowerCase()})`, '', 'care', 'Ask about support')}</optgroup>
        ${option('Other', '', 'other')}
      </select>
    </label>
    <p class="full-choice" id="full-service" hidden></p>
    <p class="care-note" data-care-note>${CARE_SHORT}</p>
    <div class="form-row">
      <label class="field">Your name<input type="text" name="name" autocomplete="name" required aria-describedby="e-name"><span class="field-error" id="e-name" data-error-for="name" aria-live="polite"></span></label>
      <label class="field">Work email<input type="email" name="email" autocomplete="email" required aria-describedby="e-email"><span class="field-error" id="e-email" data-error-for="email" aria-live="polite"></span></label>
    </div>
    <label class="field" data-task-only>Which task would you like to improve?<textarea name="task" rows="4" placeholder="For example, we retype order details from emails" aria-describedby="e-task"></textarea><span class="field-error" id="e-task" data-error-for="task" aria-live="polite"></span></label>
    <fieldset class="optional"><legend>Optional details</legend>
      <label class="field">Company<input type="text" name="company" autocomplete="organization"></label>
      <label class="field">Industry<select name="industry" aria-describedby="full-industry">${option('', 'Choose one')}${option('Signs, print, windows, doors or fire and security', 'Print, signage, windows, doors & security', 'quotes', 'Print, signs, doors & security')}${option('Accounting or bookkeeping', '', 'accounting')}${['Construction or trades', 'Professional services', 'Retail or hospitality', 'Manufacturing or distribution', 'Health or care', 'Other', 'Unsure'].map((o) => option(o)).join('')}</select></label>
      <p class="full-choice" id="full-industry" hidden></p>
    <div class="form-stack" data-task-only>
      <fieldset class="contact-ways" aria-describedby="ways-help"><legend>How do customers currently contact you?</legend><p id="ways-help">Select all that apply.</p><div>${['Email', 'Website enquiry form', 'WhatsApp', 'SMS (text messages)', 'Phone calls', 'Other'].map((w) => `<label class="choice"><input type="checkbox" name="customer_contact_methods" value="${w}"><span>${w}</span></label>`).join('')}</div></fieldset>
      <label class="field">Tools you use now<input type="text" name="tools" placeholder="For example, Outlook and Excel"></label>
      <label class="field">How often does it come up?<select name="monthly_workload">${option('', 'Choose one')}${['Up to 20 times a month', '21 to 100 times a month', '101 to 500 times a month', 'More than 500 times a month', 'Unsure'].map((o) => option(o)).join('')}</select></label>
    </div></fieldset>
    <input type="hidden" name="_subject" value="${preview ? '[TEST from preview site] ' : ''}New enquiry from the Lev Innovations website">
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">
    <button class="btn btn--primary btn--block" type="submit">Send enquiry</button>
    <p class="form-status" role="status" aria-live="polite" hidden></p>
    <p class="form-note">We use your details to reply to you, not for newsletters. See our <a class="text-link" href="/privacy.html">privacy policy</a>.</p>
  </form>
</section></div>`;

const DESC = {
  audit: 'A review of up to three business processes, with delays identified and improvements ranked in a practical 90-day plan. For Irish SMEs.',
  workspace: 'One AI platform set up in your own account, with your approved information, safe-use guidance and up to ten starter templates. For Irish SMEs.',
  enquiries: 'Enquiries from email, website forms, WhatsApp Business and SMS, sorted, assigned and given a draft reply your team approves. For Irish SMEs.',
  documents: 'Details read from recurring documents, with gaps, mismatches and duplicates flagged for staff to review. For Irish SMEs.',
  brief: 'A one-page weekly summary from up to three sources, with meeting actions added only after the meeting owner approves.',
  quotes: 'Quote requests from email, website forms, WhatsApp Business and SMS become draft quotes, tracked and followed up. Available on its own.',
  'front-desk': 'An extra to Customer Enquiry Management. Voicemails become callback tasks, missed calls can get a pre-approved text, and routine replies are drafted.',
  workshop: 'A three-hour, hands-on AI workshop for staff on useful tasks, safe use and checking the results. For Irish businesses.',
  care: 'Optional monitoring, agreed fixes, a monthly review and a quarterly improvement for live workflows. Cancel with 30 days’ notice and keep your setup.',
};

export const pages = [
  { path: '/', title: 'Lev Innovations | AI consulting and automation for Irish SMEs', description: 'We help Irish businesses organise enquiries, follow up on quotes and check documents. AI prepares the drafts. Your team decides what goes out.', render: home, module: true,
    jsonld: { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Lev Innovations', url: `${SITE}/`, logo: `${SITE}/assets/favicon.svg`, image: `${SITE}/assets/social.png`, email: EMAIL, description: 'AI consulting and automation for Irish small and medium-sized businesses.', address: { '@type': 'PostalAddress', addressLocality: 'Dublin', addressCountry: 'IE' }, areaServed: { '@type': 'Country', name: 'Ireland' } } },
  { path: '/services.html', title: 'AI and automation services for Irish SMEs | Lev Innovations', description: 'Six core services with one-off fees, one specialist extra, staff training and optional monthly care. For small and medium-sized Irish businesses in any sector.', render: servicesPage },
  ...services.map((s) => ({ path: s.path, title: `${s.name} | Lev Innovations`, description: DESC[s.id], render: servicePage(s) })),
  ...industryPages,
  { path: '/how-it-works.html', title: 'How it works: one task, five steps | Lev Innovations', description: 'We start with one recurring task, agree the scope and a starting figure, test alongside your current process, then hand over a setup you own.', render: howPage },
  { path: '/prices.html', title: 'Pricing | Lev Innovations', description: 'One-off setup fees for each service, lower prices for some combinations, a paid pilot and optional monthly care. No mandatory monthly payment.', render: pricesPage },
  { path: '/trust.html', title: 'Trust & data protection | Lev Innovations', description: 'Who owns the setup, who approves what goes out, how data is used, and what happens if something goes wrong. In plain English.', render: trustPage },
  { path: '/about.html', title: 'About Lev Innovations | Practical AI help, based in Ireland', description: 'Why we start with one task, work with the tools you already have and recommend a simpler fix where there is one.', render: aboutPage },
  { path: '/contact.html', title: 'Get started | Lev Innovations', description: 'Tell us about one recurring task you’d like to improve, or ask for a free call. A couple of sentences is enough to start.', render: contactPage },
  { path: '/privacy.html', title: 'Privacy policy | Lev Innovations', description: 'What personal data this website collects, why we use it, who we share it with, how long we keep it and your rights.', render: () => pageHero('Privacy', 'Privacy policy', 'What we collect, why, and how you stay in control of it. Written in plain English.') + section(`<article class="prose">${readFileSync(new URL('./privacy.html', import.meta.url), 'utf8')}</article>`) },
  { path: '/404.html', title: 'Page not found | Lev Innovations', description: 'That page isn’t here.', render: () => pageHero('Page not found', 'That page isn’t here', 'It may have moved. These should get you back on track.', `<div class="btn-row">${btn('/', 'Go to the homepage')}${btn('/services.html', 'See our services', 'outline')}</div>`) },
];
