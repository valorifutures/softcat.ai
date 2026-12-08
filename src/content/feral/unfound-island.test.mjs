import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHART_BOUNDS, MAX_TRACES, boundedPoint, chartPointFromScreen, coastline, coastPath, initialState,
  moveLocator, nudgeLocator, pinChart, pointerMayStart, pointerOwns,
} from './unfound-island.mjs';

test('the authored chart is isolated each time', () => {
  const first = initialState();
  first.locator.x = 90;
  first.traces.push({ seed: 1, island: { x: 2, y: 2 } });
  assert.deepEqual(initialState(), {
    locator: { x: 21, y: 28 }, island: { x: 63, y: 49 }, seed: 1708,
    traces: [], pins: [], relocations: 0, distortion: 0,
  });
});

test('the same seed and centre always draw the same invented coast', () => {
  const first = coastline(1708, { x: 63, y: 49 });
  assert.deepEqual(first, coastline(1708, { x: 63, y: 49 }));
  assert.notDeepEqual(first, coastline(1709, { x: 63, y: 49 }));
  assert.match(coastPath(first), /^M .+ Z$/);
});

test('hostile numeric input remains finite and inside the chart', () => {
  for (const point of [boundedPoint({ x: Infinity, y: NaN }), boundedPoint({ x: -999, y: 999 }), boundedPoint(null)]) {
    assert.ok(Number.isFinite(point.x) && Number.isFinite(point.y));
    assert.ok(point.x >= CHART_BOUNDS.minX && point.x <= CHART_BOUNDS.maxX);
    assert.ok(point.y >= CHART_BOUNDS.minY && point.y <= CHART_BOUNDS.maxY);
  }
  assert.equal(coastline('bad', { x: NaN, y: Infinity }, 900).length, 24);
});

test('approaching the island relocates it and retains the previous coast', () => {
  const authored = initialState();
  const result = moveLocator(authored, 61, 48);
  assert.equal(result.moved, true);
  assert.ok(['north', 'east', 'south', 'west'].includes(result.direction));
  assert.deepEqual(result.state.traces, [{ seed: authored.seed, island: authored.island }]);
  assert.notDeepEqual(result.state.island, authored.island);
  assert.equal(authored.traces.length, 0);
});

test('movement and keyboard nudges are bounded', () => {
  let state = initialState();
  state = moveLocator(state, -1000, -1000).state;
  assert.deepEqual(state.locator, { x: CHART_BOUNDS.minX, y: CHART_BOUNDS.minY });
  for (let index = 0; index < 30; index += 1) state = nudgeLocator(state, 'south').state;
  assert.equal(state.locator.y, CHART_BOUNDS.maxY);
  assert.equal(nudgeLocator(state, 'nowhere').state, state);
});

test('pinning records the fixed survey point and distorts a new coast', () => {
  const authored = initialState();
  const pinned = pinChart(authored);
  assert.deepEqual(pinned.pins, [authored.locator]);
  assert.deepEqual(pinned.traces, [{ seed: authored.seed, island: authored.island }]);
  assert.notDeepEqual(pinned.island, authored.island);
  assert.equal(pinned.distortion, 1);
});

test('accumulated traces and pins stay bounded', () => {
  let state = initialState();
  for (let index = 0; index < MAX_TRACES + 9; index += 1) state = pinChart(state);
  assert.equal(state.traces.length, MAX_TRACES);
  assert.equal(state.pins.length, MAX_TRACES);
});

test('pointer ownership and letterboxed screen conversion stay deterministic', () => {
  assert.equal(pointerMayStart(null, 7, true, 0), true);
  assert.equal(pointerMayStart(7, 8, true, 0), false);
  assert.equal(pointerMayStart(null, 7, false, 0), false);
  assert.equal(pointerMayStart(null, 7, true, 2), false);
  assert.equal(pointerOwns(7, 7), true);
  assert.equal(pointerOwns(7, 8), false);
  const inverse = { a: .5, b: 0, c: 0, d: .25, e: -5, f: 2 };
  assert.deepEqual(chartPointFromScreen(70, 120, inverse), { x: 30, y: 32 });
  assert.deepEqual(chartPointFromScreen(Infinity, 120, inverse, { x: 21, y: 28 }), { x: 21, y: 28 });
  assert.deepEqual(chartPointFromScreen(70, 120, null, { x: 21, y: 28 }), { x: 21, y: 28 });
});
