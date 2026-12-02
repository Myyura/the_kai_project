const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const babel = require('@babel/core');
const cheerio = require('cheerio');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');

const root = path.resolve(__dirname, '..');
const mocks = {
  '@docusaurus/useBaseUrl': (href) => `/preview${href}`,
  '@docusaurus/Link': 'a',
  '@site/src/i18n/useUiText': {useUiText: () => ({homePage: 'Home'})},
  './styles.module.css': {breadcrumbHomeIcon: 'home'},
};

function loadComponent(source) {
  const {code} = babel.transformFileSync(path.join(root, source), {
    configFile: false,
    babelrc: false,
    presets: ['@babel/preset-typescript', '@babel/preset-react'],
    plugins: ['@babel/plugin-transform-modules-commonjs'],
  });
  const componentExports = {};
  Function('exports', 'require', code)(componentExports, (name) => mocks[name] ?? require(name));
  return componentExports.default;
}

test('navigation icons render usable same-origin sprite references before hydration', () => {
  mocks['@site/src/components/NavigationIcon'] = loadComponent('src/components/NavigationIcon.tsx');
  const spriteFiles = new Set();
  const fragments = new Set();
  for (const component of ['Icon/LightMode', 'Icon/DarkMode', 'Icon/SystemColorMode', 'DocBreadcrumbs/Items/Home']) {
    const isHome = component.endsWith('/Home');
    const Icon = loadComponent(`src/theme/${component}/index.tsx`);
    const props = isHome ? {} : {className: 'toggle', 'aria-hidden': true};
    const html = renderToStaticMarkup(React.createElement(Icon, props));
    const dom = cheerio.load(html);
    const svg = dom('svg');
    assert.equal(svg.attr('class'), isHome ? 'home' : 'toggle');
    if (isHome) {
      const link = dom('a');
      assert.equal(link.attr('aria-label'), 'Home');
      assert.equal(link.attr('href'), '/preview/');
    } else {
      assert.equal(svg.attr('aria-hidden'), 'true');
      assert.equal(svg.attr('width'), '24');
      assert.equal(svg.attr('height'), '24');
    }
    const [url, id] = svg.find('use').attr('href').split('#');
    assert.ok(url.startsWith('/preview/'), url);
    const spritePath = path.join(root, 'static', url.slice('/preview/'.length));
    const sprite = cheerio.load(fs.readFileSync(spritePath, 'utf8'), {xmlMode: true});
    const shape = sprite(`path#${id}`);
    assert.ok(shape.attr('d'), `Missing icon path for ${id}`);
    assert.equal(shape.attr('fill'), 'currentColor');
    spriteFiles.add(url);
    fragments.add(id);
  }
  assert.equal(spriteFiles.size, 1);
  assert.equal(fragments.size, 4);
});
