export const AUTHORED_ORDER = Object.freeze([
  'stilt-coat',
  'ribbon-wheel',
  'kneed-ladder',
  'silent-bell',
  'three-foot-cloud',
  'backward-chair',
  'empty-flag',
]);

export const PERFORMERS = Object.freeze([
  Object.freeze({ id: 'stilt-coat', name: 'Coat carried by stilts', gesture: 'bows without bending' }),
  Object.freeze({ id: 'ribbon-wheel', name: 'Wheel wearing ribbons', gesture: 'turns once the wrong way' }),
  Object.freeze({ id: 'kneed-ladder', name: 'Ladder with knees', gesture: 'kneels above the ground' }),
  Object.freeze({ id: 'silent-bell', name: 'Bell that never rings', gesture: 'swings around its silence' }),
  Object.freeze({ id: 'three-foot-cloud', name: 'Striped cloud on three feet', gesture: 'steps over its own weather' }),
  Object.freeze({ id: 'backward-chair', name: 'Chair walking backwards', gesture: 'offers its seat to the wall' }),
  Object.freeze({ id: 'empty-flag', name: 'Red flag bearing no emblem', gesture: 'salutes nothing in particular' }),
]);

export const STILL_PROGRESS = Object.freeze([0.18, 0.5, 0.82]);

const finite = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const clamp = (value, low, high, fallback = low) => Math.min(high, Math.max(low, finite(value, fallback)));

export function normaliseOrder(order) {
  if (!Array.isArray(order)) return [...AUTHORED_ORDER];
  const known = new Set(AUTHORED_ORDER);
  const unique = [];
  order.forEach((id) => {
    if (known.has(id) && !unique.includes(id)) unique.push(id);
  });
  AUTHORED_ORDER.forEach((id) => { if (!unique.includes(id)) unique.push(id); });
  return unique;
}

export function initialParade() {
  return {
    order: [...AUTHORED_ORDER],
    index: 0,
    elapsed: 0,
    pace: 1,
    windowWidth: 66,
    held: false,
    stillPose: 1,
  };
}

export function performerById(id) {
  return PERFORMERS.find((performer) => performer.id === id) ?? PERFORMERS[0];
}

export function durationForPace(pace) {
  return 6200 / clamp(pace, 0.5, 2, 1);
}

export function withPace(state, pace) {
  return { ...state, pace: clamp(pace, 0.5, 2, 1) };
}

export function withWindowWidth(state, width) {
  return { ...state, windowWidth: clamp(width, 38, 88, 66) };
}

export function reorder(order, id, direction) {
  const next = normaliseOrder(order);
  const from = next.indexOf(id);
  if (from < 0 || !['earlier', 'later'].includes(direction)) return next;
  const to = direction === 'earlier' ? Math.max(0, from - 1) : Math.min(next.length - 1, from + 1);
  if (to === from) return next;
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}

export function bringNext(order, id) {
  const next = normaliseOrder(order);
  const from = next.indexOf(id);
  if (from <= 0) return next;
  next.splice(from, 1);
  next.unshift(id);
  return next;
}

export function advanceParade(state) {
  const order = normaliseOrder(state?.order);
  const index = (Math.trunc(finite(state?.index, 0)) + 1 + order.length) % order.length;
  return { ...state, order, index, elapsed: 0 };
}

export function createAnimationLoop({ requestFrame, cancelFrame, onFrame }) {
  let frameId = null;

  function start() {
    if (frameId !== null) return false;
    frameId = requestFrame((time) => {
      frameId = null;
      onFrame(time);
      start();
    });
    return true;
  }

  function stop() {
    if (frameId === null) return false;
    cancelFrame(frameId);
    frameId = null;
    return true;
  }

  return Object.freeze({ start, stop, isRunning: () => frameId !== null });
}

export function focusTargetBeforeAdvance(focusedPerformerId, exitingPerformerId) {
  return focusedPerformerId === exitingPerformerId ? 'hold' : 'preserve';
}

export function focusTargetForMotionMode(focusedControl, reduced) {
  if (reduced && focusedControl === 'hold') return 'still';
  if (!reduced && focusedControl === 'still') return 'hold';
  return 'preserve';
}

export function frameFor(state) {
  const order = normaliseOrder(state?.order);
  const index = Math.trunc(clamp(state?.index, 0, order.length - 1, 0));
  const duration = durationForPace(state?.pace);
  const progress = clamp(finite(state?.elapsed, 0) / duration, 0, 1, 0);
  const gesture = Math.max(0, Math.sin(progress * Math.PI));
  return { id: order[index], progress, gesture, duration };
}

export function nextStillPose(state) {
  const order = normaliseOrder(state?.order);
  let index = Math.trunc(clamp(state?.index, 0, order.length - 1, 0));
  let stillPose = (Math.trunc(finite(state?.stillPose, 1)) + 1) % STILL_PROGRESS.length;
  if (stillPose === 0) index = (index + 1) % order.length;
  const elapsed = STILL_PROGRESS[stillPose] * durationForPace(state?.pace);
  return { ...state, order, index, stillPose, elapsed, held: true };
}

