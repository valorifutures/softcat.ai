import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pricePerMillion, planPriceSnapshot, runPriceSnapshot, PRICE_SOURCE } from '../model-price-snapshot.mjs';

const checkedAt = '2026-09-13T00:35:00Z';
const roster = () => Array.from({ length: 5 }, (_, i) => ({ id: `example/model-${i}`, name: `Model ${i}`, provider: 'Example', context: { status: 'reported', catalogueTokens: 128000, providerTokens: 64000, outputTokens: 16000, checkedAt: '2026-09-13T02:31:34Z', source: 'https://openrouter.ai/api/v1/models' },
  inputPrice: 1, outputPrice: 2, pricingStatus: 'verified', pricingCheckedAt: '2026-09-12T12:00:00Z', pricingSource: PRICE_SOURCE,
  weights: { source: 'kept-exactly', licence: 'custom' }, trackedSince: '2026-02-01' }));
const catalogue = () => ({ data: roster().map(model => ({ id: model.id, pricing: { prompt: '0.000001', completion: '0.000002' }, context_length: 999999 })) });

test('only finite non-negative decimal quotes are prices and explicit zero is valid', () => {
  assert.equal(pricePerMillion('0'), 0);
  assert.equal(pricePerMillion('0.00000036'), 0.36);
  assert.equal(pricePerMillion('1.5e-6'), 1.5);
  assert.ok(pricePerMillion('1e-20') > 0);
  for (const invalid of [null, undefined, '', ' ', '0x10', '-1', Infinity, NaN, true, [], {}, '1e999', '1e-999']) assert.equal(pricePerMillion(invalid), null);
});

test('snapshot uses exact roster IDs, preserves non-price data and never mutates inputs', () => {
  const models = roster(), original = structuredClone(models), data = catalogue();
  data.data[0].pricing.prompt = '0.0000015';
  data.data.push({ id: 'new/untracked-model', pricing: { prompt: '0', completion: '0' } });
  const plan = planPriceSnapshot(models, data, checkedAt);
  assert.deepEqual(models, original);
  assert.equal(plan.models.length, models.length);
  assert.equal(plan.models[0].inputPrice, 1.5);
  assert.deepEqual(plan.models[0].context, roster()[0].context);
  assert.deepEqual(plan.models[0].weights, original[0].weights);
  assert.equal(plan.models[0].trackedSince, original[0].trackedSince);
  assert.equal(plan.models[0].pricingCheckedAt, checkedAt);
  assert.equal(plan.summary.priceChanges, 1);
  assert.equal(plan.summary.verified, 5);
});

test('large changes, zero-to-paid changes and locked prices require review', () => {
  const models = roster(), data = catalogue();
  data.data[0].pricing.prompt = '0.00000151';
  models[1].inputPrice = 0;
  models[2].lockedFields = ['outputPrice']; data.data[2].pricing.completion = '0.0000021';
  const plan = planPriceSnapshot(models, data, checkedAt);
  assert.equal(plan.summary.reviewNeeded, 3);
  assert.equal(plan.models[0].inputPrice, 1);
  assert.equal(plan.models[1].inputPrice, 0);
  assert.equal(plan.models[2].outputPrice, 2);
  assert.equal(plan.checks[0].issues[0].reason, 'delta-over-50-percent');
  assert.equal(plan.checks[2].issues[0].reason, 'locked');
  assert.equal(plan.checks[2].quoted.outputPrice, 2.1);
});

test('unlisted and invalid quotes remain unknown without erasing valid identity data', () => {
  const models = roster(), data = catalogue();
  data.data.pop(); delete data.data[0].pricing.completion;
  const plan = planPriceSnapshot(models, data, checkedAt);
  assert.equal(plan.models[4].pricingStatus, 'not-listed');
  assert.equal(plan.models[4].inputPrice, null); assert.equal(plan.models[4].outputPrice, null);
  assert.equal(plan.models[4].name, 'Model 4');
  assert.equal(plan.models[0].pricingStatus, 'unverified'); assert.equal(plan.models[0].outputPrice, null);
  assert.equal(plan.summary.notListed, 1); assert.equal(plan.summary.unverified, 1);
});

