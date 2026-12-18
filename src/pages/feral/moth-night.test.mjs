import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LIGHT_MODES, MOTHS, advanceNight, initialNight, mothPose, moveLamp,
  nudgeLamp, pointFromScreen, pointerOwnerAfter, releaseAll, setHeld, setLight,
  toggleMoth, wingbeatAnnouncement,
} from '../../content/feral/moth-night.mjs';

test('the authored night has exactly eighteen distinct moths and four bounded behaviours', () => {
  assert.equal(MOTHS.length, 18);
  assert.equal(new Set(MOTHS.map(({ id }) => id)).size, 18);
  assert.deepEqual(new Set(MOTHS.map(({ behaviour }) => behaviour)), new Set(['approach', 'overshoot', 'circle', 'abandon']));
  assert.ok(MOTHS.every(({ mark, size }) => mark && size >= 0.7 && size <= 1.3));
});

test('lamp movement and native direction nudges stay inside the authored field', () => {
  let state = moveLamp(initialNight(), 9, -4);
  assert.deepEqual(state.lamp, { x: 0.94, y: 0.08 });
  state = nudgeLamp(state, 'left', 0.15);
  assert.deepEqual(state.lamp, { x: 0.7899999999999999, y: 0.08 });
  assert.equal(nudgeLamp(state, 'sideways'), state);
});

test('screen coordinates reject invalid rectangles and clamp hostile points', () => {
  assert.equal(pointFromScreen(2, 3, { left: 0, top: 0, width: 0, height: 10 }), null);
  assert.equal(pointFromScreen(NaN, 3, { left: 0, top: 0, width: 10, height: 10 }), null);
  assert.deepEqual(pointFromScreen(-20, 500, { left: 10, top: 20, width: 200, height: 100 }), { x: 0.06, y: 0.9 });
});

test('cover remembers the last lit position while later lamp movement stays independent', () => {
  let state = moveLamp(initialNight(), 0.72, 0.33);
  state = setLight(state, 'covered');
  state = moveLamp(state, 0.20, 0.80);
  assert.deepEqual(state.rememberedLamp, { x: 0.72, y: 0.33 });
  assert.deepEqual(state.lamp, { x: 0.2, y: 0.8 });
  assert.equal(state.coveredAt, 0);
  assert.deepEqual(LIGHT_MODES, ['bright', 'low', 'covered']);
});

test('covered moths leave their remembered light for bounded dark positions', () => {
  let state = setLight(moveLamp(initialNight(), 0.8, 0.7), 'covered');
  const remembered = mothPose(state, 'm01');
  state = advanceNight(state, 24);
  const loosened = mothPose(state, 'm01');
  assert.notDeepEqual(remembered, loosened);
  for (const moth of MOTHS) {
    const pose = mothPose(state, moth.id);
    assert.ok(pose.x >= 0.035 && pose.x <= 0.965);
    assert.ok(pose.y >= 0.055 && pose.y <= 0.945);
    assert.ok(Number.isFinite(pose.angle));
  }
});

test('a moth can rest on its authored edge, return to flight and all can be released', () => {
  let state = toggleMoth(initialNight(), 'm01');
  assert.deepEqual(state.resting, ['m01']);
  assert.equal(mothPose(state, 'm01').resting, true);
  state = toggleMoth(state, 'm02');
  assert.deepEqual(releaseAll(state).resting, []);
  state = toggleMoth(state, 'm01');
  assert.deepEqual(state.resting, ['m02']);
  assert.equal(toggleMoth(state, 'unknown'), state);
});

test('holding and one deliberate wingbeat are independent operations', () => {
  let state = setHeld(initialNight(), true);
  assert.equal(state.held, true);
  state = advanceNight(state);
  assert.equal(state.step, 1);
  assert.equal(state.held, true);
  state = setHeld(state, false);
  assert.equal(state.held, false);
});

test('invalid light modes and unknown poses fail without inventing state', () => {
  const state = initialNight();
  assert.equal(setLight(state, 'ultraviolet'), state);
  assert.equal(mothPose(state, 'm99'), null);
  assert.deepEqual(setLight(setLight(state, 'low'), 'bright').rememberedLamp, state.lamp);
});

test('automatic frames are silent while a deliberate wingbeat may announce', () => {
  assert.equal(wingbeatAnnouncement('automatic', 12), '');
  assert.equal(wingbeatAnnouncement('deliberate', 12), 'One deliberate wingbeat. No pattern was read.');
  assert.equal(wingbeatAnnouncement('unknown', 12), '');
});

test('page lifecycle cleanup clears an owned pointer even without a release event', () => {
  let owner = pointerOwnerAfter(null, 'pointerdown', 41);
  assert.equal(owner, 41);
  assert.equal(pointerOwnerAfter(owner, 'pointerdown', 42), 41);
  assert.equal(pointerOwnerAfter(owner, 'pointerup', 42), 41);
  assert.equal(pointerOwnerAfter(owner, 'pagehide'), null);
  owner = pointerOwnerAfter(null, 'pointerdown', 42);
  assert.equal(pointerOwnerAfter(owner, 'pointercancel', 42), null);
  assert.equal(pointerOwnerAfter(owner, 'lostpointercapture'), null);
});
