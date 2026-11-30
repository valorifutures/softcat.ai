#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { priceEventHistoryErrors, validatePriceEvents } from '../src/lib/model-price-events.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const path = 'src/data/model-price-events.json';
const baseFlag = process.argv.indexOf('--base');
const baseRef = baseFlag >= 0 ? process.argv[baseFlag + 1] : null;

if (!baseRef || baseRef.startsWith('-')) {
  console.error('Usage: node scripts/validate-price-event-history.mjs --base <git-ref>');
  process.exit(2);
}

let baseEvents;
let candidateEvents;
try {
  baseEvents = JSON.parse(execFileSync('git', ['show', `${baseRef}:${path}`], {
    cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  }));
  candidateEvents = JSON.parse(readFileSync(resolve(root, path), 'utf8'));
} catch (error) {
  console.error(`Could not compare price-event history with ${baseRef}: ${error.message}`);
  process.exit(1);
}

const errors = [
  ...validatePriceEvents(baseEvents).map(error => `Base history: ${error}`),
  ...validatePriceEvents(candidateEvents).map(error => `Candidate history: ${error}`),
  ...priceEventHistoryErrors(baseEvents, candidateEvents),
];
if (errors.length) {
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Price-event history preserved ${baseEvents.length} recorded event(s); candidate contains ${candidateEvents.length}.`);
