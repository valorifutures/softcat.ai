import test from 'node:test';
import assert from 'node:assert/strict';
import { OBJECTS, START_LAMP, STAGE, initialState, moveEntity, objectById, pointerCanStart, pointerMatches, rotateObject, shadowProjection, shortcutIntent } from '../../content/feral/one-inch-night.mjs';

test('authored state contains six distinct ordinary objects and an independent lamp', () => {
  const state = initialState();
  assert.equal(state.objects.length, 6);
  assert.equal(new Set(state.objects.map(({ id }) => id)).size, 6);
  state.objects[0].x = 1;
  assert.equal(OBJECTS[0].x, 255);
  assert.deepEqual(state.lamp, START_LAMP);
});

test('movement is finite and stays inside the paper stage', () => {
  assert.deepEqual(moveEntity({ x: 500, y: 300 }, -9999, 9999), { x: STAGE.margin, y: STAGE.height - STAGE.margin });
  assert.deepEqual(moveEntity({ x: 500, y: 300 }, Number.NaN, Infinity), { x: 500, y: 300 });
});

test('rotation wraps and rejects non-finite drift', () => {
  assert.equal(rotateObject({ rotation: 350 }, 30).rotation, 20);
  assert.equal(rotateObject({ rotation: 7 }, Number.NaN).rotation, 7);
});

test('lamp height changes the invented shadow without moving the card', () => {
  const object = OBJECTS[0];
  const low = shadowProjection(object, { ...START_LAMP, height: 20 });
  const high = shadowProjection(object, { ...START_LAMP, height: 100 });
  assert.ok(Math.abs(low.x - object.x) > Math.abs(high.x - object.x));
  assert.ok(low.scaleX > high.scaleX);
  assert.equal(object.x, 255);
});

test('all projections remain finite and visually bounded at hostile inputs', () => {
  for (const object of OBJECTS) {
    const projection = shadowProjection(object, { x: Infinity, y: Number.NaN, height: -999 });
    for (const value of Object.values(projection)) assert.ok(Number.isFinite(value));
    assert.ok(projection.x >= -140 && projection.x <= STAGE.width + 140);
    assert.ok(projection.y >= -100 && projection.y <= STAGE.height + 150);
  }
});

test('lookup finds only the authored cards', () => {
  const state = initialState();
  assert.equal(objectById(state, 'leaf')?.label, 'Leaf');
  assert.equal(objectById(state, 'moon'), null);
});

test('one primary pointer owns a drag until its matching release', () => {
  assert.equal(pointerCanStart(null, 7, true, 0), true);
  assert.equal(pointerCanStart(7, 8, true, 0), false);
  assert.equal(pointerCanStart(null, 8, false, 0), false);
  assert.equal(pointerCanStart(null, 8, true, 2), false);
  assert.equal(pointerMatches(7, 7), true);
  assert.equal(pointerMatches(7, 8), false);
});

test('shortcuts require theatre focus and preserve browser modifier combinations', () => {
  assert.deepEqual(shortcutIntent('ArrowRight', { inside: true }), { kind: 'move', dx: 4, dy: 0 });
  assert.deepEqual(shortcutIntent('ArrowRight', { inside: true, shiftKey: true }), { kind: 'move', dx: 16, dy: 0 });
  assert.deepEqual(shortcutIntent('q', { inside: true }), { kind: 'turn', degrees: -5 });
  assert.equal(shortcutIntent('ArrowLeft', { inside: false }), null);
  assert.equal(shortcutIntent('e', { inside: true, ctrlKey: true }), null);
  assert.equal(shortcutIntent('ArrowUp', { inside: true, input: true }), null);
});
