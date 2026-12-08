export const CHART_BOUNDS = Object.freeze({ minX: 8, maxX: 92, minY: 10, maxY: 88 });
export const MAX_TRACES = 18;
export const STEP = 9;

const finite = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const clamp = (value, low, high) => Math.min(high, Math.max(low, finite(value, low)));

function unit(seed) {
  let value = (Math.trunc(finite(seed, 1)) >>> 0) || 1;
  value ^= value << 13; value ^= value >>> 17; value ^= value << 5;
  return (value >>> 0) / 4294967296;
}

export function boundedPoint(point, fallback = { x: 50, y: 50 }) {
  return {
    x: clamp(point?.x, CHART_BOUNDS.minX, CHART_BOUNDS.maxX) || clamp(fallback.x, CHART_BOUNDS.minX, CHART_BOUNDS.maxX),
    y: clamp(point?.y, CHART_BOUNDS.minY, CHART_BOUNDS.maxY) || clamp(fallback.y, CHART_BOUNDS.minY, CHART_BOUNDS.maxY),
  };
}

// Convert screen pixels through an SVG's inverse screen matrix. Keeping this
// pure makes the letterboxed viewBox mapping testable without a browser.
export function chartPointFromScreen(clientX, clientY, inverse, fallback = { x: 50, y: 50 }) {
  const x = Number(clientX);
  const y = Number(clientY);
  const coefficients = ['a', 'b', 'c', 'd', 'e', 'f'].map((key) => Number(inverse?.[key]));
  if (![x, y, ...coefficients].every(Number.isFinite)) return boundedPoint(fallback);
  const [a, b, c, d, e, f] = coefficients;
  return boundedPoint({ x: a * x + c * y + e, y: b * x + d * y + f }, fallback);
}

// A deterministic invented coast. It does not model or copy any real place.
export function coastline(seed = 17, centre = { x: 63, y: 48 }, points = 14) {
  const safeCentre = boundedPoint(centre);
  const count = Math.round(clamp(points, 8, 24));
  const safeSeed = Math.trunc(clamp(seed, 1, 1_000_000_000));
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count;
    const grain = unit(safeSeed + index * 7919);
    const shoulder = unit(safeSeed * 3 + index * 104729);
    const radius = 5.5 + grain * 3.4 + Math.sin(angle * 3 + shoulder) * 1.15;
    return {
      x: clamp(safeCentre.x + Math.cos(angle) * radius * 1.25, 1, 99),
      y: clamp(safeCentre.y + Math.sin(angle) * radius, 1, 99),
    };
  });
}

export function coastPath(points) {
  if (!Array.isArray(points) || points.length < 3) return '';
  const valid = points.map((point) => ({ x: finite(point?.x, 50), y: finite(point?.y, 50) }));
  return `${valid.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ')} Z`;
}

export function initialState() {
  return {
    locator: { x: 21, y: 28 },
    island: { x: 63, y: 49 },
    seed: 1708,
    traces: [],
    pins: [],
    relocations: 0,
    distortion: 0,
  };
}

function traceFrom(state) {
  return { seed: state.seed, island: { ...state.island } };
}

export function directionBetween(from, to) {
  const dx = finite(to?.x) - finite(from?.x);
  const dy = finite(to?.y) - finite(from?.y);
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'east' : 'west';
  return dy >= 0 ? 'south' : 'north';
}

function relocatedIsland(state) {
  const nextSeed = ((state.seed * 1664525 + 1013904223) >>> 0) || 1;
  const dx = state.island.x - state.locator.x;
  const dy = state.island.y - state.locator.y;
  const magnitude = Math.hypot(dx, dy) || 1;
  const driftX = (dx / magnitude) * 31 + (unit(nextSeed) - 0.5) * 30;
  const driftY = (dy / magnitude) * 27 + (unit(nextSeed + 41) - 0.5) * 24;
  let island = boundedPoint({ x: state.island.x + driftX, y: state.island.y + driftY });
  if (Math.hypot(island.x - state.locator.x, island.y - state.locator.y) < 26) {
    island = boundedPoint({ x: state.locator.x < 50 ? 82 : 18, y: state.locator.y < 50 ? 78 : 22 });
  }
  return { island, seed: nextSeed };
}

export function moveLocator(state, x, y) {
  const locator = boundedPoint({ x, y }, state.locator);
  const next = { ...state, locator };
  if (Math.hypot(locator.x - state.island.x, locator.y - state.island.y) > 16) {
    return { state: next, moved: false, direction: null };
  }
  const relocated = relocatedIsland(next);
  return {
    state: {
      ...next,
      island: relocated.island,
      seed: relocated.seed,
      traces: [...state.traces, traceFrom(state)].slice(-MAX_TRACES),
      relocations: state.relocations + 1,
    },
    moved: true,
    direction: directionBetween(state.island, relocated.island),
  };
}

export function nudgeLocator(state, direction) {
  const deltas = {
    north: [0, -STEP], east: [STEP, 0], south: [0, STEP], west: [-STEP, 0],
  };
  const delta = deltas[direction];
  if (!delta) return { state, moved: false, direction: null };
  return moveLocator(state, state.locator.x + delta[0], state.locator.y + delta[1]);
}

export function pinChart(state) {
  const trace = traceFrom(state);
  const distorted = relocatedIsland({ ...state, seed: state.seed + 97 });
  return {
    ...state,
    island: distorted.island,
    seed: distorted.seed,
    traces: [...state.traces, trace].slice(-MAX_TRACES),
    pins: [...state.pins, { ...state.locator }].slice(-MAX_TRACES),
    relocations: state.relocations + 1,
    distortion: (state.distortion + 1) % 9,
  };
}

export function pointerMayStart(activePointerId, pointerId, isPrimary, button) {
  return activePointerId == null && Number.isInteger(pointerId) && isPrimary === true && button === 0;
}

export function pointerOwns(activePointerId, pointerId) {
  return activePointerId != null && activePointerId === pointerId;
}
