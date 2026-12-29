export const hinge = { x: 320, y: 272 };
export const armLength = 240;
export const marksPerArm = 12;
export const initialOpening = 72;
export const fixedTip = { x: hinge.x - armLength, y: hinge.y };

export function measureOpening(opening) {
  const rotation = opening - 180;
  const radians = rotation * Math.PI / 180;
  const movingTip = opening === 0 ? fixedTip : opening === 180
    ? { x: hinge.x + armLength, y: hinge.y }
    : { x: hinge.x + armLength * Math.cos(radians), y: hinge.y + armLength * Math.sin(radians) };
  const tipDistance = Math.hypot(movingTip.x - fixedTip.x, movingTip.y - fixedTip.y);
  const between = Number((tipDistance * marksPerArm / armLength).toFixed(1));
  return { rotation, movingTip, between };
}
