import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../js/logic.js';

const check = (quotes, percent, value) => L.quoteCheck({ quotes, percent, value });

test('calculator: worked example', () => {
  const r = check('40', '25', '2,000');
  assert.deepEqual(r, { missed: 10, total: 20000 });
  assert.equal(L.formatEuro(r.total), '€20,000');
});
test('calculator: zero is an answer, blank is not', () => {
  assert.deepEqual(check('0', '0', '0'), { missed: 0, total: 0 });
  assert.deepEqual(Object.keys(check('', ' ', '').errors), ['quotes', 'percent', 'value']);
});
test('calculator: negative, out-of-range, fractional and non-numeric input', () => {
  assert.deepEqual(Object.keys(check('-1', '-5', '-10').errors), ['quotes', 'percent', 'value']);
  assert.ok(check('10', '100.1', '5').errors.percent);
  assert.ok(check('10.5', '10', '5').errors.quotes);
  assert.ok(check('ten', '10', '5').errors.quotes);
  assert.ok(check('10', '10', '1,5').errors.value);
  assert.ok(!check('10', '100', '5').errors);
});
test('calculator: rounds only for display', () => {
  const r = check('33', '33', '1000');
  assert.equal(r.total, 10890);
  assert.equal(L.formatCount(r.missed), '10.9');
});

const run = (...actions) => actions.reduce(L.quoteStep, L.quoteStart());
const toDay3 = [{ type: 'show-draft' }, { type: 'send-details' }, { type: 'dimensions', width: '600', height: '400' }, { type: 'advance' }];
const advance = { type: 'advance' }; const approve = { type: 'approve' };

test('quote example: one draft per stage when each is sent', () => {
  const s = run(...toDay3, approve, advance, approve, advance, approve);
  assert.deepEqual(s.drafts, { 3: 'sent', 7: 'sent', 14: 'sent' });
  assert.equal(L.quoteStep(s, advance), s);
});
test('quote example: no later draft while an earlier one is unsent', () => {
  const s = run(...toDay3, advance, advance);
  assert.deepEqual(s.drafts, { 3: 'waiting', 7: 'skipped', 14: 'skipped' });
});
test('quote example: reply, opt-out, win and loss all stop follow-ups', () => {
  for (const status of ['replied', 'opted out', 'won', 'lost']) {
    const s = run(...toDay3, approve, { type: 'close', status });
    assert.deepEqual(s.drafts, { 3: 'sent', 7: 'stopped', 14: 'stopped' });
    assert.equal(L.quoteStep(s, advance), s);
    assert.equal(L.quoteStep(s, approve), s);
  }
});
test('quote example: size checks and reset', () => {
  const at = run(toDay3[0], toDay3[1]);
  for (const [width, height] of [['', '400'], ['0', '4'], ['-5', '4'], ['abc', '4'], ['2000', '400']]) {
    const s = L.quoteStep(at, { type: 'dimensions', width, height });
    assert.ok(s.error); assert.equal(s.stage, 'dimensions');
  }
  assert.deepEqual(run(...toDay3, { type: 'reset' }), L.quoteStart());
});

test('document example: three items, then a matching total', () => {
  let s = L.docStart();
  assert.equal(L.openItems(s).length, 3);
  s = L.docStep(s, { type: 'approve-request' });
  assert.equal(s.request, 'none', 'a request cannot be approved before it is drafted');
  for (const a of [{ type: 'flag-reference' }, { type: 'approve-request' }, { type: 'duplicate', choice: 'leave out' }, { type: 'vat', value: '73.60' }]) s = L.docStep(s, a);
  assert.deepEqual(L.openItems(s), []);
  assert.equal(L.exportTotal(s), L.STATEMENT_TOTAL);
  assert.equal(L.exportCsv(s).split('\n').length, 5);
  assert.match(L.exportCsv(s), /9 Dec,,Display unit.*On hold/);
  assert.deepEqual(L.docStep(s, { type: 'reset' }), L.docStart());
});
test('document example: wrong VAT stays flagged, keeping both does not match', () => {
  const s = L.docStep(L.docStart(), { type: 'vat', value: '70' });
  assert.ok(s.error); assert.ok(L.openItems(s).includes('the VAT figure'));
  assert.ok(L.docStep(s, { type: 'vat', value: '' }).error);
  const kept = L.docStep(s, { type: 'duplicate', choice: 'keep' });
  assert.equal(L.money(L.exportTotal(kept)), '2,681.40');
  assert.equal(L.money(L.STATEMENT_TOTAL), '1,943.40');
  assert.ok(L.openItems(kept).some((i) => i.includes('totals')));
  assert.match(L.exportCsv(kept), /Check totals/);
});
