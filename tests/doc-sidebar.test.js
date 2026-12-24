const assert = require('node:assert/strict');
const test = require('node:test');
const babel = require('@babel/core');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');

function load(request, dependencies) {
  const {code} = babel.transformFileSync(require.resolve(request), {
    presets: ['@babel/preset-react'],
    plugins: ['@babel/plugin-transform-modules-commonjs'],
  });
  const exports = {};
  Function('exports', 'require', code)(exports, (name) =>
    name === 'react' ? React : dependencies[name] ?? {});
  return exports;
}

// Run the installed theme's recursive active/visible checks without a router.
const docs = load('@docusaurus/plugin-content-docs/lib/client/docsUtils.js', {
  '@docusaurus/theme-common/internal': {isSamePath: (a, b) => a === b},
});
const intro = {type: 'link', docId: 'intro', href: '/kai/docs/intro', label: 'Intro'};
const exam = {type: 'link', href: '/kai/docs/TUAT/2026/exam', label: 'Exam'};
const school = {
  type: 'category', href: '/kai/docs/category/TUAT', label: '東京農工大学', collapsed: true,
  items: [{type: 'category', label: '2026', items: [exam]}],
};
const other = {type: 'category', href: '/kai/docs/okayama-university', label: '岡山大学', items: []};
const roots = [intro, other, school];

function render(activePath, items = roots, level = 1) {
  const forwarded = [];
  const Sidebar = load('../src/theme/DocSidebarItems/index.jsx', {
    '@docusaurus/plugin-content-docs/client': docs,
    '@docusaurus/Link': ({to, children}) => React.createElement('a', {href: to}, children),
    '@site/src/components/BrowseSearchField': ({label}) => React.createElement('input', {'aria-label': label}),
    '@site/src/data/universities': {universities: []},
    '@site/src/i18n/useUiText': {useUiText: () => ({allSchools: 'All schools', findSchool: 'Search'})},
    '@theme-original/DocSidebarItems': (props) => { forwarded.push(props); return null; },
  }).default;
  const props = {activePath, items, level, onItemClick: () => {}, tabIndex: 0};
  const html = renderToStaticMarkup(React.createElement(Sidebar, props));
  const hrefs = Array.from(html.matchAll(/href="([^"]+)"/g), ([, href]) => href);
  return {props, html, hrefs, forwarded};
}

test('school and exam SSR keep a working directory link and only the expanded active tree', () => {
  for (const path of [school.href, exam.href]) {
    const {props, hrefs, forwarded} = render(path);
    assert.deepEqual(hrefs, [intro.href]);
    assert.deepEqual(forwarded, [{...props, items: [{...school, collapsed: false}]}]);
    assert.equal(school.collapsed, true, 'the shared sidebar must not be mutated');
  }
});

test('directory SSR lists visible schools in sidebar order, including non-category URLs', () => {
  const hidden = {...other, href: '/hidden', linkUnlisted: true};
  const {html, hrefs, forwarded} = render(intro.href, [...roots, hidden]);
  assert.deepEqual(hrefs, [intro.href, other.href, school.href]);
  assert.match(html, /aria-label="Search"/);
  assert.match(html, /role="status">2</);
  assert.deepEqual(forwarded, []);
});

test('nested, non-school and unlisted-index trees retain the original navigation and mobile callback', () => {
  for (const {props, forwarded} of [
    render(exam.href, roots, 2),
    render(exam.href, [school, other]),
    render(exam.href, [...roots, {...exam, href: '/guide'}]),
    render(exam.href, [intro, {...school, linkUnlisted: true}]),
  ]) {
    assert.deepEqual(forwarded, [props]);
  }
});
