export const LIGHT_MODES = Object.freeze(['bright', 'low', 'covered']);

export const MOTHS = Object.freeze([
  { id: 'm01', mark: 'slash',  behaviour: 'circle',   phase: 0.10, speed: 0.031, radius: 0.105, size: 0.84, tone: 0 },
  { id: 'm02', mark: 'dot',    behaviour: 'approach', phase: 0.72, speed: 0.024, radius: 0.142, size: 1.06, tone: 1 },
  { id: 'm03', mark: 'cross',  behaviour: 'abandon',  phase: 1.18, speed: 0.019, radius: 0.187, size: 0.96, tone: 2 },
  { id: 'm04', mark: 'bar',    behaviour: 'overshoot',phase: 1.81, speed: 0.035, radius: 0.126, size: 1.18, tone: 3 },
  { id: 'm05', mark: 'ring',   behaviour: 'circle',   phase: 2.44, speed: 0.022, radius: 0.164, size: 0.73, tone: 4 },
  { id: 'm06', mark: 'vee',    behaviour: 'approach', phase: 2.93, speed: 0.029, radius: 0.091, size: 1.02, tone: 5 },
  { id: 'm07', mark: 'split',  behaviour: 'abandon',  phase: 3.47, speed: 0.026, radius: 0.151, size: 0.91, tone: 0 },
  { id: 'm08', mark: 'dash',   behaviour: 'overshoot',phase: 4.08, speed: 0.021, radius: 0.198, size: 1.12, tone: 1 },
  { id: 'm09', mark: 'eye',    behaviour: 'circle',   phase: 4.66, speed: 0.033, radius: 0.119, size: 0.79, tone: 2 },
  { id: 'm10', mark: 'slash',  behaviour: 'approach', phase: 5.22, speed: 0.017, radius: 0.175, size: 1.22, tone: 3 },
  { id: 'm11', mark: 'dot',    behaviour: 'abandon',  phase: 5.79, speed: 0.030, radius: 0.134, size: 0.88, tone: 4 },
  { id: 'm12', mark: 'cross',  behaviour: 'overshoot',phase: 0.39, speed: 0.025, radius: 0.213, size: 1.08, tone: 5 },
  { id: 'm13', mark: 'bar',    behaviour: 'circle',   phase: 1.03, speed: 0.020, radius: 0.148, size: 0.77, tone: 0 },
  { id: 'm14', mark: 'ring',   behaviour: 'approach', phase: 1.61, speed: 0.034, radius: 0.112, size: 1.15, tone: 1 },
  { id: 'm15', mark: 'vee',    behaviour: 'abandon',  phase: 2.17, speed: 0.023, radius: 0.183, size: 0.93, tone: 2 },
  { id: 'm16', mark: 'split',  behaviour: 'overshoot',phase: 2.76, speed: 0.028, radius: 0.101, size: 1.00, tone: 3 },
  { id: 'm17', mark: 'dash',   behaviour: 'circle',   phase: 3.33, speed: 0.018, radius: 0.204, size: 0.82, tone: 4 },
  { id: 'm18', mark: 'eye',    behaviour: 'approach', phase: 3.94, speed: 0.032, radius: 0.157, size: 1.10, tone: 5 },
]);

const clamp = (value, low, high) => Math.min(high, Math.max(low, Number.isFinite(value) ? value : low));
const hasMoth = (id) => MOTHS.some((moth) => moth.id === id);

export function initialNight() {
  return {
    step: 0,
    lamp: { x: 0.5, y: 0.46 },
    rememberedLamp: { x: 0.5, y: 0.46 },
    light: 'bright',
    coveredAt: null,
    held: false,
    resting: [],
  };
}

export function moveLamp(state, x, y) {
  const lamp = { x: clamp(Number(x), 0.06, 0.94), y: clamp(Number(y), 0.08, 0.90) };
  return {
    ...state,
    lamp,
    rememberedLamp: state.light === 'covered' ? state.rememberedLamp : lamp,
  };
}

export function nudgeLamp(state, direction, amount = 0.035) {
  const distance = clamp(Number(amount), 0.005, 0.15);
  const vectors = { left: [-distance, 0], right: [distance, 0], up: [0, -distance], down: [0, distance] };
  const vector = vectors[direction];
  if (!vector) return state;
  return moveLamp(state, state.lamp.x + vector[0], state.lamp.y + vector[1]);
}

