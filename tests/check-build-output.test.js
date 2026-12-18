const assert = require('node:assert/strict');
const fs = require('node:fs');
const {randomBytes} = require('node:crypto');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const zlib = require('node:zlib');
const publishedContentBudget = require('../scripts/published-content-budget');

const checkerPath = path.resolve(__dirname, '../scripts/check-build-output.js');
const checkerSource = fs.readFileSync(checkerPath, 'utf8');
const buildDirectory = path.resolve(__dirname, '../build');
const MiB = 1024 * 1024;

function runChecker({
  extraFiles = {},
  emptyDirectories = [],
  removeFiles = [],
  markdown = 'Question',
  apiDocuments = [{subsubject_ids: ['Mathematics.Calculus']}],
} = {}) {
  const recovery = {path: '/assets/js/recovery.js', url: '/assets/js/recovery.js?v=fixture'};
  const mathStyles = {path: '/assets/css/math.css'};
  const html = '<!doctype html><html><head>'
    + `<script data-kai-chunk-recovery="v1" src="${recovery.url}"></script>`
    + `<link rel="stylesheet" href="${mathStyles.path}">`
    + '<script src="/assets/js/main.fixture.js"></script>'
    + '</head><body>Fixture</body></html>';
  const files = new Map(Object.entries({
    'index.html': html,
    'docs/tags/subsubject/mathematics/calculus.html': html,
    'assets/js/main.fixture.js': 'window.fixture = true;',
    'assets/js/recovery.js': '// fixture recovery',
    'assets/css/math.css': '.katex { display: inline; }',
    'sw.js': '// kai-retired-pwa-tombstone\nself.registration.unregister();',
    'api-content/v1/manifest.json': JSON.stringify({schemaVersion: 2, documentCount: 1}),
    'api-content/v1/documents/example.json': JSON.stringify({schemaVersion: 2, fullMarkdown: markdown, sectionRanges: {}}),
  }).map(([name, content]) => [path.join(buildDirectory, name), Buffer.from(content)]));
  for (const [name, content] of Object.entries(extraFiles)) {
    files.set(path.join(buildDirectory, name), typeof content === 'string' ? Buffer.from(content) : content);
  }
  for (const name of removeFiles) files.delete(path.join(buildDirectory, name));
  const directories = emptyDirectories.map((name) => path.join(buildDirectory, name));
  const readFile = (filePath) => {
    if (!files.has(filePath)) throw Object.assign(new Error(`Missing fixture: ${filePath}`), {code: 'ENOENT'});
    return files.get(filePath);
  };
  const filesystem = {
    readdirSync(directory) {
      const entries = new Map();
      for (const filePath of [...files.keys(), ...directories]) {
        const relative = path.relative(directory, filePath);
        if (!relative || relative.startsWith('..')) continue;
        const [name, ...children] = relative.split(path.sep);
        entries.set(name, {name, isDirectory: () => children.length > 0 || directories.includes(filePath)});
      }
      return [...entries.values()];
    },
    readFileSync(filePath, encoding) {
      const content = readFile(filePath);
      return encoding ? content.toString(encoding) : content;
    },
    statSync: (filePath) => ({size: readFile(filePath).length}),
    existsSync: (filePath) => files.has(filePath),
  };
  const dependencies = {
    fs: filesystem,
    path,
    zlib,
    './shared-browser-assets': {recoveryAsset: () => recovery, mathStyleAsset: () => mathStyles},
    './api-data': {
      PUBLISHED_CONTENT_SCHEMA_VERSION: 2,
      buildApiData: () => ({documents: apiDocuments}),
    },
    './published-content-budget': publishedContentBudget,
  };
  const output = [];
  vm.runInNewContext(checkerSource, {
    __dirname: path.dirname(checkerPath),
    require(name) {
      assert(Object.hasOwn(dependencies, name), `Unexpected checker dependency: ${name}`);
      return dependencies[name];
    },
    console: {log: (message) => output.push(message)},
  }, {filename: checkerPath});
  return output.join('\n');
}

