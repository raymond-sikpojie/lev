// The one place for services and fees. Every page reads from here.
// The order below is the public order of the services.
//
// A fee is public when its price has `approved: true`. Set it to false to hide that fee, and any
// total that uses it, from the public site. The review build still shows it, marked as proposed.
// `together` is the lower fee when the service is bought with one of the services in `needs`.

export const services = [
  {
    id: 'audit', path: '/services/ai-workflow-audit', group: 'core',
    name: 'AI Workflow Audit & 90-Day Roadmap',
    short: 'Find out where work gets delayed and what to fix first.',
    who: 'For owners who know time is being lost but aren’t sure where to start.',
    receives: [
      'A review of up to three everyday processes',
      'A one-page scorecard showing where work is delayed',
      'A check of your current tools and how staff already use AI',
      'A 90-day plan that ranks the improvements, including quick fixes with tools you already have',
    ],
    staff: 'You choose the processes, give us an interview and decide which improvements to make.',
    limits: 'Covers up to three processes. Carrying out the plan is a separate piece of work.',
    timing: '5–7 working days',
    price: { kind: 'setup', fee: 950, approved: true },
    action: 'Ask about an audit',
    sample: { title: 'Roadmap entry', rows: [['Process', 'Quote requests'], ['Delay', 'Waiting for missing sizes'], ['First fix', 'One checklist for every request']], status: 'Ranked first of three' },
  },
  {
    id: 'enquiries', path: '/services/enquiry-inbox-management', group: 'core',
    name: 'Enquiry & Inbox Management',
    short: 'Every enquiry sorted, assigned and given a draft reply to check.',
    who: 'For businesses where enquiries sit in the inbox while the team is busy.',
    receives: [
      'Enquiries sorted and assigned to a named person',
      'Draft replies and requests for missing details, in your tone',
      'Follow-up drafts when a customer goes quiet before you’ve quoted',
      'A summary of who is still waiting, with complaints flagged to a person',
    ],
    staff: 'Your team reviews and sends every reply. A fixed acknowledgement can go out automatically, but only if you switch it on and approve the wording.',
    limits: 'Covers up to three channels, one inbox and one tracker or CRM. Preparing and following up quotes is a separate service, which costs less when you buy the two together.',
    timing: '5–6 weeks',
    automation: true, related: ['quotes', 'front-desk', 'brief', 'care'],
    price: { kind: 'setup', fee: 2600, approved: true },
    action: 'Discuss my enquiries',
    sample: { title: 'New enquiry: 12 office chairs', rows: [['Assigned to', 'Niamh'], ['Missing', 'Delivery address'], ['Draft reply', '“Thanks for getting in touch. Where should we deliver, and when do you need them?”']], status: 'Waiting for Niamh’s approval' },
  },
  {
    id: 'quotes', path: '/services/quote-follow-up', group: 'core',
    name: 'Quote Preparation & Follow-Up',
    short: 'Quotes drafted or imported, tracked, and followed up with your approval.',
    who: 'For businesses that send a lot of quotes and lose track of who replied. You can buy it on its own.',
    receives: [
      'Quote requests gathered from one inbox or one web form, and checked for missing details',
      'Draft requests for anything that’s missing',
      'Either standard quotes drafted from one approved price list and template, or quotes you’ve already sent imported from your software',
      'Follow-up drafts for days 3, 7 and 14 after a quote is sent. They stop on a reply, an opt-out, a win or a loss',
      'A recorded outcome for each quote and a weekly list of quiet ones',
    ],
    staff: 'Your team approves and sends every quote, request for details and follow-up. Bespoke estimates and items that aren’t on your price list go to a person. Quoting adds no automatic messages.',
    limits: 'The price covers one route, drafting or importing. If you’d like both, we quote for the extra work separately. Before importing, we check that your software can share sent quotes. On its own, this service leaves the rest of your inbox alone, so general enquiries and follow-ups before a quote is sent aren’t included.',
    timing: '3–4 weeks',
    automation: true, related: ['enquiries', 'workspace', 'care'],
    price: { kind: 'setup', fee: 2500, together: { fee: 1500, needs: ['enquiries'], text: 'when bought with Enquiry & Inbox Management' }, approved: true },
    action: 'Ask about quoting only',
    tool: ['/industries/quote-follow-up#quote-check', 'Check my quote follow-up'],
    sample: { title: 'Quote Q-118, sent 3 days ago', rows: [['Customer', 'Harbour Lane Café'], ['Draft', '“Just checking you received our quote. Any questions?”'], ['Next draft', 'Day 7, if the first follow-up was sent and the quote is still open with no reply or opt-out']], status: 'Waiting for approval' },
  },
  {
    id: 'documents', path: '/services/document-processing', group: 'core',
    name: 'Document Processing & Data Extraction',
    short: 'Details read from recurring documents, checked and queued for review.',
    who: 'For teams retyping details from documents their current software handles poorly.',
    receives: [
      'Documents collected from an agreed inbox or folder',
      'The fields you need read into one place',
      'Checks for missing details, mismatched totals and duplicates',
      'Draft requests for anything missing, ready for approval',
    ],
    staff: 'Your team reviews the output, sends any request and makes financial entries themselves.',
    limits: 'Covers one document type, up to three formats and one review destination. If your software already captures routine bills and receipts well, keep using it.',
    timing: '3–5 weeks',
    automation: true, related: ['workspace', 'brief', 'care'],
    price: { kind: 'setup', fee: 2800, approved: true },
    action: 'Discuss a document workflow',
    tool: ['/industries/accounting-bookkeeping#demo', 'Try the document demo'],
    sample: { title: 'Monthly sales statement', rows: [['Field', 'VAT'], ['Read as', '€76.30'], ['Check', 'Net plus VAT doesn’t match the total']], status: 'Flagged for review' },
  },
  {
    id: 'workspace', path: '/services/ai-workspace-setup', group: 'core',
    name: 'Business AI Workspace Setup',
    short: 'One AI workspace in your own account, using your approved information.',
    who: 'For teams where everyone uses AI differently, or nobody is sure what’s safe.',
    receives: [
      'One AI platform set up in an account your business owns',
      'Your approved services, prices, answers and tone added for it to work from',
      'Guidance on what staff can and can’t put into AI',
      'Up to ten starter templates or workflows, and a walkthrough',
    ],
    staff: 'One named person approves the information and keeps it current. Staff check every draft before using it.',
    limits: 'Covers one AI platform and up to ten templates or workflows. You pay for the AI subscription directly.',
    timing: '7–10 working days',
    related: ['workshop', 'quotes', 'documents'],
    price: { kind: 'setup', fee: 1850, approved: true },
    action: 'Ask about a workspace',
    sample: { title: 'Starter template', rows: [['Task', 'Reply to a price question'], ['Uses', 'Your approved price list'], ['Before sending', 'Staff check the facts and tone']], status: 'Approved for the team to use' },
  },
  {
    id: 'brief', path: '/services/weekly-operations-brief', group: 'core',
    name: 'Weekly Operations & Meeting Brief',
    short: 'One page on the week ahead, with meeting actions that don’t get lost.',
    who: 'For owners who chase updates across several systems and meetings.',
    receives: [
      'A one-page weekly summary from up to three sources you already use',
      'Meeting actions with proposed owners and due dates',
      'A clear note where a figure isn’t available, not a guess',
    ],
    staff: 'The meeting owner approves actions before they reach the task list.',
    limits: 'Covers up to three sources, one meeting platform and one task list. It reads your finance and CRM systems but doesn’t write to them.',
    timing: '3–4 weeks',
    automation: true, related: ['enquiries', 'documents', 'care'],
    price: { kind: 'setup', fee: 1750, together: { fee: 1250, needs: ['enquiries', 'documents'], text: 'when bought with Enquiry & Inbox Management or Document Processing & Data Extraction' }, approved: true },
    action: 'Ask about a weekly brief',
    sample: { title: 'Action from Tuesday’s meeting', rows: [['Action', 'Confirm the supplier’s lead time'], ['Proposed owner', 'Niamh'], ['Proposed due date', 'Friday']], status: 'Waiting for the meeting owner’s approval' },
  },
  {
    id: 'front-desk', path: '/services/missed-calls-customer-support', group: 'extra', requires: 'enquiries',
    name: 'Missed Calls & Customer Support',
    short: 'Voicemails turned into callback tasks, and routine replies drafted.',
    who: 'For businesses that miss calls or answer the same questions every day.',
    receives: [
      'Voicemails turned into written callback tasks',
      'Draft replies to routine questions, from your approved answers',
      'Complaints and billing disputes passed to a manager',
      'An optional fixed text after a missed call, if your phone system supports it',
    ],
    staff: 'Your team makes the callbacks and sends the replies. A manager handles complaints and billing disputes.',
    limits: 'AI doesn’t answer your calls. It shares the three-channel limit with Enquiry & Inbox Management. You pay messaging charges directly.',
    automation: true, related: ['enquiries', 'care'],
    price: { kind: 'extra', fee: [950, 1250], note: 'The exact fee is agreed before work starts.', approved: true },
    action: 'Discuss missed calls',
    sample: { title: 'Voicemail, 11:40', rows: [['Caller asked', 'When will my order arrive?'], ['Callback for', 'Niamh'], ['Due', 'Today, 4 pm']], status: 'Callback task ready' },
  },
  {
    id: 'workshop', path: '/services/ai-training', group: 'support',
    name: 'Practical AI Training for Staff',
    short: 'A three-hour, hands-on workshop using everyday tasks.',
    who: 'For teams that want to use AI with confidence and check what it produces.',
    receives: [
      'One three-hour, hands-on session',
      'Exercises based on useful tasks from your business',
      'Practice at spotting mistakes in AI output',
      'Clear guidance on safe use, to keep',
    ],
    staff: 'You choose suitable example tasks and leave out sensitive information.',
    limits: 'One session. We agree the group size and any travel cost before you book.',
    related: ['workspace'],
    price: { kind: 'setup', fee: 1250, together: { fee: 950, needs: ['workspace'], text: 'when bought with Business AI Workspace Setup' }, approved: true },
    action: 'Ask about training',
    sample: { title: 'Workshop exercise', rows: [['Task', 'Check an AI-drafted reply'], ['Find', 'One wrong price and one guess'], ['Then', 'Correct it from the approved list']], status: 'Checked by a person' },
  },
  {
    id: 'care', path: '/services/monitoring-support', group: 'support',
    name: 'Optional monthly care', formal: 'Automation Monitoring & Support',
    short: 'Automation monitoring and support, if you’d like us to look after a live workflow.',
    who: 'For clients with a live inbox, quoting, document or weekly brief workflow. It’s separate from every setup fee.',
    receives: [
      'Monitoring, with alerts when something stops working',
      'Agreed fixes, for example when a connected tool changes',
      'A monthly review of results against your starting figures',
      'One improvement each quarter',
    ],
    staff: 'Your team keeps approving drafts as normal, and tells us when something looks wrong.',
    limits: 'If something goes wrong, we respond by the next business day, during business hours. It isn’t a round-the-clock service, and we don’t promise a fixed time to solve a problem. New channels, documents or tools are quoted separately.',
    timing: 'Rolling monthly. You can cancel with 30 days’ notice and keep your setup',
    related: ['enquiries', 'quotes', 'documents', 'brief'],
    price: { kind: 'monthly', fee: [300, 450], approved: true },
    action: 'Ask about support',
    sample: { title: 'Alert: enquiry inbox', rows: [['Problem', 'The mailbox connection expired'], ['Meanwhile', 'Staff reply from the inbox as usual'], ['Next step', 'Reconnect and recheck']], status: 'Being fixed' },
  },
];

