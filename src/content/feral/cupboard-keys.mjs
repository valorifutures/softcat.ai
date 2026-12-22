export const DRAWERS = Object.freeze([
  { id: 'top-left', label: 'Top left', colour: '#e7684f', base: 117, wave: 'sine', mark: 'sun' },
  { id: 'top-right', label: 'Top right', colour: '#2d8b87', base: 147, wave: 'triangle', mark: 'steps' },
  { id: 'middle-left', label: 'Middle left', colour: '#e0a52c', base: 175, wave: 'sawtooth', mark: 'arch' },
  { id: 'middle-right', label: 'Middle right', colour: '#596ab3', base: 220, wave: 'square', mark: 'tiles' },
  { id: 'bottom-left', label: 'Bottom left', colour: '#bf5f88', base: 262, wave: 'triangle', mark: 'pebbles' },
  { id: 'bottom-right', label: 'Bottom right', colour: '#5f8b43', base: 330, wave: 'sine', mark: 'window' },
]);

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, Number(value) || 0));

export function initialCupboard() {
  return {
    openings: Object.fromEntries(DRAWERS.map(({ id }) => [id, 0])),
  };
}

export function setDrawer(state, id, opening) {
  if (!DRAWERS.some((drawer) => drawer.id === id)) return state;
  return {
    ...state,
    openings: { ...state.openings, [id]: clamp(opening) },
  };
}

export function nudgeDrawer(state, id, delta) {
  return setDrawer(state, id, (state.openings[id] ?? 0) + Number(delta || 0));
}

export function shutEverything() {
  return initialCupboard();
}

export function voiceFor(drawer, opening) {
  const amount = clamp(opening);
  return {
    frequency: drawer.base * (0.82 + amount * 0.76),
    gain: amount < 0.015 ? 0 : 0.006 + amount * 0.026,
    filter: 260 + amount * 2450,
    pressure: amount ** 0.78,
  };
}

export function cupboardSummary(state) {
  const open = DRAWERS.filter(({ id }) => (state.openings[id] ?? 0) >= 0.015);
  if (!open.length) return 'The cupboard is quiet. All six drawers are shut.';
  if (open.length === 1) return `${open[0].label} drawer is humming.`;
  return `${open.length} drawers are humming together.`;
}

export function announcementForUpdate(origin, state) {
  return origin === 'deliberate' ? cupboardSummary(state) : '';
}

export function openingFromPointer(clientY, rect) {
  if (!rect || !Number.isFinite(rect.top) || !Number.isFinite(rect.height) || rect.height <= 0) return null;
  return clamp((Number(clientY) - rect.top) / Math.min(rect.height, 180));
}