test('the Pages build passes without an offline content export', () => {
  const output = runChecker();
  assert.match(output, /Build budgets passed:.*published content .* across 1 files .*tag routes 1 subsubjects/);
  assert.doesNotMatch(output, /Kai content export/);
});

test('the build rejects missing exam season labels in story lists', () => {
  for (const filename of ['blog.html', 'docs/category/ist.html']) {
    const html = '<h2 id="experience-results-heading">备考经验</h2><div>2026 undefined · 2027年度</div>';
    assert.throws(() => runChecker({extraFiles: {[filename]: html}}), /Missing localized exam season/);
  }
});

for (const filename of [
  'content-export/v1/kai-content-v1.json.gz',
  'content-export/v2/renamed-snapshot.zip',
  'content-export',
]) {
  test(`the Pages build rejects offline export residue at ${filename}`, () => {
    assert.throws(() => runChecker({extraFiles: {[filename]: 'not an export'}}), /Offline content exports.*remove build\/content-export\//);
  });
}

test('the Pages build rejects even an empty offline export directory', () => {
  assert.throws(() => runChecker({emptyDirectories: ['content-export']}), /Offline content exports.*remove build\/content-export\//);
});

for (const filename of ['downloads/kai-content-v1.json.gz', 'kai-content-v1.json.gz']) {
  test(`the Pages build rejects the private export filename outside its old directory: ${filename}`, () => {
    assert.throws(() => runChecker({extraFiles: {[filename]: 'private snapshot'}}), (error) => {
      assert.match(error.message, /Offline content exports must not be included in the Pages build/);
      assert(error.message.includes(filename));
      return true;
    });
  });
}

test('all hosted files still count toward the 900 MiB total build budget', () => {
  // Model a large ordinary asset without allocating its contents.
  assert.throws(() => runChecker({extraFiles: {'assets/large.bin': {length: 901 * MiB}}}), /Total build output .* exceeds 900\.00 MiB/);
  assert.match(runChecker({extraFiles: {'assets/large.bin': {length: 899 * MiB}}}), /Build budgets passed:/);
});

test('published document content still uses the per-document allowance', () => {
  assert.throws(() => runChecker({markdown: 'x'.repeat(7 * 1024)}), /Published document content .* exceeds .* for 1 documents/);
});

test('published document content remains required', () => {
  assert.throws(() => runChecker({removeFiles: ['api-content/v1/manifest.json']}), /Published document content manifest was not generated/);
  assert.throws(() => runChecker({removeFiles: ['api-content/v1/documents/example.json']}), /Published document manifest lists 1, found 0 files/);
});

test('published document schema and compact section ranges remain validated', () => {
  assert.throws(() => runChecker({extraFiles: {
    'api-content/v1/manifest.json': JSON.stringify({schemaVersion: 1, documentCount: 1}),
  }}), /Unexpected published document schema version/);
  assert.throws(() => runChecker({extraFiles: {
    'api-content/v1/documents/example.json': JSON.stringify({schemaVersion: 1, fullMarkdown: 'Question', sections: {}}),
  }}), /Published document is not using compact section ranges/);
});

test('published document files must still match both manifest and source catalog', () => {
  assert.throws(() => runChecker({extraFiles: {
    'api-content/v1/manifest.json': JSON.stringify({schemaVersion: 2, documentCount: 2}),
  }}), /Published document manifest lists 2, found 1 files/);
  assert.throws(() => runChecker({
    apiDocuments: [{subsubject_ids: ['Mathematics.Calculus']}, {subsubject_ids: ['Mathematics.Calculus']}],
  }), /Expected 2 published documents from the source catalog, found 1 files/);
});

test('main JavaScript still has its own gzip budget', () => {
  assert.throws(() => runChecker({extraFiles: {
    'assets/js/main.fixture.js': randomBytes(600 * 1024),
  }}), /Largest of 1 main bundles .* exceeds 0\.50 MiB/);
});
