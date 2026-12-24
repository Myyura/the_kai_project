const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const babel = require('@babel/core');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const {parseFragment} = require('parse5');
const createHookRuntime = require('./helpers/hook-runtime.cjs');
const {buildCatalog} = require('../plugins/experience-blog/catalog.cjs');

const root = path.resolve(__dirname, '..');
const compiled = new Map();
const css = {__esModule: true, default: new Proxy({}, {get: (_, key) => key})};
const universities = [{id: 'tokyo', name: '東京大学', departments: [
  {id: 'ist', name: '情報理工学系研究科', programs: [{id: 'cs', name: 'コンピュータ科学'}]},
]}];
const Link = ({to, children, ...props}) => React.createElement('a', {...props, href: to}, children);
const Empty = () => null;

function sourceLoader(mocks = {}) {
  const cache = new Map();
  const load = (filename) => {
    const jsxPath = [filename + '.jsx', path.join(filename, 'index.jsx')].find(candidate => fs.existsSync(candidate));
    filename = jsxPath || require.resolve(filename);
    if (cache.has(filename)) return cache.get(filename).exports;
    const loaded = {exports: {}};
    cache.set(filename, loaded);
    const localRequire = (request) => {
      if (Object.hasOwn(mocks, request)) return mocks[request];
      if (request.endsWith('.css')) return css;
      if (request.startsWith('@site/')) return load(path.join(root, request.slice(6)));
      if (request.startsWith('.')) return load(path.resolve(path.dirname(filename), request));
      return require(request);
    };
    if (!compiled.has(filename)) {
      compiled.set(filename, babel.transformSync(fs.readFileSync(filename, 'utf8'), {
        filename, babelrc: false, configFile: false,
        presets: ['@babel/preset-react'],
        plugins: ['@babel/plugin-transform-modules-commonjs'],
      }).code);
    }
    Function('module', 'exports', 'require', compiled.get(filename))(loaded, loaded.exports, localRequire);
    return loaded.exports;
  };
  return load;
}

const load = sourceLoader();
const {experienceContributionHref, getContributionMode} = load(path.join(root, 'src/utils/contributionRoutes.js'));
const {getUiMessages} = load(path.join(root, 'src/i18n/messages.js'));

function dependencies(location, signedIn = true) {
  return {
    '@docusaurus/Link': Link,
    '@docusaurus/router': {useLocation: () => location, useHistory: () => ({}),
      Redirect: ({to}) => React.createElement('a', {'data-redirect': true, href: to})},
    '@docusaurus/BrowserOnly': ({children}) => children(),
    '@docusaurus/useIsBrowser': () => true,
    '@theme/Layout': ({children}) => React.createElement(React.Fragment, null, children),
    '@site/src/hooks/useAuth': {useAuth: () => ({isConfigured: true, isLoggedIn: signedIn,
      authReady: true, user: signedIn ? {email: 'reader@example.test'} : null})},
    '@site/src/hooks/usePublicProfile': {usePublicProfile: () => ({profile: {displayName: 'Reader', nicknameConfirmed: true}})},
    '@site/src/context/LanguageContext': {useCurrentLanguage: () => 'zh', getLanguageLocale: () => 'zh-CN'},
    '@site/src/i18n/useUiText': {useUiText: (namespace) => getUiMessages(namespace, 'zh')},
    '@site/src/services/supabaseClient': {getSupabaseClient: () => null},
    '@site/src/services/authService': {getVerifiedAccessToken: async () => null},
    '@site/src/services/authReturn': {saveAuthReturnIntent() {}, consumeAuthReturnIntent() {}},
    '@site/src/services/edgeFunctionErrors': {},
    '@site/src/services/documentMetadata': {getDocumentTitle: (_id, fallback) => fallback},
    '@site/src/services/correctionDiff': {},
    '@site/src/components/NoteEditor/MarkdownPreview': Empty,
    '@site/src/data/universities': {universities},
    '@site/src/data/tagTaxonomy': {},
    '@site/src/utils/tags': {getTagLabel: (tag) => tag},
    '@site/src/utils/contributionRoutes': {experienceContributionHref, getContributionMode},
    '@site/supabase/functions/content-submissions/experience.ts': {},
    '@site/supabase/functions/content-submissions/background.mjs': require('../supabase/functions/content-submissions/background.mjs'),
    '@site/src/components/AdmissionDataContribution': Empty,
    '@site/src/hooks/useProgress': {},
    '@site/src/hooks/useNotes': {},
    '@site/src/hooks/useReputation': {},
    '@site/src/hooks/useProblemSetsFeature': {useProblemSetsFeature: () => false},
    '@site/src/services/personalCenterData': {},
    ...Object.fromEntries(['Leaderboard', 'NoIndex', 'DeveloperApiContent', 'AgentTutorContent',
      'ProblemSetsContent', 'BrowseSearchField', 'BrowseEmptyState']
      .map((name) => [`@site/src/components/${name}`, Empty])),
  };
}

