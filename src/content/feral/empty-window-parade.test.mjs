import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTHORED_ORDER, PERFORMERS, STILL_PROGRESS, advanceParade, bringNext, durationForPace,
  createAnimationLoop, focusTargetBeforeAdvance, focusTargetForMotionMode, frameFor,
  initialParade, nextStillPose, normaliseOrder, performerById, reorder,
  withPace, withWindowWidth,
} from './empty-window-parade.mjs';

test('the authored parade is isolated and names seven original performers', () => {
  const first = initialParade();
  first.order.reverse();
  assert.deepEqual(initialParade().order, [...AUTHORED_ORDER]);
  assert.equal(PERFORMERS.length, 7);
  assert.equal(new Set(PERFORMERS.map(({ id }) => id)).size, 7);
  assert.equal(PERFORMERS.every(({ name, gesture }) => name && gesture), true);
});

test('hostile and partial orders become one complete known procession', () => {
  const order = normaliseOrder(['empty-flag', 'empty-flag', 'unknown', 'silent-bell']);
  assert.deepEqual(order.slice(0, 2), ['empty-flag', 'silent-bell']);
  assert.equal(order.length, AUTHORED_ORDER.length);
  assert.deepEqual(normaliseOrder(null), [...AUTHORED_ORDER]);
});

test('each native reorder operation remains bounded', () => {
  assert.deepEqual(reorder(AUTHORED_ORDER, 'stilt-coat', 'earlier'), [...AUTHORED_ORDER]);
  assert.deepEqual(reorder(AUTHORED_ORDER, 'empty-flag', 'later'), [...AUTHORED_ORDER]);
  const moved = reorder(AUTHORED_ORDER, 'silent-bell', 'earlier');
  assert.equal(moved.indexOf('silent-bell'), 2);
  assert.deepEqual(reorder(moved, 'unknown', 'later'), moved);
});

test('bringing a named performer next retains every other performer', () => {
  const order = bringNext(AUTHORED_ORDER, 'backward-chair');
  assert.equal(order[0], 'backward-chair');
  assert.deepEqual(new Set(order), new Set(AUTHORED_ORDER));
  assert.deepEqual(bringNext(order, 'backward-chair'), order);
});

test('pace and window controls clamp hostile input without mutating state', () => {
  const authored = initialParade();
  assert.equal(withPace(authored, 99).pace, 2);
  assert.equal(withPace(authored, 'bad').pace, 1);
  assert.equal(withWindowWidth(authored, -4).windowWidth, 38);
  assert.equal(withWindowWidth(authored, Infinity).windowWidth, 66);
  assert.equal(authored.windowWidth, 66);
  assert.ok(durationForPace(2) < durationForPace(.5));
});

test('animated frames stay finite and perform one middle gesture', () => {
  const authored = initialParade();
  const opening = frameFor(authored);
  const middle = frameFor({ ...authored, elapsed: opening.duration / 2 });
  const exit = frameFor({ ...authored, elapsed: opening.duration * 5 });
  assert.deepEqual([opening.progress, middle.progress, exit.progress], [0, .5, 1]);
  assert.equal(opening.gesture, 0);
  assert.equal(middle.gesture, 1);
  assert.ok(exit.gesture >= 0 && exit.gesture < 1e-12);
});

test('the endless procession wraps without losing its chosen order', () => {
  let state = { ...initialParade(), order: bringNext(AUTHORED_ORDER, 'empty-flag') };
  for (let index = 0; index < AUTHORED_ORDER.length; index += 1) state = advanceParade(state);
  assert.equal(state.index, 0);
  assert.equal(frameFor(state).id, 'empty-flag');
});

test('reduced motion advances through authored still poses and performers', () => {
  let state = initialParade();
  const seen = [];
  for (let step = 0; step < STILL_PROGRESS.length * 2; step += 1) {
    state = nextStillPose(state);
    seen.push(frameFor(state));
  }
  assert.equal(state.held, true);
  assert.equal(seen.every(({ progress }) => STILL_PROGRESS.includes(progress)), true);
  assert.equal(seen[0].id, AUTHORED_ORDER[0]);
  assert.equal(seen.at(-1).id, AUTHORED_ORDER[2]);
  assert.equal(performerById('not-known').id, AUTHORED_ORDER[0]);
});

test('one animation loop can stop for pagehide and restart once after pageshow', () => {
  let nextId = 0;
  const pending = new Map();
  const cancelled = [];
  const seen = [];
  const loop = createAnimationLoop({
    requestFrame(callback) {
      nextId += 1;
      pending.set(nextId, callback);
      return nextId;
    },
    cancelFrame(id) {
      cancelled.push(id);
      pending.delete(id);
    },
    onFrame(time) { seen.push(time); },
  });

  assert.equal(loop.start(), true);
  assert.equal(loop.start(), false);
  assert.deepEqual([...pending.keys()], [1]);
  assert.equal(loop.stop(), true);
  assert.equal(loop.stop(), false);
  assert.deepEqual(cancelled, [1]);
  assert.equal(loop.start(), true);
  assert.equal(loop.start(), false);
  const callback = pending.get(2);
  pending.delete(2);
  callback(240);
  assert.deepEqual(seen, [240]);
  assert.deepEqual([...pending.keys()], [3]);
});

test('automatic advance recovers focus only from the exiting performer', () => {
  assert.equal(focusTargetBeforeAdvance('silent-bell', 'silent-bell'), 'hold');
  assert.equal(focusTargetBeforeAdvance('ribbon-wheel', 'silent-bell'), 'preserve');
  assert.equal(focusTargetBeforeAdvance(undefined, 'silent-bell'), 'preserve');
});

test('motion-mode changes recover focus to the newly visible transport control', () => {
  assert.equal(focusTargetForMotionMode('hold', true), 'still');
  assert.equal(focusTargetForMotionMode('still', false), 'hold');
  assert.equal(focusTargetForMotionMode('hold', false), 'preserve');
  assert.equal(focusTargetForMotionMode('still', true), 'preserve');
  assert.equal(focusTargetForMotionMode(undefined, true), 'preserve');
});
