import assert from 'node:assert/strict';
import test from 'node:test';
import {
  REVIEW_FAIL_DAYS,
  REVIEW_WARN_DAYS,
  reviewAgeDays,
  reviewFreshness,
} from '../../src/lib/horizon-review-freshness.mjs';

const dateAfter = (date, days) => new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000);

test('supporting forecasts become review-due only after the 90-day boundary', () => {
  const reviewed = '2026-09-12';
  assert.deepEqual(reviewFreshness(reviewed, dateAfter(reviewed, REVIEW_WARN_DAYS)), {
    state: 'current',
    ageDays: 90,
  });
  assert.deepEqual(reviewFreshness(reviewed, dateAfter(reviewed, REVIEW_WARN_DAYS + 1)), {
    state: 'due',
    ageDays: 91,
  });
});

test('the public state matches the validator failure boundary', () => {
  const reviewed = '2026-09-12';
  assert.equal(reviewFreshness(reviewed, dateAfter(reviewed, REVIEW_FAIL_DAYS)).state, 'due');
  assert.equal(reviewFreshness(reviewed, dateAfter(reviewed, REVIEW_FAIL_DAYS + 1)).state, 'expired');
});

test('invalid and future dates cannot look current', () => {
  assert.equal(reviewAgeDays('2026-02-30', new Date('2026-12-12T23:00:00Z')), null);
  assert.deepEqual(reviewFreshness('2026-12-13', new Date('2026-12-12T23:00:00Z')), {
    state: 'invalid',
    ageDays: null,
  });
});