function render(relativePath, search = '', signedIn = true, props = {}) {
  const location = {pathname: '/me', search, hash: ''};
  const module = sourceLoader(dependencies(location, signedIn))(path.join(root, relativePath));
  return parseFragment(renderToStaticMarkup(React.createElement(module.default || module.ContributeContent, props)));
}
const elements = (node, predicate) => [
  ...(predicate(node) ? [node] : []),
  ...(node.childNodes || []).flatMap((child) => elements(child, predicate)),
];
const attr = (node, name) => node.attrs?.find((value) => value.name === name)?.value;
const hasClass = (node, name) => attr(node, 'class')?.split(' ').includes(name);
const visible = (node) => attr(node, 'hidden') === undefined && (!node.parentNode || visible(node.parentNode));
const treeElements = (node, predicate) => !node || typeof node !== 'object' ? [] : [
  ...(predicate(node) ? [node] : []),
  ...[node.props?.children].flat(Infinity).flatMap(child => treeElements(child, predicate)),
];

test('experience links encode scopes without allowing them to alter the contribution route', () => {
  for (const scope of ['', 'tokyo/ist/cs', '東京大学/数理', 'scope?type=correction&tab=overview#draft']) {
    const url = new URL(experienceContributionHref(scope), 'https://example.test');
    assert.equal(url.pathname, '/me');
    assert.equal(url.searchParams.get('tab'), 'contribute');
    assert.equal(url.searchParams.get('type'), 'experience');
    assert.equal(url.searchParams.get('scope'), scope || null);
    assert.equal(url.hash, '');
  }
});

test('explicit experience and admission modes preserve stale correction context without selecting it', () => {
  for (const type of ['experience', 'admission_data']) {
    assert.equal(getContributionMode(`?tab=contribute&type=${type}&docId=tokyo/math`), type);
  }
  for (const search of ['', '?tab=contribute', '?type=new_solution', '?type=unknown']) {
    assert.equal(getContributionMode(search), 'new_solution');
  }
  for (const search of ['?type=correction', '?docId=tokyo/math', '?type=new_solution&docId=tokyo/math']) {
    assert.equal(getContributionMode(search), 'correction');
  }
});

test('legacy experience URLs redirect to the shared center with their scope and fragment', () => {
  const location = {pathname: '/submit-experience', search: '?scope=tokyo%2Fist%2Fcs', hash: '#draft'};
  const Page = sourceLoader(dependencies(location))(path.join(root, 'src/pages/submit-experience.jsx')).default;
  const document = parseFragment(renderToStaticMarkup(React.createElement(Page)));
  const target = new URL(attr(elements(document, node => attr(node, 'data-redirect') !== undefined)[0], 'href'), 'https://example.test');
  assert.equal(target.pathname, '/me');
  assert.equal(target.searchParams.get('scope'), 'tokyo/ist/cs');
  assert.equal(target.searchParams.get('type'), 'experience');
  assert.equal(target.hash, '#draft');
});

