const assert = require('node:assert/strict');
const test = require('node:test');
const createSourceLoader = require('./helpers/load-source.cjs');
const { applyLineChanges } = require('../scripts/submission-utils');

const load = createSourceLoader();
const serverDiff = load('supabase/functions/content-submissions/diff.ts');
const clientDiff = load('src/services/correctionDiff.js');

test('server line changes reconstruct replacements, insertions, and deletions', () => {
  const cases = [
    ['one\nwrong\nthree\n', 'one\ncorrect\nthree\n'],
    ['one\nthree\n', 'zero\none\ntwo\nthree\nfour\n'],
    ['one\ntwo\nthree\n', 'one\nthree'],
    ['same line', 'same line\n'],
  ];

  for (const [original, proposed] of cases) {
    const {changes} = serverDiff.buildCorrectionDiff(original, proposed, 'docs/sample.md');
    assert.ok(changes.length > 0);
    assert.equal(applyLineChanges(original, changes), proposed);
  }
});

test('server unified diff and client preview report the same changed-line totals', () => {
  const original = 'alpha\nbeta\ngamma\n';
  const proposed = 'alpha\nBETA\ngamma\ndelta\n';
  const preview = clientDiff.buildDiffPreview(original, proposed);
  const {correctionDiff: unified} = serverDiff.buildCorrectionDiff(original, proposed, 'docs/sample.md');

  assert.equal(preview.additions, 2);
  assert.equal(preview.deletions, 1);
  assert.equal(preview.hunks.length, 1);
  const [hunk] = preview.hunks;
  assert.equal(hunk.header, '@@ -1,4 +1,5 @@');
  assert.equal(unified.split('\n')[2], hunk.header);
  assert.deepEqual(hunk.lines.map(({oldLine, newLine}) => [oldLine, newLine]), [
    [1, 1], [2, null], [null, 2], [3, 3], [null, 4], [4, 5],
  ]);
  assert.match(unified, /^--- a\/docs\/sample\.md/m);
  assert.match(unified, /^-beta$/m);
  assert.match(unified, /^\+BETA$/m);
  assert.match(unified, /^\+delta$/m);
});

test('no-op edits produce no patch or preview hunks', () => {
  const markdown = 'unchanged\n';
  assert.deepEqual(serverDiff.buildCorrectionDiff(markdown, markdown, 'docs/sample.md'), {changes: [], correctionDiff: ''});
  assert.deepEqual(clientDiff.buildDiffPreview(markdown, markdown), {
    additions: 0,
    deletions: 0,
    hunks: [],
  });
  assert.equal(clientDiff.markdownHasChanges('a\r\n', 'a\n'), false);
});