const fee = (n) => `€${n.toLocaleString('en-IE')}`;
export const formatFee = (f) => (Array.isArray(f) ? f.map(fee).join('–') : fee(f));

export const pilot = { fee: 650, approved: true };
// Monthly care for the two quoting options. The range for other workflows is on the care service.
export const careFor = { quotes: 300, 'inbox-quotes': 450 };

export const byId = Object.fromEntries(services.map((s) => [s.id, s]));
export const inGroup = (group) => services.filter((s) => s.group === group);

// Setups made of several services. Totals are worked out from the fees above.
export const setups = {
  'inbox-quotes': ['enquiries', 'quotes'],
  'workspace-inbox-quotes': ['workspace', 'enquiries', 'quotes'],
  'workspace-documents': ['workspace', 'documents'],
};
export const setupName = (ids) => ids.map((i) => byId[i].name).join(' + ');
export const setupTotal = (ids) => ids.reduce((sum, i) => {
  const { fee: full, together } = byId[i].price;
  return sum + (together?.needs.some((n) => ids.includes(n)) ? together.fee : full);
}, 0);

export const showsFee = (price, review) => Boolean(price.approved || review);

const UNIT = { setup: 'one-off, excluding VAT', extra: 'extra, one-off, excluding VAT', monthly: 'a month, excluding VAT. Optional' };
const ASK = 'Price on request';

// What a visitor sees for a price: { main, unit, notes, proposed }
export function priceView(price, review) {
  if (!showsFee(price, review)) return { main: ASK, unit: '', notes: [], proposed: false };
  const notes = [price.together && `${formatFee(price.together.fee)} ${price.together.text}`, price.note].filter(Boolean);
  return { main: formatFee(price.fee), unit: UNIT[price.kind], notes, proposed: !price.approved };
}
// A total is only as public as the fees it's made of.
export function totalView(ids, review) {
  const approved = ids.every((i) => byId[i].price.approved);
  return priceView({ kind: 'setup', fee: setupTotal(ids), approved }, review);
}

// Unapproved amounts that no approved price also uses. The build stops if one reaches the public site.
export function unapprovedAmounts(list = [...services.map((s) => s.price), pilot, ...Object.values(setups).map((ids) => ({ fee: setupTotal(ids), approved: ids.every((i) => byId[i].price.approved) }))]) {
  const amounts = (approved) => list.filter((p) => Boolean(p.approved) === approved).flatMap((p) => [p.fee, p.together?.fee ?? []].flat(2)).map(fee);
  const open = new Set(amounts(true));
  return amounts(false).filter((a) => !open.has(a));
}