test('both contribution modes share navigation and one history while displaying the selected form', () => {
  for (const experience of [false, true]) {
    const document = render('src/components/ContributeContent/index.jsx', `?tab=contribute&type=${experience ? 'experience' : 'new_solution'}&scope=tokyo%2Fist%2Fcs`);
    assert.equal(elements(document, node => attr(node, 'id') === 'contribution-history').length, 1);
    const navigation = elements(document, node => hasClass(node, 'contributionModes'))[0];
    const links = elements(navigation, node => node.nodeName === 'a');
    assert.equal(links.length, 2);
    assert.ok(links.every(link => attr(link, 'href').startsWith('/me?') && attr(link, 'target') === undefined));
    const active = links.find(link => attr(link, 'aria-current') === 'page');
    assert.equal(new URL(attr(active, 'href'), 'https://example.test').searchParams.get('type'), experience ? 'experience' : 'new_solution');
    const visibleForms = elements(document, node => node.nodeName === 'form' && visible(node));
    assert.equal(visibleForms.length, 1);
    assert.equal(elements(visibleForms[0], node => node.nodeName === 'input' && attr(node, 'type') === 'url').length, experience ? 1 : 0);
    if (experience) {
      const background = elements(visibleForms[0], node => attr(node, 'name')?.startsWith('background.'));
      assert.deepEqual(background.map(node => attr(node, 'name')), [
        'background.school', 'background.major', 'background.japanese', 'background.english',
      ]);
      for (const input of background) {
        assert.equal(attr(input, 'type'), 'text');
        assert.equal(attr(input, 'required'), undefined);
        assert.ok(attr(input, 'placeholder'));
      }
      const records = elements(visibleForms[0], node => node.nodeName === 'a' && attr(node, 'href')?.endsWith('#contribution-history'));
      assert.equal(records.length, 1);
      const target = new URL(attr(records[0], 'href'), 'https://example.test/me');
      assert.equal(target.pathname, '/me');
      assert.equal(target.searchParams.get('tab'), 'contribute');
      assert.equal(target.searchParams.get('type'), 'experience');
      assert.equal(target.searchParams.get('scope'), 'tokyo/ist/cs');
      assert.equal(target.hash, '#contribution-history');
    }
    assert.equal(elements(document, node => node.nodeName === 'main').length, 0, 'embedded experience has no nested page shell');
  }
});

test('signed-out readers can reach the experience editor inside the personal center', () => {
  const document = render('src/pages/me.js', '?tab=contribute&type=experience&scope=tokyo%2Fist%2Fcs', false);
  const activeTabs = elements(document, node => node.nodeName === 'a' && attr(node, 'aria-current') === 'page');
  assert.ok(activeTabs.some(node => attr(node, 'href') === '/me?tab=contribute'));
  const forms = elements(document, node => node.nodeName === 'form' && visible(node));
  assert.equal(forms.length, 1);
  assert.ok(elements(forms[0], node => node.nodeName === 'input' && attr(node, 'type') === 'url').length);
  assert.ok(elements(forms[0], node => node.nodeName === 'a' && attr(node, 'href') === '/login').length);
  assert.equal(elements(document, node => node.nodeName === 'main').length, 1);
});

test('experience directory share links retain the selected school or program in the shared editor', () => {
  const catalog = buildCatalog({universities, external: [{title: 'Story', url: 'https://example.test/story',
    placements: [{scope: 'tokyo/ist/cs', admissionYear: 2026}]}], blogPosts: [], siteUrl: 'https://runjp.com'});
  for (const [search, expectedScope] of [['', null], ['?school=tokyo', 'tokyo'], ['?program=tokyo%2Fist%2Fcs', 'tokyo/ist/cs']]) {
    const document = render('src/components/ExperienceCatalog/index.jsx', search, false, {catalog});
    const link = elements(document, node => node.nodeName === 'a' && hasClass(node, 'submitLink'))[0];
    const target = new URL(attr(link, 'href'), 'https://example.test');
    assert.equal(target.pathname, '/me');
    assert.equal(target.searchParams.get('type'), 'experience');
    assert.equal(target.searchParams.get('scope'), expectedScope);
  }
});

