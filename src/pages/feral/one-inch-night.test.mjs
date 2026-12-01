import test from 'node:test';
import assert from 'node:assert/strict';
import { OBJECTS, START_LAMP, STAGE, initialState, moveEntity, objectById, rotateObject, shadowProjection } from '../../content/feral/one-inch-night.mjs';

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
