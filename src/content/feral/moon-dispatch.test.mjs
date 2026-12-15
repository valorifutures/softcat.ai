import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADDRESSES, MAX_STAMPS, PHASES, addressById, dispatchMoon, initialStreet,
  nextAddress, stampPosition, withBrightness, withPhase,
} from './moon-dispatch.mjs';

test('the street opens with one moon and six invented claims', () => {
  const first = initialStreet();
  first.stamps.push({ address: 'tampered', departure: 1 });
  assert.equal(ADDRESSES.length, 6);
  assert.equal(new Set(ADDRESSES.map(({ id }) => id)).size, 6);
  assert.equal(ADDRESSES.every(({ name, event }) => name && event), true);
  assert.equal(initialStreet().active, ADDRESSES[0].id);
  assert.deepEqual(initialStreet().stamps, []);
});

test('dispatch leaves one bounded stamp at the address the moon departed', () => {
  const first = initialStreet();
  const second = dispatchMoon(first, ADDRESSES[2].id);
  assert.equal(first.stamps.length, 0);
  assert.equal(second.active, ADDRESSES[2].id);
  assert.deepEqual(second.stamps, [{ address: ADDRESSES[0].id, departure: 1 }]);
  const same = dispatchMoon(second, ADDRESSES[2].id);
  assert.equal(same.departures, 1);
  assert.equal(same.stamps.length, 1);
});

test('unknown destinations cannot move the moon', () => {
  const first = initialStreet();
  assert.equal(dispatchMoon(first, 'real-place').active, first.active);
  assert.equal(dispatchMoon(first, 'real-place').stamps.length, 0);
  assert.equal(addressById('unknown').id, ADDRESSES[0].id);
});

test('next dispatch wraps through the fixed street order', () => {
  let street = initialStreet();
  for (let index = 0; index < ADDRESSES.length; index += 1) street = nextAddress(street);
  assert.equal(street.active, ADDRESSES[0].id);
  assert.equal(street.departures, ADDRESSES.length);
});

test('the afterimage record never exceeds its visible bound', () => {
  let street = initialStreet();
  for (let index = 0; index < MAX_STAMPS + 9; index += 1) street = nextAddress(street);
  assert.equal(street.stamps.length, MAX_STAMPS);
  assert.equal(street.stamps.at(-1).departure, MAX_STAMPS + 9);
  assert.equal(street.stamps[0].departure, 10);
});

test('phase and brightness controls accept only their authored bounds', () => {
  const first = initialStreet();
  assert.deepEqual(PHASES, ['crescent', 'half', 'full']);
  assert.equal(withPhase(first, 'crescent').phase, 'crescent');
  assert.equal(withPhase(first, 'invented').phase, 'full');
  assert.equal(withBrightness(first, 4).brightness, 1);
  assert.equal(withBrightness(first, -2).brightness, 0.35);
  assert.equal(withBrightness(first, 'unlit').brightness, 0.72);
  assert.equal(first.brightness, 0.72);
});

test('stamp positions stay inside the six-address rail and three pale layers', () => {
  ADDRESSES.forEach((address, index) => {
    const position = stampPosition({ address: address.id, departure: index + 1 });
    assert.ok(position.left > 0 && position.left < 100);
    assert.ok(position.layer >= 0 && position.layer <= 2);
  });
  const fallback = stampPosition({ address: 'unknown', departure: -99 });
  assert.ok(Math.abs(fallback.left - (100 / 12)) < Number.EPSILON * 10);
  assert.equal(fallback.layer, 0);
});