test('switching to experience and back keeps the selected correction document', async () => {
  const location = {pathname: '/me', search: '?tab=contribute&type=correction&docId=tokyo%2Fmath&title=Sample&sourcePath=docs%2Ftokyo%2Fmath.md', hash: ''};
  const runtime = createHookRuntime({...dependencies(location, false), './styles.module.css': css,
    '@site/src/components/ExperienceContribution': Empty});
  const {ContributeContent} = runtime.load(path.join(root, 'src/components/ContributeContent/index.jsx'));
  const modeLinks = () => {
    const nav = treeElements(runtime.current, node => node.type === 'nav')[0];
    return treeElements(nav, node => node.type === Link);
  };
  try {
    runtime.mount(ContributeContent);
    await runtime.flush();
    let links = modeLinks();
    location.search = new URL(links[1].props.to, 'https://example.test').search;
    runtime.render();
    await runtime.flush();
    links = modeLinks();
    const back = new URL(links[0].props.to, 'https://example.test');
    assert.equal(back.searchParams.get('type'), 'correction');
    assert.equal(back.searchParams.get('docId'), 'tokyo/math');
    assert.equal(back.searchParams.get('title'), 'Sample');
    assert.equal(back.searchParams.get('sourcePath'), 'docs/tokyo/math.md');
    assert.equal(links[1].props['aria-current'], 'page');
  } finally {
    runtime.unmount();
  }
});

test('a late correction response cannot overwrite another document or carry over its source path', async () => {
  const location = {pathname: '/me', search: '?tab=contribute&docId=A&title=First&sourcePath=docs%2FA.md', hash: ''};
  const requests = [];
  const invoke = (name, {body}) => name === 'content-submissions/source'
    ? new Promise(resolve => requests.push({body, resolve}))
    : Promise.resolve({data: {submissions: []}});
  const runtime = createHookRuntime({...dependencies(location), './styles.module.css': css,
    '@site/src/components/ExperienceContribution': Empty,
    '@site/src/services/authService': {getVerifiedAccessToken: async () => 'test'},
    '@site/src/services/supabaseClient': {getSupabaseClient: () => ({functions: {invoke}})},
  });
  const {ContributeContent} = runtime.load('src/components/ContributeContent/index.jsx');
  runtime.mount(ContributeContent);
  await runtime.flush();
  location.search = '?tab=contribute&docId=B';
  runtime.render();
  await runtime.flush();
  assert.deepEqual(requests.map(request => request.body), [
    {targetDocId: 'A', sourcePath: 'docs/A.md'},
    {targetDocId: 'B', sourcePath: ''},
  ]);
  requests[1].resolve({data: {source: {content: 'B content', blobSha: 'B'}}});
  await runtime.flush();
  requests[0].resolve({data: {source: {content: 'A content', blobSha: 'A'}}});
  await runtime.flush();
  const editors = treeElements(runtime.current, node => node.type === 'textarea');
  assert.ok(editors.some(editor => editor.props.value === 'B content'));
  runtime.unmount();
});