test('known unlisted IDs do not consume the allowance for a newly unavailable model', () => {
  const models = roster(), data = catalogue();
  models[4].pricingStatus = 'not-listed';
  data.data.pop(); data.data.pop();
  const plan = planPriceSnapshot(models, data, checkedAt);
  assert.equal(plan.summary.expectedListedModels, 4);
  assert.equal(plan.summary.expectedListedMatched, 3);
  assert.equal(plan.summary.newlyNotListed, 1);
  assert.equal(plan.summary.allowedNewlyNotListed, 1);
  assert.equal(plan.summary.notListed, 2);
});

test('catalogue volume is checked against the last successful snapshot', () => {
  const data = catalogue();
  assert.throws(() => planPriceSnapshot(roster(), data, checkedAt, { previousCatalogueModels: 100 }), /previous snapshot had 100/);
  const plan = planPriceSnapshot(roster(), data, checkedAt, { previousCatalogueModels: 6 });
  assert.equal(plan.summary.catalogueFloor, 5);
});

test('a genuine zero quote stays verified when it matches the recorded price', () => {
  const models = roster(), data = catalogue();
  models[0].inputPrice = 0; models[0].outputPrice = 0;
  data.data[0].pricing = { prompt: '0', completion: '0' };
  const plan = planPriceSnapshot(models, data, checkedAt);
  assert.equal(plan.models[0].pricingStatus, 'verified'); assert.equal(plan.models[0].outputPrice, 0);
});

test('empty, incomplete or ambiguous catalogues fail before producing an update plan', () => {
  const data = catalogue();
  for (const bad of [{}, { data: [] }, { data: data.data.slice(0, 3) }, { data: [...data.data, data.data[0]] }, { data: [...data.data, {}] }]) {
    assert.throws(() => planPriceSnapshot(roster(), bad, checkedAt));
  }
  assert.throws(() => planPriceSnapshot([...roster(), roster()[0]], data, checkedAt));
  assert.throws(() => planPriceSnapshot(roster(), data, 'not a date'));
});

test('a local read-only check can report a proposed verified change without a publication receipt', async () => {
  const models = JSON.parse(await readFile(new URL('../../src/data/models.json', import.meta.url), 'utf8'));
  const listed = models.filter(model => model.pricingStatus !== 'not-listed');
  const target = listed.find(model => Number.isFinite(model.inputPrice) && model.inputPrice > 0 && !model.lockedFields?.includes('inputPrice'));
  const data = listed.map(model => ({ id: model.id, pricing: {
    prompt: String(model.inputPrice / 1_000_000), completion: String(model.outputPrice / 1_000_000),
  } }));
  data.find(entry => entry.id === target.id).pricing.prompt = String(target.inputPrice * 1.1 / 1_000_000);
  while (data.length < 476) data.push({ id: `test/untracked-${data.length}`, pricing: { prompt: '0', completion: '0' } });

  const originalFetch = globalThis.fetch;
  const originalRunId = process.env.GITHUB_RUN_ID;
  const originalRepository = process.env.GITHUB_REPOSITORY;
  globalThis.fetch = async () => ({ ok: true, text: async () => JSON.stringify({ data }) });
  delete process.env.GITHUB_RUN_ID;
  delete process.env.GITHUB_REPOSITORY;
  try {
    const snapshot = await runPriceSnapshot({ write: false });
    assert.equal(snapshot.workflowUrl, null);
    assert.ok(snapshot.priceChanges >= 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalRunId === undefined) delete process.env.GITHUB_RUN_ID; else process.env.GITHUB_RUN_ID = originalRunId;
    if (originalRepository === undefined) delete process.env.GITHUB_REPOSITORY; else process.env.GITHUB_REPOSITORY = originalRepository;
  }
});
