import test from 'node:test';
import assert from 'node:assert/strict';
import { contentStyleErrors } from '../../src/lib/content-style.mjs';

test('active editorial prose rejects house-style violations with their location', () => {
  const errors = contentStyleErrors(
    { title: 'A robust guide', description: 'Direct help', summary: 'A summary' },
    'Start here — then continue.\nThis is a comprehensive answer; trim it.',
  );

  assert.deepEqual(errors, [
    'body, line 1: em dash is not allowed',
    'body, line 2: prose semicolon is not allowed',
    'body, line 2: avoid “comprehensive”',
    'frontmatter.title, line 1: avoid “robust”',
  ]);
});

test('code and links are skipped without losing later prose line numbers', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide', description: 'Run the check' },
    [
      'Use [`const answer = true;`](https://example.com/a;b).',
      '',
      '```js',
      'const result = "landscape";',
      '```',
      '',
      'Cats &amp; agents.',
      'A plain line — with its original line number.',
    ].join('\n'),
  );

  assert.deepEqual(errors, ['body, line 8: em dash is not allowed']);
});

test('indented fences and four-space code blocks keep code punctuation exempt', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    [
      '  ```js',
      '  const answer = true;',
      '  ```',
      '',
      '    const other = "robust";',
      'Plain prose; still fails.',
    ].join('\n'),
  );

  assert.deepEqual(errors, ['body, line 6: prose semicolon is not allowed']);
});

test('prompt templates and recipe guidance are checked while examples remain exempt', () => {
  const errors = contentStyleErrors({
    title: 'A direct guide',
    prompt: 'Return a robust answer.',
    recipe: {
      when: 'Use this in order to compare answers.',
      inputs: { source: 'The evidence; supplied by the reader.' },
      exampleValues: { source: 'const answer = true;' },
      expected: 'const checked = true;',
      checks: ['The result is comprehensive.'],
      limits: 'Check the final answer — do not assume it is true.',
    },
  }, '');

  assert.deepEqual(errors, [
    'frontmatter.prompt, line 1: avoid “robust”',
    'frontmatter.recipe.when, line 1: avoid “in order to”',
    'frontmatter.recipe.inputs.source, line 1: prose semicolon is not allowed',
    'frontmatter.recipe.checks[0], line 1: avoid “comprehensive”',
    'frontmatter.recipe.limits, line 1: em dash is not allowed',
  ]);
});

test('inline code uses equal-length delimiters around embedded backticks', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use ``const label = `robust`;``. Plain prose is seamless.',
  );

  assert.deepEqual(errors, ['body, line 1: avoid “seamless”']);
});

test('four-space paragraph continuations remain prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Start this paragraph\n    with robust prose; not code.',
  );

  assert.deepEqual(errors, [
    'body, line 2: prose semicolon is not allowed',
    'body, line 2: avoid “robust”',
  ]);
});

test('reference destinations are exempt while their titles remain prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use [the reference][source].\n\n[source]: https://example.com/a;b "A robust source"',
  );

  assert.deepEqual(errors, ['body, line 3: avoid “robust”']);
});

test('HTML entities are decoded after code is exempted', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Answer &mdash; then check&#59; stop. Use `&mdash;&#59;` in code.',
  );

  assert.deepEqual(errors, [
    'body, line 1: em dash is not allowed',
    'body, line 1: prose semicolon is not allowed',
  ]);
});

test('visible correction and tool-review summaries are checked', () => {
  const errors = contentStyleErrors({
    title: 'A direct guide',
    correction: { summary: 'A robust correction — check; stop.' },
    review: { summary: 'A seamless review.' },
  }, '');

  assert.deepEqual(errors, [
    'frontmatter.correction.summary, line 1: em dash is not allowed',
    'frontmatter.correction.summary, line 1: prose semicolon is not allowed',
    'frontmatter.correction.summary, line 1: avoid “robust”',
    'frontmatter.review.summary, line 1: avoid “seamless”',
  ]);
});

test('fenced code inside a blockquote remains code', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '> ~~~js\n> const answer = "robust";\n> ~~~\nOutside prose; fails.',
  );

  assert.deepEqual(errors, ['body, line 4: prose semicolon is not allowed']);
});

test('multiword banned phrases are found across prose line breaks', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'We do this in order\nto check the result.',
  );

  assert.deepEqual(errors, ['body, line 1: avoid “in order to”']);
});

test('CRLF fences close before later prose is checked', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '```js\r\nconst answer = true;\r\n```\r\nA robust answer — check; stop.',
  );

  assert.deepEqual(errors, [
    'body, line 4: em dash is not allowed',
    'body, line 4: prose semicolon is not allowed',
    'body, line 4: avoid “robust”',
  ]);
});

test('a quoted fence stops masking when its blockquote ends', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '> ~~~js\n> const answer = true;\n\nA robust answer — check; stop.',
  );

  assert.deepEqual(errors, [
    'body, line 4: em dash is not allowed',
    'body, line 4: prose semicolon is not allowed',
    'body, line 4: avoid “robust”',
  ]);
});

test('escaped backticks remain prose instead of opening inline code', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use \\`robust prose;\\` today.',
  );

  assert.deepEqual(errors, [
    'body, line 1: prose semicolon is not allowed',
    'body, line 1: avoid “robust”',
  ]);
});

