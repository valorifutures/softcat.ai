import { decodeHTMLStrict } from 'entities';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { parseFragment } from 'parse5';

const BANNED_PHRASES = [
  'leveraging',
  'utilising',
  'comprehensive',
  'robust',
  'seamless',
  'in order to',
  "it's worth noting that",
  'delve',
  'tapestry',
  'landscape',
];

const PROSE_FIELDS = ['title', 'description', 'summary'];
const CODE_ELEMENTS = new Set(['code', 'pre', 'script', 'style']);

function htmlProseSegments(html, firstLine) {
  const fragment = parseFragment(html, { sourceCodeLocationInfo: true });
  const segments = [];
  const blockElements = new Set([
    'address', 'article', 'aside', 'blockquote', 'div', 'dl', 'fieldset', 'figcaption',
    'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header',
    'hr', 'li', 'main', 'nav', 'ol', 'p', 'section', 'table', 'td', 'th', 'tr', 'ul',
  ]);

  function append(node, segment, inCode = false) {
    const excluded = inCode || CODE_ELEMENTS.has(node.tagName?.toLowerCase());
    if (node.nodeName === '#text' && !excluded && node.value) {
      let line = firstLine + (node.sourceCodeLocation?.startLine ?? 1) - 1;
      for (const character of node.value) {
        segment.characters.push(character);
        segment.lines.push(line);
        if (character === '\n') line++;
      }
    }
    for (const child of node.childNodes ?? []) {
      if (blockElements.has(child.tagName?.toLowerCase())) continue;
      append(child, segment, excluded);
    }
  }

  function visitBlocks(node) {
    const isRoot = node.nodeName === '#document-fragment';
    const isBlock = blockElements.has(node.tagName?.toLowerCase());
    if (isRoot || isBlock) {
      const segment = { characters: [], lines: [] };
      append(node, segment);
      if (segment.characters.length) {
        segments.push({ text: segment.characters.join(''), lines: segment.lines });
      }
    }
    for (const child of node.childNodes ?? []) {
      visitBlocks(child);
    }
  }

  visitBlocks(fragment);
  return segments;
}

function markdownProseSegments(markdown) {
  const source = markdown.replace(/\r\n?/g, '\n');
  const tree = fromMarkdown(source);
  const segments = [];
  const blockTypes = new Set(['paragraph', 'heading', 'tableCell']);

  function inlineHtmlCodeChange(html) {
    if (/^\s*<\/\s*(?:code|pre|script|style)\s*>\s*$/i.test(html)) return -1;
    const fragment = parseFragment(html);
    return (fragment.childNodes ?? []).some(node => CODE_ELEMENTS.has(node.tagName?.toLowerCase()))
      ? 1
      : 0;
  }

  function collectInline(node, segment, state) {
    if (node.type === 'text') {
      if (state.htmlCodeDepth > 0) return;
      let line = node.position?.start.line ?? 1;
      for (const character of node.value) {
        segment.characters.push(character);
        segment.lines.push(line);
        if (character === '\n') line++;
      }
      return;
    }
    if (node.type === 'break') {
      segment.characters.push('\n');
      segment.lines.push(node.position?.start.line ?? 1);
      return;
    }
    if (node.type === 'inlineCode') {
      segment.characters.push(' ');
      segment.lines.push(node.position?.start.line ?? 1);
      return;
    }
    if (node.type === 'html') {
      const change = inlineHtmlCodeChange(node.value);
      if (change < 0) {
        state.htmlCodeDepth = Math.max(0, state.htmlCodeDepth - 1);
      } else if (change > 0) {
        state.htmlCodeDepth++;
        segment.characters.push(' ');
        segment.lines.push(node.position?.start.line ?? 1);
      }
      return;
    }
    if (node.type === 'link') {
      const start = node.position?.start.offset;
      const end = node.position?.end.offset;
      const original = Number.isInteger(start) && Number.isInteger(end) ? source.slice(start, end) : '';
      const autolink = original.startsWith('<') && original.endsWith('>')
        && node.children?.length === 1 && node.children[0].type === 'text'
        && node.children[0].value === node.url;
      if (autolink) return;
    }
    if (node.type === 'image') return;
    for (const child of node.children ?? []) collectInline(child, segment, state);
  }

  function visit(node) {
    if (blockTypes.has(node.type)) {
      const segment = { characters: [], lines: [] };
      collectInline(node, segment, { htmlCodeDepth: 0 });
      if (segment.characters.length) {
        segments.push({ text: segment.characters.join(''), lines: segment.lines });
      }
      return;
    }
    if (node.type === 'definition') {
      if (typeof node.title === 'string' && node.title) {
        let line = node.position?.start.line ?? 1;
        const lines = [];
        for (const character of node.title) {
          lines.push(line);
          if (character === '\n') line++;
        }
        segments.push({ text: node.title, lines });
      }
      return;
    }
    if (node.type === 'html') {
      segments.push(...htmlProseSegments(node.value, node.position?.start.line ?? 1));
      return;
    }
    if (node.type === 'code') return;
    for (const child of node.children ?? []) visit(child);
  }

  visit(tree);
  return segments;
}