test('experience login preserves the draft and returns to its canonical scoped editor', async () => {
  const location = {pathname: '/me', search: '?tab=contribute&type=experience&scope=tokyo%2Fist%2Fcs', hash: ''};
  const stored = new Map();
  const sessionStorage = {getItem: key => stored.get(key) || null, setItem: (key, value) => stored.set(key, value),
    removeItem: key => stored.delete(key)};
  let loginIntent;
  const createEditor = (signedIn) => {
    const runtime = createHookRuntime({...dependencies(location, signedIn), './styles.module.css': css,
      './SubmissionSuccess': Empty,
      '@site/src/data/universityCatalog.cjs': require('../src/data/universityCatalog.cjs'),
      '@site/src/services/authReturn': {saveAuthReturnIntent: intent => {loginIntent = intent;}, consumeAuthReturnIntent() {}},
    }, {sessionStorage});
    const Editor = runtime.load(path.join(root, 'src/components/ExperienceContribution/index.jsx')).default;
    runtime.mount(() => Editor({embedded: true}));
    return runtime;
  };
  const findInput = (runtime, predicate) => treeElements(runtime.current, node => node.type === 'input' && predicate(node.props))[0];
  const field = (runtime, name) => findInput(runtime, props => props.name === 'background.' + name);
  const values = {school: '地方公立大学', major: '工学', japanese: 'JLPT N1', english: 'TOEFL 95'};
  const signedOut = createEditor(false);
  try {
    await signedOut.flush();
    findInput(signedOut, props => props.maxLength === 240).props.onChange({target: {value: 'My exam experience'}});
    findInput(signedOut, props => props.type === 'url').props.onChange({target: {value: 'https://example.test/my-story'}});
    for (const [key, value] of Object.entries(values)) field(signedOut, key).props.onChange({target: {value}});
    await signedOut.flush();
    const preview = treeElements(signedOut.current, node => node.props?.className === 'backgroundPreview')[0];
    assert.ok(treeElements(preview, node => node.props?.children.includes('地方公立大学 · 工学 · JLPT N1 / TOEFL 95')).length);
    treeElements(signedOut.current, node => node.type === Link && node.props.to === '/login')[0].props.onClick();
    assert.equal(loginIntent.returnTo, location.pathname + location.search);
    assert.equal(loginIntent.intent, 'submit-experience');
    assert.equal(JSON.parse(stored.get('kai_experience_login_draft')).attempts[0].program, 'cs');
  } finally {
    signedOut.unmount();
  }
  const signedIn = createEditor(true);
  try {
    await signedIn.flush();
    assert.equal(findInput(signedIn, props => props.maxLength === 240).props.value, 'My exam experience');
    assert.equal(findInput(signedIn, props => props.type === 'url').props.value, 'https://example.test/my-story');
    for (const [key, value] of Object.entries(values)) assert.equal(field(signedIn, key).props.value, value);
    const switchMode = async name => {
      treeElements(signedIn.current, node => node.type === 'button' && node.props.children.includes(name))[0].props.onClick();
      await signedIn.flush();
    };
    await switchMode('站内原创');
    for (const key of Object.keys(values)) assert.equal(field(signedIn, key).props.value, '');
    await switchMode('推荐外链');
    assert.equal(field(signedIn, 'major').props.value, '工学');
    assert.equal(stored.has('kai_experience_login_draft'), false);
  } finally {
    signedIn.unmount();
  }
});

function archiveFixture(language = 'zh', search = '') {
  const shared = structuredClone(universities);
  const department = shared[0].departments[0];
  department.archiveUrl = '/docs/category/ist';
  department.programs[0].archiveUrl = '/docs/category/cs';
  department.programs.push({id: 'ai', name: '知能'}, {id: 'empty', name: '空', archiveUrl: '/docs/category/empty'});
  const catalog = buildCatalog({
    universities: shared, blogPosts: [], siteUrl: 'https://runjp.com',
    external: [
      {title: 'One story', url: 'https://example.test/both', background: {major: '数学专业'}, placements: [
        {scope: 'tokyo/ist/cs', examYear: 2025, season: 'winter', outcome: 'failed'},
        {scope: 'tokyo/ist/cs', examYear: 2025, season: 'summer', outcome: 'passed'},
        {scope: 'tokyo/ist/ai', admissionYear: 2026},
        {scope: 'tokyo/ist/ai', examYear: 2022, season: 'winter', outcome: 'screened_out'},
        {scope: 'tokyo/ist/cs', examYear: 2021, season: 'summer', outcome: 'withdrawn'},
      ]},
      {title: 'Department only', url: 'https://example.test/general', publishedYear: 2024,
        placements: [{scope: 'tokyo/ist', season: 'winter'}]},
    ],
  });
  const loadArchive = sourceLoader({
    ...dependencies({pathname: '/blog', search}),
    '@site/src/data/universities': {universities: shared},
    '@generated/docusaurus-plugin-content-blog/default/experience-catalog.json': catalog,
    '@site/src/context/LanguageContext': {useCurrentLanguage: () => language},
    '@site/src/i18n/useUiText': {useUiText: (namespace) => getUiMessages(namespace, language)},
  });
  const {default: Archive, experienceArchive} = loadArchive(path.join(root, 'src/components/ExperienceCatalog/ArchiveExperiences.jsx'));
  const Directory = loadArchive(path.join(root, 'src/components/ExperienceCatalog/index.jsx')).default;
  return {
    experienceArchive,
    archiveHtml: (archive) => renderToStaticMarkup(React.createElement(Archive, {archive})),
    directoryHtml: () => renderToStaticMarkup(React.createElement(Directory, {catalog})),
  };
}

