// Rules behind the calculator and the two examples. No page code here, so it can be tested on its own.

// ---- Quote calculator ----
const NUMBER = /^(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$/;
export function parseNumber(text) {
  const t = String(text ?? '').trim().replace(/^€\s*/, '').replace(/\s*%$/, '');
  if (t === '') return { blank: true };
  if (/^-/.test(t) && NUMBER.test(t.slice(1))) return { value: -Number(t.slice(1).replaceAll(',', '')) };
  if (!NUMBER.test(t)) return { invalid: true };
  return { value: Number(t.replaceAll(',', '')) };
}

export function quoteCheck(input) {
  const errors = {};
  const read = (name, blank, rules) => {
    const n = parseNumber(input[name]);
    if (n.blank) errors[name] = blank;
    else if (n.invalid || !Number.isFinite(n.value)) errors[name] = 'Enter a number, using digits only.';
    else errors[name] = rules(n.value);
    if (!errors[name]) delete errors[name];
    return n.value;
  };
  const quotes = read('quotes', 'Enter how many quotes you send. Use 0 if there are none.', (v) => (v < 0 ? 'Enter 0 or more.' : !Number.isInteger(v) ? 'Enter a whole number of quotes.' : ''));
  const percent = read('percent', 'Enter a percentage. Use 0 if every quote gets a follow-up.', (v) => (v < 0 || v > 100 ? 'Enter a percentage from 0 to 100.' : ''));
  const value = read('value', 'Enter the average value of a quote.', (v) => (v < 0 ? 'Enter 0 or more.' : ''));
  if (Object.keys(errors).length) return { errors };
  const missed = (quotes * percent) / 100;
  return { missed, total: missed * value };
}
export const formatCount = (n) => new Intl.NumberFormat('en-IE', { maximumFractionDigits: 1 }).format(n);
export const formatEuro = (n) => new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

// ---- Quote follow-up example ----
export const DAYS = [3, 7, 14];
export const MAX_SIDE = 1000; // the example price list covers signs up to 1,000 x 1,000 mm
export const quoteStart = () => ({ stage: 'request', width: null, height: null, day: 0, drafts: { 3: 'scheduled', 7: 'scheduled', 14: 'scheduled' }, status: 'open', error: '' });
export const waitingDraft = (s) => DAYS.find((d) => s.drafts[d] === 'waiting');

export function quoteStep(state, action) {
  const s = { ...state, drafts: { ...state.drafts }, error: '' };
  switch (action.type) {
    case 'reset': return quoteStart();
    case 'show-draft': return { ...s, stage: 'details' };
    case 'send-details': return { ...s, stage: 'dimensions' };
    case 'dimensions': {
      const [w, h] = [action.width, action.height].map((v) => parseNumber(v).value);
      if (!(w > 0) || !(h > 0)) return { ...s, error: 'Enter a width and a height in millimetres, both more than 0.' };
      if (w > MAX_SIDE || h > MAX_SIDE) return { ...s, error: 'That size isn’t on the example price list, so the request would go to the estimator. To carry on, use up to 1,000 × 1,000 mm.' };
      return { ...s, width: w, height: h, stage: 'quote' };
    }
    case 'advance': {
      const next = DAYS.find((d) => d > s.day);
      if (!next || s.status !== 'open' || !['quote', 'follow-up'].includes(s.stage)) return state;
      // A later draft is never prepared while an earlier one is unsent.
      s.drafts[next] = waitingDraft(s) ? 'skipped' : 'waiting';
      return { ...s, stage: 'follow-up', day: next };
    }
    case 'approve': {
      const d = waitingDraft(s);
      if (!d || s.status !== 'open') return state;
      s.drafts[d] = 'sent';
      return s;
    }
    case 'close': { // reply, opt-out, won or lost
      if (s.stage !== 'follow-up' || !['replied', 'opted out', 'won', 'lost'].includes(action.status)) return state;
      for (const d of DAYS) if (['scheduled', 'waiting'].includes(s.drafts[d])) s.drafts[d] = 'stopped';
      return { ...s, status: action.status };
    }
    default: return state;
  }
}

// ---- Document example ---- (amounts in cent, so sums are exact)
export const LINES = [
  { id: 1, date: '2 Dec', ref: 'TW-1041', item: 'Shelving', net: 40000, vat: 9200, total: 49200 },
  { id: 2, date: '9 Dec', ref: '', item: 'Display unit', net: 26000, vat: 5980, total: 31980 },
  { id: 3, date: '16 Dec', ref: 'TW-1043', item: 'Counter unit', net: 60000, vat: 13800, total: 73800 },
  { id: 4, date: '16 Dec', ref: 'TW-1043', item: 'Counter unit', net: 60000, vat: 13800, total: 73800 },
  { id: 5, date: '22 Dec', ref: 'TW-1045', item: 'Shelving', net: 32000, vat: 7630, total: 39360 },
];
export const STATEMENT_TOTAL = 194340;
export const money = (cent) => new Intl.NumberFormat('en-IE', { minimumFractionDigits: 2 }).format(cent / 100);

export const docStart = () => ({ request: 'none', duplicate: 'open', vat: 7630, error: '', exported: false });
export function docStep(state, action) {
  const s = { ...state, error: '' };
  switch (action.type) {
    case 'reset': return docStart();
    case 'flag-reference': return s.request === 'none' ? { ...s, request: 'draft' } : state;
    case 'approve-request': return s.request === 'draft' ? { ...s, request: 'approved' } : state;
    case 'duplicate': return ['leave out', 'keep', 'open'].includes(action.choice) ? { ...s, duplicate: action.choice } : state;
    case 'vat': {
      const n = parseNumber(action.value);
      if (!(n.value >= 0)) return { ...s, error: 'Enter the VAT amount from the document, for example 73.60.' };
      const cent = Math.round(n.value * 100);
      const line = LINES[4];
      return { ...s, vat: cent, error: line.net + cent === line.total ? '' : `Net plus VAT still doesn’t match the total of ${money(line.total)}. Check the figure on the document.` };
    }
    case 'export': return { ...s, exported: true };
    default: return state;
  }
}
export function docLines(s) {
  return LINES.map((l) => {
    const line = l.id === 5 ? { ...l, vat: s.vat } : { ...l };
    line.status = 'Ready for review';
    if (l.id === 2) line.status = { none: 'Missing reference', draft: 'Missing reference', approved: 'On hold' }[s.request];
    if (l.id === 4 && s.duplicate !== 'keep') line.status = s.duplicate === 'open' ? 'Possible duplicate' : 'Left out as a duplicate';
    if (l.id === 4 && s.duplicate === 'keep') line.status = 'Check totals';
    if (line.net + line.vat !== line.total) line.status = 'VAT doesn’t match';
    line.ok = line.status === 'Ready for review';
    return line;
  });
}
export const exportLines = (s) => docLines(s).filter((l) => !(l.id === 4 && s.duplicate === 'leave out'));
export const openItems = (s) => [
  s.request !== 'approved' && 'the missing reference', s.duplicate === 'open' && 'the possible duplicate',
  s.duplicate === 'keep' && 'the totals, as both similar lines are kept',
  LINES[4].net + s.vat !== LINES[4].total && 'the VAT figure'].filter(Boolean);
export const exportTotal = (s) => exportLines(s).reduce((sum, l) => sum + l.total, 0);
export const exportCsv = (s) => ['date,reference,item,net,vat,total,status', ...exportLines(s).map((l) => [l.date, l.ref, l.item, ...[l.net, l.vat, l.total].map((c) => (c / 100).toFixed(2)), `"${l.status}"`].join(','))].join('\n');
