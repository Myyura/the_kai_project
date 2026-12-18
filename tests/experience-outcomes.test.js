const assert = require('node:assert/strict');
const test = require('node:test');
const {buildCatalog} = require('../plugins/experience-blog/catalog.cjs');
const {readExternalExperiences} = require('../src/data/experiences/external.cjs');

const scope = 'school';
const context = {
  siteUrl: 'https://runjp.com',
  universities: [{id: scope, name: '大学', departments: []}],
  external: [],
  blogPosts: [],
};
const article = {title: '多次报考', url: 'https://example.org/story', placements: [{scope}]};
const native = (fields) => ({metadata: {
  title: '站内经验', date: '2025-04-02', permalink: '/blog/native', authors: [],
  frontMatter: {experience: [{scope, outcome: 'passed'}], ...fields},
}});

test('outcomes require a specific attempt, a known value and a unique classification', () => {
  const external = (fields) => buildCatalog({...context, external: [{...article, ...fields}]});
  const internal = (fields) => buildCatalog({...context, blogPosts: [native(fields)]});
  for (const build of [external, internal]) {
    assert.throws(() => build({outcome: 'passed'}), /outcome belongs on a classification/);
  }
  for (const outcome of ['unknown', 'pass', '', null, true]) {
    assert.throws(() => external({placements: [{scope, outcome}]}), /invalid exam outcome/);
    assert.throws(() => internal({experience: [{scope, outcome}]}), /invalid exam outcome/);
  }
  assert.throws(() => external({placements: [
    {scope, admissionYear: 2025, outcome: 'passed'},
    {scope, admissionYear: 2025, outcome: 'failed'},
  ]}), /duplicate classification/);
});

test('background is taken only from explicit, nonblank article metadata', () => {
  const entries = (fields) => buildCatalog({
    ...context, external: [{...article, ...fields}], blogPosts: [native(fields)],
  }).entries;
  for (const fields of [{}, {background: ''}, {background: '　 \t'}, {background: null}, {background: {major: '  '}}]) {
    assert.ok(entries(fields).every((entry) => !('background' in entry)));
  }
  for (const [background, expected] of [
    [{english: 'TOEFL 92', japanese: ' JLPT N2 ', major: '数学', school: ' 211 '}, '211 · 数学 · JLPT N2 / TOEFL 92'],
    [{school: '日本学部', english: 'TOEIC 850'}, '日本学部 · TOEIC 850'],
    [{major: ' 计算机 ', japanese: 'JLPT N1'}, '计算机 · JLPT N1'],
    [{english: ' IELTS 6.5 '}, 'IELTS 6.5'],
  ]) {
    assert.deepEqual(entries({background}).map(entry => entry.background), [expected, expected]);
  }
  assert.throws(() => entries({background: {research: '几何'}}), /invalid background/);
  assert.throws(() => entries({background: ['测试背景']}), /invalid background/);
});

test('only native articles contribute optional curated keywords', () => {
  const keywords = ['套磁', '研究计划书', 'RP'];
  const {entries: [link, original, untagged]} = buildCatalog({
    ...context, external: [{...article, keywords}], blogPosts: [native({keywords}), native({})],
  });
  assert.equal('keywords' in link, false);
  assert.equal('outcome' in link.placements[0], false);
  assert.deepEqual(original.keywords, keywords);
  assert.equal(original.placements[0].outcome, 'passed');
  assert.equal('keywords' in untagged, false);
  for (const keywords of ['RP', [null], [' ']]) {
    assert.throws(() => buildCatalog({...context, blogPosts: [native({keywords})]}), /invalid keywords/);
  }
});

test('reviewed outcomes keep retakes, document screening, withdrawals and backup choices distinct', () => {
  const {entries} = buildCatalog({
    ...context, universities: require('../src/data/universities').universities, external: readExternalExperiences(),
  });
  const attempts = (id) => entries.find((entry) => entry.url.endsWith(`/${id}`)).placements;
  const kyoto = attempts('1951542302993527833').filter((p) => p.scope === 'kyoto-university/informatics/sys');
  assert.deepEqual(kyoto.map((p) => [p.year, p.season, p.outcome]), [
    [2025, 'winter', 'failed'], [2025, 'summer', 'passed'],
  ]);
  const screening = attempts('2075994505841479970').find((p) => p.scope === 'tokyo-university/IST/denshi');
  assert.equal(screening.outcome, 'screened_out');
  assert.equal(screening.examYear, undefined);
  assert.equal(screening.yearSource, 'admission');
  const withdrawn = attempts('1963350893870192306').find((p) => p.scope === 'institute-of-science-tokyo/MCS/is');
  assert.equal(withdrawn.outcome, 'withdrawn');
  assert.deepEqual(attempts('2074456925027177613').map((p) => [p.scope, p.outcome]), [
    ['osaka-university/IST/mm', 'passed'], ['osaka-university/IST/ie', undefined],
  ]);
});
