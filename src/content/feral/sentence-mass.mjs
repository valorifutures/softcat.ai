export const AUTHORED_LINE = 'THE DARK IS NOT EMPTY';
export const ZONES = Object.freeze(['left', 'tray', 'right']);
export const MAX_CHARACTERS = 80;
export const MAX_PIECES = 80;

function clamp(value, low, high) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(high, Math.max(low, number)) : low;
}

export function pieceWeight(raw, index = 0) {
  const codes = Array.from(raw, (character) => character.codePointAt(0) ?? 0);
  const grain = codes.reduce((sum, code) => sum + (code % 11) + 1, 0);
  return clamp(Math.round((grain + (Number(index) || 0) % 5) / Math.max(1, Math.sqrt(codes.length))), 1, 48);
}

export function tokeniseLine(value) {
  const source = Array.from(String(value ?? '')).slice(0, MAX_CHARACTERS).join('');
  const raws = source.match(/\s+|[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) ?? [];
  return raws.slice(0, MAX_PIECES).map((raw, index) => ({
    id: `sort-${index}`,
    raw,
    label: /^\s+$/u.test(raw) ? `${raw.length} space${raw.length === 1 ? '' : 's'}` : raw,
    kind: /^\s+$/u.test(raw) ? 'space' : /^[\p{L}\p{N}]+$/u.test(raw) ? 'word' : 'mark',
    weight: pieceWeight(raw, index),
    zone: 'tray',
    order: index,
  }));
}

export function initialState(line = AUTHORED_LINE) {
  const boundedLine = Array.from(String(line)).slice(0, MAX_CHARACTERS).join('');
  return { line: boundedLine, pieces: tokeniseLine(boundedLine), selectedId: 'sort-0' };
}

export function movePiece(state, id, zone) {
  if (!ZONES.includes(zone) || !state.pieces.some((piece) => piece.id === id)) return state;
  return {
    ...state,
    selectedId: id,
    pieces: state.pieces.map((piece) => piece.id === id ? { ...piece, zone } : piece),
  };
}

export function reconstructedLine(state) {
  return [...state.pieces].sort((a, b) => a.order - b.order).map((piece) => piece.raw).join('');
}

export function zoneMass(state, zone) {
  return state.pieces.filter((piece) => piece.zone === zone).reduce((sum, piece) => sum + piece.weight, 0);
}

// An invented stage response, not a physics calculation.
export function balanceReading(state) {
  const left = zoneMass(state, 'left');
  const right = zoneMass(state, 'right');
  const difference = right - left;
  return {
    left,
    right,
    difference,
    degrees: clamp(difference * 0.16, -9, 9),
  };
}

export function adjacentZone(zone, direction) {
  const index = ZONES.indexOf(zone);
  if (index < 0 || !Number.isFinite(Number(direction))) return zone;
  return ZONES[clamp(index + Math.sign(Number(direction)), 0, ZONES.length - 1)];
}

export function pointerMayStart(activePointerId, pointerId, isPrimary, button) {
  return activePointerId == null && Number.isInteger(pointerId) && isPrimary === true && button === 0;
}

export function pointerOwns(activePointerId, pointerId) {
  return activePointerId != null && activePointerId === pointerId;
}
