import test from 'node:test';
import assert from 'node:assert/strict';
import { appendPriceEvents, priceEventCurrentStatus, priceEventHistoryErrors, priceEventsFromChecks, recentPriceEvents, validatePriceEvents } from '../../src/lib/model-price-events.mjs';

const source = 'https://openrouter.ai/api/v1/models';
const workflow = 'https://github.com/valorifutures/softcat.ai/actions/runs/12345';
const changed = {
  type: 'changed', modelId: 'maker/model', checkedAt: '2026-01-02T03:04:05.000Z', source, workflowUrl: workflow,
  previous: { inputPrice: 1, outputPrice: 2 }, applied: { inputPrice: 1.5, outputPrice: 2 },
};

test('validates a chronological price-event history against the model catalogue', () => {
  const first = { ...changed, type: 'newly-available', checkedAt: '2026-01-01T03:04:05.000Z',
    previous: { inputPrice: null, outputPrice: null } };
  assert.deepEqual(validatePriceEvents([first, changed], { modelIds: new Set(['maker/model']), now: Date.parse('2026-02-01') }), []);
  assert.ok(validatePriceEvents([changed, first], { now: Date.parse('2026-02-01') }).some(error => error.includes('not chronological')));
  assert.ok(validatePriceEvents([changed], { modelIds: new Set(['another/model']), now: Date.parse('2026-02-01') }).some(error => error.includes('not in the current catalogue')));
  assert.ok(validatePriceEvents([{ ...changed, workflowUrl: 'https://example.com/run' }], { now: Date.parse('2026-02-01') }).some(error => error.includes('workflow receipt')));
  assert.ok(validatePriceEvents([{ ...changed, checkedAt: '2027-01-01T00:00:00Z' }], { now: Date.parse('2026-02-01') }).some(error => error.includes('future')));
  assert.ok(validatePriceEvents([changed, changed], { now: Date.parse('2026-02-01') }).some(error => error.includes('duplicate')));
});

test('derives verified and bounded partial changes while excluding held values', () => {
  const events = priceEventsFromChecks([
    { id: 'maker/changed', status: 'verified', previous: { inputPrice: 1, outputPrice: 2 }, applied: { inputPrice: 1, outputPrice: 3 } },
    { id: 'maker/new', status: 'verified', previous: { inputPrice: null, outputPrice: null }, applied: { inputPrice: 0.4, outputPrice: 1.2 } },
    { id: 'maker/same', status: 'verified', previous: { inputPrice: 1, outputPrice: 2 }, applied: { inputPrice: 1, outputPrice: 2 } },
    { id: 'maker/partial', status: 'review-needed', previous: { inputPrice: 1, outputPrice: 2 }, applied: { inputPrice: 1, outputPrice: 2.1 } },
    { id: 'maker/held', status: 'review-needed', previous: { inputPrice: 1, outputPrice: 2 }, applied: { inputPrice: 1, outputPrice: 2 } },
  ], '2026-01-03T00:00:00Z', workflow);
  assert.deepEqual(events.map(event => [event.modelId, event.type]), [
    ['maker/changed', 'changed'], ['maker/new', 'newly-available'], ['maker/partial', 'changed'],
  ]);
  assert.deepEqual(events.at(-1).applied, { inputPrice: 1, outputPrice: 2.1 });
});

test('appends new receipts while preserving history and making retries idempotent', () => {
  const checks = [{ id: 'maker/new', status: 'verified', previous: { inputPrice: null, outputPrice: null }, applied: { inputPrice: 0.4, outputPrice: 1.2 } }];
  const added = appendPriceEvents([changed], checks, '2026-01-03T00:00:00Z', workflow);
  assert.equal(added.length, 2);
  assert.deepEqual(added[0], changed);
  assert.deepEqual(appendPriceEvents(added, checks, '2026-01-03T00:00:00Z', workflow), added);
  assert.throws(() => appendPriceEvents([changed], checks, '2026-01-01T00:00:00Z', workflow), /predates/);
  assert.throws(() => priceEventsFromChecks(checks, '2026-01-03T00:00:00Z', null), /workflow receipt/);
});

test('rejects removal, mutation or reordering of recorded price events', () => {
  const newer = { ...changed, checkedAt: '2026-01-03T03:04:05.000Z', modelId: 'maker/newer' };
  assert.deepEqual(priceEventHistoryErrors([changed], [changed, newer]), []);
  assert.match(priceEventHistoryErrors([changed, newer], [changed])[0], /removes 1/);
  assert.match(priceEventHistoryErrors([changed], [{ ...changed, applied: { inputPrice: 9, outputPrice: 2 } }])[0], /changed or reordered/);
  assert.match(priceEventHistoryErrors([changed, newer], [newer, changed])[0], /changed or reordered/);
});

test('returns the newest valid receipts without exposing malformed entries', () => {
  const newer = { ...changed, checkedAt: '2026-01-03T03:04:05.000Z', modelId: 'maker/newer' };
  const malformed = { ...changed, workflowUrl: 'javascript:alert(1)' };
  assert.deepEqual(recentPriceEvents([changed, malformed, newer], 1), [newer]);
  assert.deepEqual(recentPriceEvents([changed], -1), []);
});

test('keeps a historical receipt distinct from the latest catalogue status', () => {
  const model = { id: changed.modelId, pricingStatus: 'verified', inputPrice: 1.5, outputPrice: 2 };
  assert.equal(priceEventCurrentStatus(changed, model), 'Matches the latest verified price');
  assert.equal(priceEventCurrentStatus(changed, { ...model, outputPrice: 3 }), 'Superseded by a later verified price');
  assert.equal(priceEventCurrentStatus(changed, { ...model, pricingStatus: 'not-listed', inputPrice: null, outputPrice: null }), 'Not listed in the latest catalogue');
  assert.equal(priceEventCurrentStatus(changed, { ...model, pricingStatus: 'review-needed' }), 'Latest catalogue quote held for review');
  assert.equal(priceEventCurrentStatus(changed, { ...model, pricingStatus: 'unverified', outputPrice: null }), 'Latest catalogue price incomplete');
  assert.equal(priceEventCurrentStatus(changed, null), 'Current status unavailable');
});