function literalProseSegment(text) {
  const value = decodeHTMLStrict(text.replace(/\r\n?/g, '\n'));
  const lines = [];
  let line = 1;
  for (const character of value) {
    lines.push(line);
    if (character === '\n') line++;
  }
  return { text: value, lines };
}

function matchesForSegments(segments, source) {
  const errors = [];
  const addMatches = (expression, message) => {
    for (const segment of segments) {
      for (const match of segment.text.matchAll(expression)) {
        const line = segment.lines[match.index] ?? 1;
        errors.push(`${source}, line ${line}: ${message}`);
      }
    }
  };

  addMatches(/—/g, 'em dash is not allowed');
  addMatches(/;/g, 'prose semicolon is not allowed');
  for (const phrase of BANNED_PHRASES) {
    const pattern = phrase
      .split(/\s+/)
      .map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('\\s+');
    addMatches(new RegExp(`\\b${pattern}\\b`, 'gi'), `avoid “${phrase}”`);
  }
  return errors;
}

export function contentStyleErrors(frontmatter, body) {
  const errors = matchesForSegments(markdownProseSegments(body), 'body');
  for (const field of PROSE_FIELDS) {
    if (typeof frontmatter[field] !== 'string') continue;
    errors.push(...matchesForSegments([literalProseSegment(frontmatter[field])], `frontmatter.${field}`));
  }
  for (const field of ['correction', 'review']) {
    const record = frontmatter[field];
    if (record && typeof record === 'object' && !Array.isArray(record) && typeof record.summary === 'string') {
      errors.push(...matchesForSegments([literalProseSegment(record.summary)], `frontmatter.${field}.summary`));
    }
  }
  if (typeof frontmatter.prompt === 'string') {
    errors.push(...matchesForSegments(markdownProseSegments(frontmatter.prompt), 'frontmatter.prompt'));
  }
  const recipe = frontmatter.recipe;
  if (!recipe || typeof recipe !== 'object' || Array.isArray(recipe)) return errors;
  if (typeof recipe.when === 'string') {
    errors.push(...matchesForSegments([literalProseSegment(recipe.when)], 'frontmatter.recipe.when'));
  }
  if (recipe.inputs && typeof recipe.inputs === 'object' && !Array.isArray(recipe.inputs)) {
    for (const [name, value] of Object.entries(recipe.inputs)) {
      if (typeof value === 'string') {
        errors.push(...matchesForSegments([literalProseSegment(value)], `frontmatter.recipe.inputs.${name}`));
      }
    }
  }
  if (Array.isArray(recipe.checks)) {
    recipe.checks.forEach((value, index) => {
      if (typeof value === 'string') {
        errors.push(...matchesForSegments([literalProseSegment(value)], `frontmatter.recipe.checks[${index}]`));
      }
    });
  }
  if (typeof recipe.limits === 'string') {
    errors.push(...matchesForSegments([literalProseSegment(recipe.limits)], 'frontmatter.recipe.limits'));
  }
  return errors;
}
