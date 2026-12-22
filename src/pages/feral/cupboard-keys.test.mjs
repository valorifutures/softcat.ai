import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DRAWERS, announcementForUpdate, cupboardSummary, initialCupboard, nudgeDrawer,
  openingFromPointer, setDrawer, shutEverything, voiceFor,
} from '../../content/feral/cupboard-keys.mjs';

test('six authored drawers begin closed and quiet', () => {
  const state = initialCupboard();
  assert.equal(DRAWERS.length, 6);
  assert.deepEqual(Object.values(state.openings), [0, 0, 0, 0, 0, 0]);
  assert.match(cupboardSummary(state), /quiet/);
});

test('drawer motion is bounded and unknown drawers cannot change state', () => {
  const start = initialCupboard();
  const open = setDrawer(start, DRAWERS[0].id, 4);
  assert.equal(open.openings[DRAWERS[0].id], 1);
  assert.equal(nudgeDrawer(open, DRAWERS[0].id, -8).openings[DRAWERS[0].id], 0);
  assert.strictEqual(setDrawer(open, 'secret-seventh-drawer', 1), open);
});

test('each opening continuously changes its local voice', () => {
  for (const drawer of DRAWERS) {
    const low = voiceFor(drawer, 0.2);
    const high = voiceFor(drawer, 0.8);
    assert.ok(high.frequency > low.frequency);
    assert.ok(high.filter > low.filter);
    assert.ok(high.gain > low.gain);
  }
  assert.equal(voiceFor(DRAWERS[0], 0).gain, 0);
});

test('pointer travel maps to a bounded opening', () => {
  const rect = { top: 100, height: 300 };
  assert.equal(openingFromPointer(100, rect), 0);
  assert.equal(openingFromPointer(190, rect), 0.5);
  assert.equal(openingFromPointer(500, rect), 1);
  assert.equal(openingFromPointer(5, null), null);
});

test('summary reports one or several voices and reset forgets the arrangement', () => {
  let state = setDrawer(initialCupboard(), DRAWERS[1].id, 0.4);
  assert.equal(cupboardSummary(state), 'Top right drawer is humming.');
  state = setDrawer(state, DRAWERS[4].id, 0.7);
  assert.equal(cupboardSummary(state), '2 drawers are humming together.');
  assert.deepEqual(shutEverything(), initialCupboard());
});

test('automatic drawer frames never produce announced text', () => {
  const state = setDrawer(initialCupboard(), DRAWERS[0].id, 0.42);
  assert.equal(announcementForUpdate('automatic', state), '');
  assert.equal(announcementForUpdate('deliberate', state), 'Top left drawer is humming.');
});
