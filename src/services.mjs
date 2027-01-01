// The one place for services and fees. Every page reads from here.
//
// To publish a fee, set `approved: true` on that service's price.
// Until then the public build shows `ask` instead, and the fee appears only in the review build.
// `amount: null` means the fee is not decided, so no build shows a number.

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
    timing: 'About 5 business days',
    price: { kind: 'setup', amount: '€950', approved: false, ask: 'Request a quote' },
    action: 'Ask about an audit',
    sample: { title: 'Roadmap entry', rows: [['Process', 'Quote requests'], ['Delay', 'Waiting for missing sizes'], ['First fix', 'One checklist for every request']], status: 'Ranked first of three' },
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
    timing: 'About 5 to 7 business days',
    extras: ['workshop'],
    price: { kind: 'setup', amount: '€1,850', approved: false, ask: 'Request a quote' },
    action: 'Ask about a workspace',
    sample: { title: 'Starter template', rows: [['Task', 'Reply to a price question'], ['Uses', 'Your approved price list'], ['Before sending', 'Staff check the facts and tone']], status: 'Approved for the team to use' },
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
    limits: 'Covers up to three channels, one inbox and one tracker or CRM. It doesn’t include quote handling after a quote is sent. That’s the Quote Preparation & Follow-Up extra.',
    timing: 'About 5 weeks, including 14 days alongside your normal replies',
    extras: ['quotes', 'front-desk', 'care'],
    price: { kind: 'setup', amount: '€2,600', approved: false, ask: 'Request a quote' },
    action: 'Discuss my enquiries',
    sample: { title: 'New enquiry: 12 office chairs', rows: [['Assigned to', 'Niamh'], ['Missing', 'Delivery address'], ['Draft reply', '“Thanks for getting in touch. Where should we deliver, and when do you need them?”']], status: 'Waiting for Niamh’s approval' },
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
    timing: 'About 3 to 4 weeks',
    extras: ['care'],
    price: { kind: 'setup', amount: '€2,800', approved: false, ask: 'Request a quote' },
    action: 'Discuss a document workflow',
    tool: ['/industries/accounting-bookkeeping#demo', 'Try the document demo'],
    sample: { title: 'Monthly sales statement', rows: [['Field', 'VAT'], ['Read as', '€76.30'], ['Check', 'Net plus VAT doesn’t match the total']], status: 'Flagged for review' },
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
    timing: 'About 3 weeks',
    extras: ['care'],
    price: { kind: 'setup', amount: '€1,750', bundle: '€1,250 when bought with Enquiry & Inbox Management or Document Processing', approved: false, ask: 'Request a quote' },
    action: 'Ask about a weekly brief',
    sample: { title: 'Action from Tuesday’s meeting', rows: [['Action', 'Confirm the supplier’s lead time'], ['Proposed owner', 'Niamh'], ['Proposed due date', 'Friday']], status: 'Waiting for the meeting owner’s approval' },
  },
  {
    id: 'quotes', path: '/services/quote-follow-up', group: 'extra', requires: 'enquiries',
    name: 'Quote Preparation & Follow-Up',
    short: 'Standard quotes drafted or sent quotes imported, with follow-ups ready to approve.',
    who: 'For businesses that send a lot of quotes and lose track of who replied.',
    receives: [
      'Either standard quotes drafted from your approved price list, or quotes you’ve already sent imported from your software',
      'Follow-up drafts for days 3, 7 and 14 after a quote is sent',
      'Follow-ups that stop when the customer replies, opts out or the quote is closed',
      'A weekly list of quiet quotes and a won or lost status for each',
    ],
    staff: 'Your team approves and sends every quote and follow-up. Bespoke estimates go to a person.',
    limits: 'You choose one route, drafting or importing, when we agree the scope. Your quoting software stays in place. We check that it can share sent quotes before you commit.',
    extras: ['care'],
    price: { kind: 'extra', amount: null, approved: false, ask: 'Request a quote' },
    action: 'Discuss my follow-up process',
    tool: ['/industries/quote-follow-up#quote-check', 'Check my quote follow-up'],
    sample: { title: 'Quote Q-118, sent 3 days ago', rows: [['Customer', 'Harbour Lane Café'], ['Draft', '“Just checking you received our quote. Any questions?”'], ['Next draft', 'Day 7, if there’s no reply']], status: 'Waiting for approval' },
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
    extras: ['care'],
    price: { kind: 'extra', amount: '€950–€1,250', approved: false, ask: 'Request a quote' },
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
    pairs: ['workspace'],
    price: { kind: 'setup', amount: '€1,250', bundle: '€950 when bought with Business AI Workspace Setup', approved: false, ask: 'Request a quote' },
    action: 'Ask about training',
    sample: { title: 'Workshop exercise', rows: [['Task', 'Check an AI-drafted reply'], ['Find', 'One wrong price and one guess'], ['Then', 'Correct it from the approved list']], status: 'Checked by a person' },
  },
  {
    id: 'care', path: '/services/monitoring-support', group: 'support',
    name: 'Automation Monitoring & Support',
    short: 'Optional monthly help to keep a live workflow running well.',
    who: 'For clients with a live inbox, document or weekly brief workflow, and any extras attached to it.',
    receives: [
      'Monitoring, with alerts when something stops working',
      'Fixes when a connected tool changes',
      'A monthly review of results against your starting figures',
      'One improvement each quarter',
    ],
    staff: 'Your team keeps approving drafts as normal, and tells us when something looks wrong.',
    limits: 'We respond by the next business day, during business hours. It isn’t a round-the-clock service. New channels, documents or tools are quoted separately.',
    timing: 'Rolling monthly, with 30 days’ notice',
    pairs: ['enquiries', 'documents', 'brief'],
    price: { kind: 'monthly', amount: '€300–€450', approved: false, ask: 'Ask about pricing' },
    action: 'Ask about support',
    sample: { title: 'Alert: enquiry inbox', rows: [['Problem', 'The mailbox connection expired'], ['Meanwhile', 'Staff reply from the inbox as usual'], ['Next step', 'Reconnect and recheck']], status: 'Being fixed' },
  },
];

// The paid pilot fee and its credit terms are also unapproved.
export const pilot = { amount: '€500–€750', approved: false };

export const byId = Object.fromEntries(services.map((s) => [s.id, s]));
export const inGroup = (group) => services.filter((s) => s.group === group);

const UNIT = { setup: 'one-off, excluding VAT', extra: 'extra, one-off, excluding VAT', monthly: 'a month, excluding VAT' };

export const showsFee = (price, review) => Boolean(price.amount) && (price.approved || review);

// What a visitor sees for a price: { main, unit, bundle, proposed }
export function priceView(price, review) {
  if (!showsFee(price, review)) return { main: price.ask, unit: price.kind === 'extra' ? 'Extra to Enquiry & Inbox Management' : '', bundle: '', proposed: false };
  return { main: price.amount, unit: UNIT[price.kind], bundle: price.bundle || '', proposed: !price.approved };
}

// Every unapproved amount, used by the build to stop one reaching the public site.
export const unapprovedAmounts = () => [...services.map((s) => s.price), pilot]
  .filter((p) => !p.approved)
  .flatMap((p) => `${p.amount || ''} ${p.bundle || ''}`.match(/€[\d,]+/g) || []);
