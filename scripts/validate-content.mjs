#!/usr/bin/env node
// Use the same locked YAML parser as Astro. No additional dependency required.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateEditorialRetirements } from '../src/lib/editorial-retirements.mjs';
import { contentStyleErrors } from '../src/lib/content-style.mjs';
import { recipeErrors, promptRetirementErrors } from '../src/lib/prompt-recipes.mjs';
import { toolReviewErrors, toolRetirementErrors } from '../src/lib/tool-editorial.mjs';

const require = createRequire(import.meta.resolve('astro/package.json'));
const yaml = require('js-yaml');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = join(root, 'src/content');
const errors = [];
let count = 0;

function visit(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) { visit(path); continue; }
    if (!item.name.endsWith('.md')) continue;
    count++;
    const label = relative(root, path);
    const text = readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
    const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
    if (!match) { errors.push(`${label}: missing or unclosed frontmatter`); continue; }
    try {
      const data = yaml.load(match[1]);
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('frontmatter must be a mapping');
      if (typeof data.title !== 'string' || !data.title.trim()) throw new Error('title is required');
      // Retired news is historical evidence. Preserve it verbatim while enforcing
      // current house style across every active editorial collection.
      if (!label.includes('content/news-and-updates/')) {
        const body = text.slice(match[0].length);
        for (const error of contentStyleErrors(data, body)) errors.push(`${label}: ${error}`);
      }
      if (label.includes('content/tools/')) for (const error of toolReviewErrors(data)) errors.push(`${label}: ${error}`);
      if (label.includes('content/prompts/')) {
        for (const key of ['description', 'category', 'prompt']) {
          if (typeof data[key] !== 'string' || !data[key].trim()) throw new Error(`${key} is required`);
        }
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.category)) throw new Error('category must be lowercase and hyphenated');
        for (const error of recipeErrors(data)) errors.push(`${label}: ${error}`);
      }
      if (data.tags !== undefined && (!Array.isArray(data.tags) || data.tags.some(t => typeof t !== 'string'))) throw new Error('tags must be an array of strings');
      if (data.draft !== undefined && typeof data.draft !== 'boolean') throw new Error('draft must be a boolean');
    } catch (error) {
      errors.push(`${label}: ${error.reason ?? error.message}`);
    }
  }
}
visit(base);
const editorialReview = JSON.parse(readFileSync(join(root, 'src/data/editorial-retirements.json'), 'utf8'));
const thoughtIds = new Set(readdirSync(join(base, 'thoughts')).filter(name => name.endsWith('.md')).map(name => name.slice(0, -3)));
errors.push(...validateEditorialRetirements(editorialReview, thoughtIds));
const promptReview = JSON.parse(readFileSync(join(root, 'src/data/prompt-retirements.json'), 'utf8'));
const promptIds = new Set(readdirSync(join(base, 'prompts')).filter(name => name.endsWith('.md')).map(name => name.slice(0, -3)));
errors.push(...promptRetirementErrors(promptReview, promptIds));
const toolReview = JSON.parse(readFileSync(join(root, 'src/data/tool-retirements.json'), 'utf8'));
const toolIds = new Set(readdirSync(join(base, 'tools')).filter(name => name.endsWith('.md')).map(name => name.slice(0, -3)));
errors.push(...toolRetirementErrors(toolReview, toolIds));
for (const error of errors) console.error(`ERROR ${error}`);
console.log(`validate-content: ${count} Markdown files, ${errors.length} error(s)`);
process.exitCode = errors.length ? 1 : 0;
