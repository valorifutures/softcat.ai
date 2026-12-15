export const ADDRESSES = Object.freeze([
  Object.freeze({ id: 'one-lantern-row', name: '1 Lantern Row', event: 'Laundry lifts without wind.' }),
  Object.freeze({ id: 'two-quiet-steps', name: '2 Quiet Steps', event: 'The roof aerial bows.' }),
  Object.freeze({ id: 'three-glass-leaves', name: '3 Glass Leaves', event: 'A houseplant turns its leaves outward.' }),
  Object.freeze({ id: 'four-spare-chair', name: '4 Spare Chair', event: 'An empty chair casts a second chair.' }),
  Object.freeze({ id: 'five-square-smoke', name: '5 Square Smoke', event: 'The chimney releases one square cloud.' }),
  Object.freeze({ id: 'six-nobody-gate', name: '6 Nobody Gate', event: 'The garden gate opens just enough for nobody.' }),
]);

export const PHASES = Object.freeze(['crescent', 'half', 'full']);
export const MAX_STAMPS = 12;

const finite = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const clamp = (value, low, high, fallback) => Math.min(high, Math.max(low, finite(value, fallback)));

export function addressById(id) {
  return ADDRESSES.find((address) => address.id === id) ?? ADDRESSES[0];
}

export function initialStreet() {
  return {
    active: ADDRESSES[0].id,
    phase: 'full',
    brightness: 0.72,
    stamps: [],
    departures: 0,
  };
}

export function dispatchMoon(state, destination) {
  const active = addressById(state?.active).id;
  const knownDestination = ADDRESSES.some(({ id }) => id === destination);
  if (!knownDestination || destination === active) return { ...state, active };
  const departures = Math.max(0, Math.trunc(finite(state?.departures, 0))) + 1;
  const stamps = Array.isArray(state?.stamps) ? state.stamps.slice(-MAX_STAMPS + 1) : [];
  stamps.push(Object.freeze({ address: active, departure: departures }));
  return { ...state, active: destination, departures, stamps };
}

export function nextAddress(state) {
  const current = ADDRESSES.findIndex(({ id }) => id === addressById(state?.active).id);
  return dispatchMoon(state, ADDRESSES[(current + 1) % ADDRESSES.length].id);
}

export function withPhase(state, phase) {
  return { ...state, phase: PHASES.includes(phase) ? phase : 'full' };
}

export function withBrightness(state, brightness) {
  return { ...state, brightness: clamp(brightness, 0.35, 1, 0.72) };
}

export function stampPosition(stamp) {
  const index = ADDRESSES.findIndex(({ id }) => id === stamp?.address);
  const safeIndex = index < 0 ? 0 : index;
  const layer = Math.max(0, Math.trunc(finite(stamp?.departure, 1)) - 1) % 3;
  return Object.freeze({ left: (safeIndex + 0.5) / ADDRESSES.length * 100, layer });
}