test('frontmatter rendered as plain text does not gain Markdown exemptions', () => {
  const errors = contentStyleErrors({
    title: 'A `robust` guide',
    description: 'Check &mdash; then stop.',
    recipe: {
      when: 'Use `seamless` prose.',
      checks: ['Inspect `comprehensive` output.'],
    },
  }, 'Body `robust` remains code.');

  assert.deepEqual(errors, [
    'frontmatter.title, line 1: avoid “robust”',
    'frontmatter.description, line 1: em dash is not allowed',
    'frontmatter.recipe.when, line 1: avoid “seamless”',
    'frontmatter.recipe.checks[0], line 1: avoid “comprehensive”',
  ]);
});

test('fenced code in a list is masked and later prose is checked', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '- ~~~js\n  const answer = "robust";\n  ~~~\n\nA seamless answer; fails.',
  );

  assert.deepEqual(errors, [
    'body, line 5: prose semicolon is not allowed',
    'body, line 5: avoid “seamless”',
  ]);
});

test('unmatched backticks do not mask prose across a paragraph break', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'A literal ` marker.\n\nA robust answer; stop.\n\nAnother literal ` marker.',
  );

  assert.deepEqual(errors, [
    'body, line 3: prose semicolon is not allowed',
    'body, line 3: avoid “robust”',
  ]);
});

test('inline code may still span a soft line break', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use `robust\ncode;` here. Plain prose is seamless.',
  );

  assert.deepEqual(errors, ['body, line 2: avoid “seamless”']);
});

test('a list fence stops masking when its list container ends', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '- ~~~js\n  const answer = true;\n\nA robust answer; stop.',
  );

  assert.deepEqual(errors, [
    'body, line 4: prose semicolon is not allowed',
    'body, line 4: avoid “robust”',
  ]);
});

test('an inline triple-backtick span is not treated as a block fence', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '```const answer = true;```\n\nA robust answer; stop.',
  );

  assert.deepEqual(errors, [
    'body, line 3: prose semicolon is not allowed',
    'body, line 3: avoid “robust”',
  ]);
});

test('HTML comment delimiters inside inline code cannot mask later prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use `<!--` to start comments.\n\nA robust answer; stop.\n\nUse `-->` to end comments.',
  );

  assert.deepEqual(errors, [
    'body, line 3: prose semicolon is not allowed',
    'body, line 3: avoid “robust”',
  ]);
});

test('an invalid multiline autolink cannot mask later prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '<https://example.com\n\nA robust answer; stop.\n\n>',
  );

  assert.deepEqual(errors, [
    'body, line 3: prose semicolon is not allowed',
    'body, line 3: avoid “robust”',
  ]);
});

test('a fence delimiter inside an HTML comment cannot mask later prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '<!--\n~~~\n-->\n\nA robust answer; stop.',
  );

  assert.deepEqual(errors, [
    'body, line 5: prose semicolon is not allowed',
    'body, line 5: avoid “robust”',
  ]);
});

test('an escaped HTML comment opener remains visible prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use \\<!-- as a literal opener.\n\nA robust answer; stop.\n\nUse --> as the closer.',
  );

  assert.deepEqual(errors, [
    'body, line 3: prose semicolon is not allowed',
    'body, line 3: avoid “robust”',
  ]);
});

test('malformed inline-link prose remains subject to the style gate', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use [the reference](https://example.com robust prose; stop.).',
  );

  assert.deepEqual(errors, [
    'body, line 1: prose semicolon is not allowed',
    'body, line 1: avoid “robust”',
  ]);
});

test('visible prose in raw HTML remains subject to the style gate', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '<p>A robust answer — check; stop.</p>',
  );

  assert.deepEqual(errors, [
    'body, line 1: em dash is not allowed',
    'body, line 1: prose semicolon is not allowed',
    'body, line 1: avoid “robust”',
  ]);
});

test('a valid autolink destination remains exempt', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use <https://example.com/a;b>. Plain prose is robust.',
  );

  assert.deepEqual(errors, ['body, line 1: avoid “robust”']);
});

test('raw HTML code remains exempt from prose checks', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '<pre><code>const answer = "robust";</code></pre>\n<p>Plain prose is seamless.</p>',
  );

  assert.deepEqual(errors, ['body, line 2: avoid “seamless”']);
});

test('quoted HTML attributes are not treated as visible prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '<p title="Check > the result; carefully">A direct guide.</p>',
  );

  assert.deepEqual(errors, []);
});

test('inline HTML formatting cannot split a banned phrase', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '<p>We do this in <em>order</em> to check.</p>',
  );

  assert.deepEqual(errors, ['body, line 1: avoid “in order to”']);
});

test('raw HTML table wrappers do not hide visible cell prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    '<table><tbody><tr><td>A robust answer; stop.</td></tr></tbody></table>',
  );

  assert.deepEqual(errors, [
    'body, line 1: prose semicolon is not allowed',
    'body, line 1: avoid “robust”',
  ]);
});

test('inline HTML code remains exempt inside Markdown prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use <code>const answer = "robust";</code> here. Plain prose is seamless.',
  );

  assert.deepEqual(errors, ['body, line 1: avoid “seamless”']);
});

test('commented code tags cannot hide later Markdown prose', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use <!-- <code> --> A robust answer; stop.',
  );

  assert.deepEqual(errors, [
    'body, line 1: prose semicolon is not allowed',
    'body, line 1: avoid “robust”',
  ]);
});

test('code-like attribute text cannot change Markdown code context', () => {
  const errors = contentStyleErrors(
    { title: 'A direct guide' },
    'Use <span title="<code>">this</span>. A robust answer; stop.',
  );

  assert.deepEqual(errors, [
    'body, line 1: prose semicolon is not allowed',
    'body, line 1: avoid “robust”',
  ]);
});
