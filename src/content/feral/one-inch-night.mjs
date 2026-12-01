export const STAGE = Object.freeze({ width: 1000, height: 620, margin: 58 });

export const START_LAMP = Object.freeze({ x: 510, y: 104, height: 72 });

export const OBJECTS = Object.freeze([
  Object.freeze({ id: 'comb', label: 'Comb', x: 255, y: 250, rotation: -12 }),
  Object.freeze({ id: 'key', label: 'Key', x: 426, y: 218, rotation: 18 }),
  Object.freeze({ id: 'leaf', label: 'Leaf', x: 612, y: 242, rotation: -26 }),
  Object.freeze({ id: 'cup', label: 'Cup handle', x: 747, y: 315, rotation: 22 }),
  Object.freeze({ id: 'circle', label: 'Torn circle', x: 350, y: 407, rotation: -8 }),
  Object.freeze({ id: 'ladder', label: 'Short ladder', x: 616, y: 430, rotation: 9 }),
]);

export function clamp(value, low, high) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(high, Math.max(low, number)) : low;
}

export function initialState() {
  return {
    lamp: { ...START_LAMP },
    objects: OBJECTS.map((object) => ({ ...object })),
  };
}

export function moveEntity(entity, dx, dy, stage = STAGE) {
  const moveX = Number.isFinite(Number(dx)) ? Number(dx) : 0;
  const moveY = Number.isFinite(Number(dy)) ? Number(dy) : 0;
  return {
    ...entity,
    x: clamp(entity.x + moveX, stage.margin, stage.width - stage.margin),
    y: clamp(entity.y + moveY, stage.margin, stage.height - stage.margin),
  };
}

export function rotateObject(object, degrees) {
  const next = Number(object.rotation) + Number(degrees || 0);
  const rotation = Number.isFinite(next) ? ((next % 360) + 360) % 360 : 0;
  return { ...object, rotation };
}

// This deliberately theatrical projection is stable and bounded. It is not optics.
export function shadowProjection(object, lamp) {
  const height = clamp(lamp.height, 20, 100);
  const dx = object.x - clamp(lamp.x, STAGE.margin, STAGE.width - STAGE.margin);
  const dy = object.y - clamp(lamp.y, STAGE.margin, STAGE.height - STAGE.margin);
  const reach = 0.24 + ((100 - height) / 100) * 0.9;
  const distance = Math.min(1, Math.hypot(dx, dy) / 620);
  return {
    x: clamp(object.x + dx * reach, -140, STAGE.width + 140),
    y: clamp(object.y + dy * reach * 0.58 + 46, -100, STAGE.height + 150),
    rotation: object.rotation + dx * 0.035,
    scaleX: 1 + distance * 1.45 + (100 - height) / 135,
    scaleY: clamp(0.62 + distance * 0.36 + (100 - height) / 360, 0.55, 1.25),
    opacity: clamp(0.52 + height / 290, 0.55, 0.88),
    blur: clamp(3.4 - height / 42 + distance * 1.1, 1.1, 4.4),
  };
}

export function objectById(state, id) {
  return state.objects.find((object) => object.id === id) ?? null;
}

export function pointerCanStart(activePointerId, pointerId, isPrimary, button) {
  return activePointerId == null && Number.isInteger(pointerId) && isPrimary === true && button === 0;
}

export function pointerMatches(activePointerId, pointerId) {
  return activePointerId != null && activePointerId === pointerId;
}

export function shortcutIntent(key, options = {}) {
  const { inside = false, ctrlKey = false, metaKey = false, altKey = false, shiftKey = false, input = false } = options;
  if (!inside || ctrlKey || metaKey || altKey || input) return null;
  const step = shiftKey ? 16 : 4;
  const moves = {
    ArrowLeft: { kind: 'move', dx: -step, dy: 0 },
    ArrowRight: { kind: 'move', dx: step, dy: 0 },
    ArrowUp: { kind: 'move', dx: 0, dy: -step },
    ArrowDown: { kind: 'move', dx: 0, dy: step },
  };
  if (moves[key]) return moves[key];
  if (String(key).toLowerCase() === 'q') return { kind: 'turn', degrees: -5 };
  if (String(key).toLowerCase() === 'e') return { kind: 'turn', degrees: 5 };
  return null;
}
