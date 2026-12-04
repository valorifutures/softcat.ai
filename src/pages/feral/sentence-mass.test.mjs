import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTHORED_LINE, MAX_CHARACTERS, adjacentZone, balanceReading, initialState, movePiece,
  pieceWeight, pointerMayStart, pointerOwns, reconstructedLine, tokeniseLine, zoneMass,
} from '../../content/feral/sentence-mass.mjs';

test('the authored line becomes words and visible spaces without losing a character', () => {
  const state = initialState();
  assert.equal(reconstructedLine(state), AUTHORED_LINE);
  assert.deepEqual(state.pieces.map(({ kind }) => kind), ['word', 'space', 'word', 'space', 'word', 'space', 'word', 'space', 'word']);
  assert.equal(state.pieces.filter(({ kind }) => kind === 'space').length, 4);
});

test('punctuation, repeated whitespace and Unicode survive the composing case exactly', () => {
  const line = '  MÊME,\tMASS?  ';
  const state = initialState(line);
  assert.equal(reconstructedLine(state), line);
  assert.deepEqual(state.pieces.map(({ raw }) => raw), ['  ', 'MÊME', ',', '\t', 'MASS', '?', '  ']);
});

test('hostile long input is bounded and every piece has finite visible weight', () => {
  const state = initialState('a '.repeat(100));
  assert.equal(state.line.length, MAX_CHARACTERS);
  assert.ok(state.pieces.length <= 80);
  assert.equal(reconstructedLine(state), state.line);
  for (const piece of state.pieces) assert.ok(Number.isFinite(piece.weight) && piece.weight >= 1 && piece.weight <= 48);
  assert.equal(pieceWeight('', Number.NaN), 1);
});

test('movement changes one piece and refuses unknown pieces or zones', () => {
  const start = initialState();
  const moved = movePiece(start, 'sort-2', 'left');
  assert.equal(moved.pieces[2].zone, 'left');
  assert.equal(moved.pieces[0].zone, 'tray');
  assert.equal(movePiece(moved, 'missing', 'right'), moved);
  assert.equal(movePiece(moved, 'sort-2', 'ceiling'), moved);
});

test('the invented balance reports both pan masses and a bounded tilt', () => {
  let state = initialState();
  state = movePiece(state, 'sort-0', 'left');
  state = movePiece(state, 'sort-2', 'right');
  const reading = balanceReading(state);
  assert.equal(reading.left, zoneMass(state, 'left'));
  assert.equal(reading.right, zoneMass(state, 'right'));
  assert.equal(reading.difference, reading.right - reading.left);
  assert.ok(reading.degrees >= -9 && reading.degrees <= 9);
});

test('keyboard movement stays on the three authored surfaces', () => {
  assert.equal(adjacentZone('left', -1), 'left');
  assert.equal(adjacentZone('left', 1), 'tray');
  assert.equal(adjacentZone('tray', 1), 'right');
  assert.equal(adjacentZone('right', 1), 'right');
  assert.equal(adjacentZone('unknown', 1), 'unknown');
});

test('one primary pointer owns a direct move until matching release', () => {
  assert.equal(pointerMayStart(null, 4, true, 0), true);
  assert.equal(pointerMayStart(4, 5, true, 0), false);
  assert.equal(pointerMayStart(null, 5, false, 0), false);
  assert.equal(pointerMayStart(null, 5, true, 2), false);
  assert.equal(pointerOwns(4, 4), true);
  assert.equal(pointerOwns(4, 5), false);
});
