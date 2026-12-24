const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const babel = require('@babel/core');
const transformModules = require('@babel/plugin-transform-modules-commonjs');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const katex = require('katex');
const {parseFragment} = require('parse5');
require('katex/contrib/mhchem');

function loadModule(relativePath) {
  const filename = path.resolve(__dirname, '..', relativePath);
  const source = fs.readFileSync(filename, 'utf8');
  const transformed = babel.transformSync(source, {
    filename,
    plugins: [transformModules],
  }).code;
  const loaded = {exports: {}};
  const localRequire = (request) => {
    if (request.startsWith('.')) {
      const target = path.resolve(path.dirname(filename), request);
      const relativeTarget = path.relative(path.resolve(__dirname, '..'), target);
      return loadModule(relativeTarget);
    }
    return require(request);
  };
  Function('module', 'exports', 'require', transformed)(
    loaded,
    loaded.exports,
    localRequire,
  );
  return loaded.exports;
}

const renderer = loadModule('src/components/KaiMath/render.js');
const KaiMath = loadModule('src/components/KaiMath/index.js').default;
const sharedStyles = loadModule('src/components/KaiMath/sharedStyles.generated.js').default;
const {compactMathStyles} = loadModule('src/components/KaiMath/sharedStyles.mjs');
const originalStyles = new Map(Object.entries(sharedStyles).map(([style, token]) => [token, style]));
const spacingClasses = new Set([
  'mord', 'mbin', 'mrel', 'mpunct', 'mopen', 'mclose', 'mop', 'minner', 'mtight',
]);

function restoredTree(html, {originalKaTeX = false} = {}) {
  const canonical = (node) => {
    const attrs = Object.fromEntries((node.attrs || []).map(({name, value}) => [name, value]));
    if (attrs.class) {
      attrs.class = attrs.class.split(' ').filter((token) => {
        if (originalKaTeX) return node.nodeName !== 'span' || !spacingClasses.has(token);
        if (!originalStyles.has(token)) return true;
        assert.equal(attrs.style, undefined, 'shared and inline styles must not overlap');
        attrs.style = originalStyles.get(token);
        return false;
      }).join(' ');
      if (!attrs.class) delete attrs.class;
    }
    return {name: node.nodeName, value: node.value, attrs: Object.entries(attrs).sort(), children: (node.childNodes || []).map(canonical)};
  };
  return canonical(parseFragment(html));
}
const runtimeKatex = loadModule('src/markdown/rehypeRuntimeKatex.js').default;
const annotationSourceLines = loadModule(
  'src/markdown/rehypeAnnotationSourceLines.js',
).default;

const text = (value) => ({type: 'text', value});
const element = (tagName, properties, children, position) => ({
  type: 'element',
  tagName,
  properties,
  children,
  position,
});
const getAttribute = (node, name) => (
  node.attributes.find((attribute) => attribute.name === name)
);

const katexOptions = (displayMode) => ({
  output: 'htmlAndMathml',
  strict: false,
  throwOnError: true,
  trust: false,
  displayMode,
});

test('spacing tokens and generated style names are unused by KaTeX and site CSS', () => {
  const css = [
    require.resolve('katex/dist/katex.min.css'),
    path.resolve(__dirname, '../src/css/custom.css'),
  ].map((file) => fs.readFileSync(file, 'utf8')).join('\n');
  const selectors = new Set(Array.from(css.matchAll(/\.([a-zA-Z_][\w-]*)/g), (m) => m[1]));
  for (const name of [...spacingClasses, ...originalStyles.keys()]) {
    assert(!selectors.has(name), `Review the KaTeX compactor before using .${name} in CSS`);
  }
  const generated = fs.readFileSync(path.resolve(__dirname, '../src/css/katex-shared.generated.css'), 'utf8');
  const rules = new Set(generated.split('\n'));
  assert.equal(originalStyles.size, Object.keys(sharedStyles).length);
  for (const [token, style] of originalStyles) {
    assert.match(token, /^q[0-9a-z]+$/);
    assert(rules.has(`:is(.katex,#kai-math-style-priority) .${token}{${style}}`));
  }
});

