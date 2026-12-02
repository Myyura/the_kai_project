const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const matter = require('gray-matter');

const {
  FORMAT,
  SCHEMA_VERSION,
  buildContentExport,
  getOutputPath,
  validateContentExport,
} = require('../scripts/generate-content-export');

const FIXED_OPTIONS = {
  generatedAt: '2026-07-22T00:00:00.000Z',
  downloadImage: async () => ({content: Buffer.from('fixture image bytes'), mimeType: 'image/png'}),
  source: {
    repository: 'https://github.com/Myyura/the_kai_project',
    commit: '0123456789abcdef',
    ref: 'main',
  },
};
let cachedExport;

function getExport() {
  if (!cachedExport) cachedExport = buildContentExport(FIXED_OPTIONS);
  return cachedExport;
}

test('manual export defaults to the local workspace and accepts a custom destination', () => {
  const repoRoot = path.resolve(__dirname, '..');
  assert.equal(getOutputPath([]), path.join(repoRoot, '.local-work/content-export/kai-content-v1.json.gz'));
  assert.equal(getOutputPath(['--out', 'custom.json.gz']), path.join(repoRoot, 'custom.json.gz'));
});

test('content export is a complete versioned snapshot', async () => {
  const value = await getExport();
  assert.equal(value.format, FORMAT);
  assert.equal(value.schemaVersion, SCHEMA_VERSION);
  assert.equal(value.generatedAt, FIXED_OPTIONS.generatedAt);
  assert.deepEqual(value.source, FIXED_OPTIONS.source);
  assert.equal(value.counts.directories, value.directories.length);
  assert.equal(value.counts.documents, value.documents.length);
  assert.equal(value.counts.assets, value.assets.length);
  assert.match(value.contentHash, /^[0-9a-f]{64}$/);
  assert.deepEqual(validateContentExport(value), []);
});

test('content export includes directory metadata and every Markdown source body', async () => {
  const value = await getExport();
  const intro = value.documents.find((document) => document.docId === 'intro');
  assert.ok(intro, 'docs/intro.mdx was not exported');
  assert.equal(intro.sourcePath, 'docs/intro.mdx');
  assert.equal(intro.directoryPath, null);
  assert.equal(typeof intro.markdown, 'string');
  assert.ok(intro.markdown.length > 0);

  const categorizedDirectory = value.directories.find((directory) => (
    directory.category && typeof directory.category.label === 'string'
  ));
  assert.ok(categorizedDirectory, 'No _category_.json metadata was exported');
  assert.equal(categorizedDirectory.label, categorizedDirectory.category.label.trim());
});

test('exported documents keep stable identity, parsed metadata, frontmatter, and Markdown', async () => {
  const document = (await getExport()).documents.find((item) => item.docId !== 'intro');
  assert.ok(document);
  assert.match(document.documentUuid, /^[0-9a-f-]{36}$/i);
  assert.match(document.contentHash, /^[0-9a-f]{64}$/i);
  assert.equal(typeof document.frontmatter, 'object');
  assert.equal(typeof document.metadata, 'object');
  assert.equal(typeof document.tags, 'object');
  assert.equal(typeof document.markdown, 'string');
  assert.equal(typeof document.sections, 'object');
  const parsed = matter(fs.readFileSync(path.resolve(__dirname, '..', document.sourcePath), 'utf8'));
  assert.deepEqual(document.frontmatter, JSON.parse(JSON.stringify(parsed.data)));
  assert.equal(document.markdown, parsed.content.trim());
});

test('relative document images are embedded as content-addressed assets', async () => {
  const value = await getExport();
  const asset = value.assets.find((item) => item.path.endsWith('.jpeg'));
  assert.ok(asset, 'No document image asset was exported');
  assert.equal(asset.encoding, 'base64');
  assert.equal(asset.sourcePath, `docs/${asset.path}`);
  assert.match(asset.contentHash, /^[0-9a-f]{64}$/);
  assert.ok(Buffer.from(asset.data, 'base64').length > 0);
});

test('content export validation rejects duplicate document identities', async () => {
  const value = structuredClone(await getExport());
  value.documents.push(structuredClone(value.documents[0]));
  value.counts.documents = value.documents.length;
  const issues = validateContentExport(value);
  assert.ok(issues.some((issue) => issue.startsWith('Duplicate document docId:')));
  assert.ok(issues.some((issue) => issue.startsWith('Duplicate document UUID:')));
});


test('external image references resolve to embedded bytes without changing source Markdown', async () => {
  const value = await getExport();
  const document = value.documents.find((item) => item.imageAssets.some((ref) => /^https:\/\//.test(ref.source)));
  assert.ok(document, 'No remote image reference was collected');
  const reference = document.imageAssets.find((ref) => /^https:\/\//.test(ref.source));
  const asset = value.assets.find((item) => item.path === reference.assetPath);
  assert.ok(asset);
  assert.equal(asset.sourceUrl, new URL(reference.source).href);
  assert.equal(Buffer.from(asset.data, 'base64').toString(), 'fixture image bytes');
  assert.ok(document.markdown.includes(reference.source));
});

test('content export validation rejects unresolved image mappings', async () => {
  const value = structuredClone(await getExport());
  value.documents[0].imageAssets = [{source: '/missing.png', assetPath: '_static/missing.png'}];
  assert.ok(validateContentExport(value).some((issue) => issue.startsWith('Missing image asset')));
});