test('only graduate school pages embed stories and keep the program links and submission scope', () => {
  const {experienceArchive, archiveHtml} = archiveFixture();
  for (const route of ['/docs/category/empty', '/docs/category/cs#experiences', '/docs/category/cs-2025', '/docs/category/tokyo']) {
    assert.equal(experienceArchive(route), undefined);
  }
  const dept = experienceArchive('/kai/docs/category/ist/', '/kai/');
  assert.equal(dept.count, 2);
  const html = archiveHtml(dept);
  const document = parseFragment(html);
  const share = elements(document, node => hasClass(node, 'share'))[0];
  assert.equal(attr(share, 'href'), experienceContributionHref('tokyo/ist'));
  assert.equal(elements(document, node => hasClass(node, 'story')).length, 2);
  assert.equal(elements(document, node => hasClass(node, 'attempt')).length, 6);
  assert.equal(elements(document, node => hasClass(node, 'failed')).length, 3);
  assert.match(html, /Department only/);
  assert.match(html, /href="#exam-catalog"/);
  assert.match(html, /href="\/docs\/category\/cs#exam-catalog"/);
  assert.match(html, /2024（发布年）/);
  assert.match(html, /2026年度/);
  assert.doesNotMatch(html, /<main|文章来源|全部来源|aria-expanded/);
});

test('directory limits each story to three matching records, with one source and optional background', () => {
  const {directoryHtml} = archiveFixture();
  const html = directoryHtml();
  const document = parseFragment(html);
  const stories = elements(document, node => hasClass(node, 'story'));
  assert.deepEqual(stories.map(story => elements(story, n => hasClass(n, 'attempt')).length), [3, 1]);
  assert.equal(elements(document, node => hasClass(node, 'expand') && attr(node, 'aria-expanded') === 'false').length, 1);
  assert.match(html, /展开其余 2 条/);
  assert.match(html, /東京大学 · コンピュータ科学/);
  assert.equal(elements(stories[0], n => n.value === '数学专业').length, 1);
  assert.equal(elements(stories[1], n => n.value === '数学专业').length, 0);
  assert.doesNotMatch(html, /文章来源|全部来源/);
  const filters = elements(document, node => hasClass(node, 'filters'))[0];
  const options = elements(filters, n => n.nodeName === 'option').map(n => attr(n, 'value'));
  assert.deepEqual(options, ['', 'summer', 'winter', '', 'passed', 'failed', 'unknown']);
  const failed = archiveFixture('zh', '?outcome=failed').directoryHtml();
  assert.match(failed, /2022 冬入/);
  assert.match(failed, /2021 夏入/);
  assert.doesNotMatch(failed, /展开其余|Department only/);
  assert.equal(elements(parseFragment(failed), n => hasClass(n, 'failed')).length, 3);
});

test('seasons, outcomes and optional background labels are localized on the archive and directory', () => {
  for (const [language, winter, summer, failed, passed, backgroundLabel] of [
    ['zh', '冬入', '夏入', '未合格', '合格', '考生背景'],
    ['ja', '冬季', '夏季', '不合格', '合格', '受験者の経歴'],
    ['en', 'Winter', 'Summer', 'Failed', 'Passed', 'Applicant background'],
  ]) {
    const {experienceArchive, archiveHtml, directoryHtml} = archiveFixture(language);
    for (const html of [archiveHtml(experienceArchive('/docs/category/ist')), directoryHtml()]) {
      assert.doesNotMatch(html, /undefined/);
      const document = parseFragment(html);
      const bylines = elements(document, node => hasClass(node, 'byline'));
      assert.deepEqual(bylines.map(row => elements(row, n => n.value === backgroundLabel).length), [1, 0]);
      const attempts = elements(document, node => hasClass(node, 'attempt'));
      const texts = attempts.map(attempt => elements(attempt, n => n.nodeName === '#text').map(n => n.value));
      assert.ok(texts.some(row => row.some(t => t.includes(`2025 ${winter}`)) && row.includes(failed)));
      assert.ok(texts.some(row => row.some(t => t.includes(`2025 ${summer}`)) && row.includes(passed)));
    }
  }
});
