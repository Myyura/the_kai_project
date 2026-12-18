const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');
const createHookRuntime = require('./helpers/hook-runtime.cjs');

function render(results, value = '', language = 'zh') {
  const runtime = createHookRuntime({
    '@site/src/context/LanguageContext': {useCurrentLanguage: () => language},
    './stats.module.css': {},
  });
  const Stats = runtime.load(path.join(__dirname, '../src/components/ExperienceCatalog/ExperienceStats.jsx')).default;
  const changes = [];
  const root = runtime.mount(() => Stats({results, value, onChange: (year) => changes.push(year)}));
  const buttons = [];
  function collect(node) {
    if (!node?.props) return;
    if (node.type === 'button') buttons.push(node.props);
    node.props.children.flat(Infinity).forEach(collect);
  }
  collect(root);
  return {root, buttons, changes};
}

test('year counts reflect matched placements only and count a multi-school post once per year', () => {
  const {buttons} = render([
    {entry: {placements: [{year: 2022}]}, placements: [{year: 2024}, {year: 2024}, {year: 2025}]},
    {placements: [{year: 2025, yearSource: 'publication'}]},
    {placements: [{}]},
  ]);
  assert.deepEqual(buttons.map((button) => button['aria-label']), ['全部，3 篇经验', '2025，2 篇经验', '2024，1 篇经验']);
  assert.deepEqual(buttons.map((button) => button['aria-pressed']), [true, false, false]);
});

test('year buttons select, toggle off or clear the current year', () => {
  const {buttons, changes} = render([{placements: [{year: 2023}, {year: 2024}]}], '2023', 'en');
  assert.deepEqual(buttons.map((button) => button['aria-pressed']), [false, false, true]);
  assert.equal(buttons[1]['aria-label'], '2024, 1 story');
  for (const button of buttons) button.onClick();
  assert.deepEqual(changes, ['', '2024', '']);
});

test('a stale year stays clearable even with zero results, while undated stories alone need no chart', () => {
  assert.equal(render([{placements: [{}]}]).root, null);
  const {buttons, changes} = render([], '2027', 'ja');
  assert.equal(buttons[1]['aria-label'], '2027、体験記0件');
  assert.equal(buttons[1]['aria-pressed'], true);
  buttons[1].onClick();
  assert.deepEqual(changes, ['']);
});