test('only exact KaTeX spacing tokens are dropped from spans after layout', () => {
  const markers = [...spacingClasses].join(' ');
  const input = `<span class="${markers}">+</span><span class="mord mathnormal mtight" style="height:3em;">x</span>`
    + '<span class="mord mtight" style="height:3em;">1</span><span class="mrel" style="color:red;">=</span>'
    + '<span class="mord-other custom-mbin mspace">mord</span><mi class="mord">x</mi>';
  const expected = '<span>+</span><span class="mathnormal q0">x</span><span class="q0">1</span>'
    + '<span style="color:red;">=</span><span class="mord-other custom-mbin mspace">mord</span><mi class="mord">x</mi>';
  assert.equal(compactMathStyles(input, {'height:3em;': 'q0'}), expected);
});

test('KaiMath preserves the complete KaTeX tree and styles for inline, display, CJK, and mhchem', () => {
  const examples = [
    {source: String.raw`x^2 + \sqrt{y}`, displayMode: false},
    {source: String.raw`\int_0^1 x\,dx`, displayMode: true},
    {source: String.raw`\text{概率} = \frac{1}{2}`, displayMode: false},
    {source: String.raw`\ce{2H2 + O2 -> 2H2O}`, displayMode: false},
    {source: String.raw`\begin{pmatrix}1&\frac{a}{b}\\\sqrt{x}&\sum_{n=1}^\infty n^{-2}\end{pmatrix}`, displayMode: true},
  ];

  examples.forEach(({source, displayMode}) => {
    const expected = katex.renderToString(source, katexOptions(displayMode));
    const actual = renderToStaticMarkup(React.createElement(KaiMath, {
      source,
      displayMode,
    }));

    assert.deepEqual(restoredTree(actual), restoredTree(expected, {originalKaTeX: true}));
    assert.equal(actual, renderer.renderKaiMathToString(source, displayMode));
    assert.match(actual, /class="[^"]*\bq[0-9a-z]+\b/);
    assert.match(actual, /katex-mathml/);
    assert.match(actual, /katex-html/);
  });
});

test('unknown styles and TeX annotation text are preserved unchanged', () => {
  const annotation = '<annotation encoding="application/x-tex">style="height:3em;" &lt;span&gt;</annotation>';
  const unknown = '<span class="x" style="width:123.9876em;">x</span>';
  assert.equal(compactMathStyles(annotation + unknown, sharedStyles), annotation + unknown);
  const html = '<span class="x" style="height:3em;">x</span>';
  assert.deepEqual(restoredTree(compactMathStyles(html, sharedStyles)), restoredTree(html));
});

test('KaiMath matches KaTeX non-throwing recovery output for malformed source', () => {
  const source = 'x$$';
  let primaryError;
  try {
    katex.renderToString(source, katexOptions(true));
  } catch (error) {
    primaryError = error;
  }
  const expected = katex.renderToString(source, {
    ...katexOptions(true),
    strict: 'ignore',
    throwOnError: false,
  });
  const actual = renderToStaticMarkup(React.createElement(KaiMath, {
    source,
    displayMode: true,
  }));

  assert(primaryError instanceof Error);
  assert.match(expected, /^<span class="katex-error"/);
  assert.equal(actual, expected);
});

test('runtime plugin creates compact inline KaiMath nodes without stale code properties', () => {
  const math = element(
    'code',
    {
      className: ['language-math', 'math-inline', 'custom-math'],
      'data-kl': '8',
    },
    [text(String.raw`a_1 + \ce{H2O}`)],
    {start: {line: 8, column: 7}, end: {line: 8, column: 24}},
  );
  const paragraph = element('p', {}, [text('before '), math, text(' after')]);
  const tree = {type: 'root', children: [paragraph]};

  runtimeKatex()(tree);

  const transformed = paragraph.children[1];
  assert.equal(transformed.type, 'mdxJsxTextElement');
  assert.equal(transformed.name, 'KaiMath');
  assert.equal(getAttribute(transformed, 'source').value, String.raw`a_1 + \ce{H2O}`);
  assert.equal(getAttribute(transformed, 'displayMode'), undefined);
  assert.equal(getAttribute(transformed, 'className'), undefined);
  assert.equal(getAttribute(transformed, 'data-kl'), undefined);
  assert.deepEqual(transformed.position, math.position);
  assert.deepEqual(paragraph.children.map((node) => node.type), [
    'text',
    'mdxJsxTextElement',
    'text',
  ]);
});