export function setLight(state, mode) {
  if (!LIGHT_MODES.includes(mode)) return state;
  if (mode === state.light) return state;
  if (mode === 'covered') {
    return { ...state, light: mode, rememberedLamp: { ...state.lamp }, coveredAt: state.step };
  }
  return { ...state, light: mode, rememberedLamp: { ...state.lamp }, coveredAt: null };
}

export function setHeld(state, held) {
  return { ...state, held: Boolean(held) };
}

export function toggleMoth(state, id) {
  if (!hasMoth(id)) return state;
  const resting = state.resting.includes(id)
    ? state.resting.filter((entry) => entry !== id)
    : [...state.resting, id];
  return { ...state, resting };
}

export function releaseAll(state) {
  return state.resting.length ? { ...state, resting: [] } : state;
}

export function advanceNight(state, amount = 1) {
  const steps = Math.floor(clamp(Number(amount), 1, 24));
  return { ...state, step: state.step + steps };
}

export function wingbeatAnnouncement(origin, step) {
  return origin === 'deliberate' && Number.isInteger(step) && step >= 0
    ? `One deliberate wingbeat. No pattern was read.`
    : '';
}

export function pointerOwnerAfter(owner, event, pointerId = null) {
  if (event === 'pagehide' || event === 'lostpointercapture') return null;
  if (event === 'pointerdown') return owner === null && Number.isInteger(pointerId) ? pointerId : owner;
  if ((event === 'pointerup' || event === 'pointercancel') && owner === pointerId) return null;
  return owner;
}

export function pointFromScreen(clientX, clientY, rect) {
  const left = Number(rect?.left);
  const top = Number(rect?.top);
  const width = Number(rect?.width);
  const height = Number(rect?.height);
  if (![clientX, clientY, left, top, width, height].every(Number.isFinite) || width <= 0 || height <= 0) {
    return null;
  }
  return {
    x: clamp((clientX - left) / width, 0.06, 0.94),
    y: clamp((clientY - top) / height, 0.08, 0.90),
  };
}

function darkDestination(index, step, phase) {
  const column = index % 6;
  const row = Math.floor(index / 6);
  return {
    x: 0.10 + column * 0.16 + Math.sin(step * 0.013 + phase) * 0.035,
    y: 0.18 + row * 0.29 + Math.cos(step * 0.011 + phase * 1.7) * 0.055,
  };
}

export function mothPose(state, id) {
  const index = MOTHS.findIndex((moth) => moth.id === id);
  if (index < 0) return null;
  const moth = MOTHS[index];

  if (state.resting.includes(id)) {
    const side = index % 2 === 0 ? 0.025 : 0.975;
    return { x: side, y: 0.10 + (index % 9) * 0.098, angle: side < 0.5 ? 90 : -90, resting: true };
  }

  const coveredAge = state.light === 'covered' && Number.isInteger(state.coveredAt)
    ? Math.max(0, state.step - state.coveredAt)
    : 0;
  const memory = Math.max(0, 1 - coveredAge / 9);
  const dark = darkDestination(index, state.step, moth.phase);
  const centre = state.light === 'covered'
    ? {
        x: state.rememberedLamp.x * memory + dark.x * (1 - memory),
        y: state.rememberedLamp.y * memory + dark.y * (1 - memory),
      }
    : state.lamp;

  const t = state.step * moth.speed + moth.phase;
  let radius = moth.radius;
  let xOffset = Math.cos(t) * radius;
  let yOffset = Math.sin(t * 1.13) * radius * 0.72;
  if (moth.behaviour === 'approach') {
    const pulse = 0.42 + (Math.sin(t * 0.71) + 1) * 0.29;
    xOffset *= pulse;
    yOffset *= pulse;
  } else if (moth.behaviour === 'overshoot') {
    xOffset += Math.sin(t * 0.43) * radius * 0.58;
    yOffset -= Math.cos(t * 0.61) * radius * 0.37;
  } else if (moth.behaviour === 'abandon') {
    const away = Math.max(0, Math.sin(t * 0.37));
    xOffset += Math.cos(moth.phase * 2) * away * 0.19;
    yOffset += Math.sin(moth.phase * 2) * away * 0.14;
  }

  const x = clamp(centre.x + xOffset, 0.035, 0.965);
  const y = clamp(centre.y + yOffset, 0.055, 0.945);
  const angle = Math.atan2(yOffset, xOffset) * 180 / Math.PI + 90;
  return { x, y, angle, resting: false };
}