test('runtime plugin emits resolvable compact component calls through the MDX compiler', async () => {
  const [{compile}, {default: remarkMath}] = await Promise.all([
    import('@mdx-js/mdx'),
    import('remark-math'),
  ]);
  const compiled = String(await compile(
    'before $x^2$ after\n\n$$\n\\ce{H2O}\n$$',
    {
      remarkPlugins: [remarkMath],
      rehypePlugins: [runtimeKatex],
    },
  ));

  assert.match(compiled, /\{KaiMath\} = _components/);
  assert.match(compiled, /source: "x\^2"/);
  assert.match(compiled, /source: "\\\\ce\{H2O\}"/);
  assert.match(compiled, /displayMode: true/);
  assert.doesNotMatch(compiled, /katex-mathml|katex-html/);
});

test('runtime plugin replaces display pre while retaining its annotation wrapper', () => {
  const position = {start: {line: 3, column: 1}, end: {line: 5, column: 3}};
  const code = element(
    'code',
    {className: ['language-math', 'math-display']},
    [text('y^2')],
  );
  const pre = element('pre', {'data-kai-math-source': 'true'}, [code], position);
  const wrapper = element('div', {'data-kl': '3'}, [pre], position);
  const tree = {type: 'root', children: [wrapper]};

  runtimeKatex()(tree);

  assert.equal(tree.children[0], wrapper);
  assert.deepEqual(wrapper.properties, {'data-kl': '3'});
  assert.equal(wrapper.children.length, 1);
  assert.equal(wrapper.children[0].type, 'mdxJsxFlowElement');
  assert.equal(wrapper.children[0].name, 'KaiMath');
  assert.equal(getAttribute(wrapper.children[0], 'source').value, 'y^2');
  assert.equal(getAttribute(wrapper.children[0], 'displayMode').value, null);
  assert.equal(getAttribute(wrapper.children[0], 'data-kai-math-source'), undefined);
  assert.deepEqual(wrapper.children[0].position, position);
});

test('annotation and runtime plugins leave one annotatable display-math block', () => {
  const position = {start: {line: 12, column: 1}, end: {line: 14, column: 3}};
  const code = element(
    'code',
    {className: ['language-math', 'math-display']},
    [text('q^2')],
  );
  const pre = element('pre', {}, [code], position);
  const tree = {type: 'root', children: [pre]};

  annotationSourceLines()(tree);
  runtimeKatex()(tree);

  const annotatableNodes = [];
  const visit = (node) => {
    if (node?.properties?.['data-kl']) annotatableNodes.push(node);
    if (Array.isArray(node?.attributes) && node.attributes.some((attribute) => (
      attribute.name === 'data-kl'
    ))) annotatableNodes.push(node);
    node?.children?.forEach(visit);
  };
  visit(tree);

  assert.equal(annotatableNodes.length, 1);
  assert.equal(tree.children[0].type, 'element');
  assert.equal(tree.children[0].tagName, 'div');
  assert.equal(tree.children[0].properties['data-kl'], '12');
  assert.equal(tree.children[0].children[0].type, 'mdxJsxFlowElement');
  assert.equal(
    getAttribute(tree.children[0].children[0], 'data-kl'),
    undefined,
  );
});

test('runtime plugin treats fenced math as display and leaves ordinary code untouched', () => {
  const mathCode = element(
    'code',
    {className: ['language-math']},
    [text('z^3\n')],
  );
  const ordinaryCode = element(
    'code',
    {className: ['language-js']},
    [text('const z = 3;')],
  );
  const mathPre = element('pre', {}, [mathCode]);
  const ordinaryPre = element('pre', {}, [ordinaryCode]);
  const tree = {type: 'root', children: [mathPre, ordinaryPre]};

  runtimeKatex()(tree);

  assert.equal(tree.children[0].type, 'mdxJsxFlowElement');
  assert.equal(getAttribute(tree.children[0], 'source').value, 'z^3\n');
  assert.equal(getAttribute(tree.children[0], 'displayMode').value, null);
  assert.equal(tree.children[1], ordinaryPre);
});

test('runtime plugin keeps malformed formulas compact for the synchronous fallback', () => {
  const math = element(
    'code',
    {className: ['language-math', 'math-inline']},
    [text(String.raw`\notARealKaTeXCommand{x}`)],
  );
  const tree = {type: 'root', children: [element('p', {}, [math])]};
  const file = {
    message() {
      throw new Error('The compact transform must not render formulas.');
    },
  };

  runtimeKatex()(tree, file);

  assert.equal(tree.children[0].children[0].type, 'mdxJsxTextElement');
  assert.equal(
    getAttribute(tree.children[0].children[0], 'source').value,
    String.raw`\notARealKaTeXCommand{x}`,
  );
});
