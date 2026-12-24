const assert = require('node:assert/strict');
const test = require('node:test');
const createHookRuntime = require('./helpers/hook-runtime.cjs');

const deferred = () => {
  let resolve, reject;
  const promise = new Promise((done, fail) => {resolve = done; reject = fail;});
  return {promise, resolve, reject};
};
const find = (node, predicate) => {
  if (!node || typeof node !== 'object') return undefined;
  if (Array.isArray(node)) {
    for (const child of node) {const result = find(child, predicate); if (result) return result;}
  } else {
    if (predicate(node)) return node;
    return find(node.props?.children, predicate);
  }
};
const button = (tree, label) => find(tree, node => node.type === 'button' && node.props.children?.includes(label));

function setFixture(mode, extraItems = []) {
  const window = new EventTarget();
  window.clearTimeout = () => {};
  window.setTimeout = () => 1;
  const auth = {isLoggedIn: true, authReady: true, user: {id: 'owner'}};
  const calls = [];
  const delayedRequests = new Map();
  const sets = [{id: 'plan', title: 'Plan', kind: 'custom', item_count: 1, contains_doc: false}];
  let items = [{item_id: 'item', doc_id: 'example', title: 'Example', content_available: true}, ...extraItems];
  const rpc = async (name, params) => {
    calls.push(name);
    const delay = delayedRequests.get(name);
    if (delay) {delayedRequests.delete(name); await delay.promise;}
    if (name === 'get_my_problem_sets') return {data: sets.map(set => ({...set}))};
    if (name === 'get_my_problem_set') return {data: (items.length ? items : [{}]).map(item => ({
      set_id: 'plan', kind: 'custom', set_title: sets[0].title, set_description: sets[0].description, ...item,
    }))};
    if (name === 'update_my_problem_set') {
      sets[0].title = params.p_title.trim();
      sets[0].description = params.p_description;
    }
    if (name === 'create_my_problem_set') {
      sets.push({id: 'created', title: params.p_title, kind: 'custom', item_count: 0, contains_doc: false});
      return {data: 'created'};
    }
    if (name === 'set_doc_problem_set_memberships') {
      for (const set of sets) set.contains_doc = params.p_set_ids.includes(set.id);
    }
    if (name === 'remove_problem_set_items') items = items.filter(item => !params.p_item_ids.includes(item.item_id));
    if (name === 'update_problem_set_item_annotation') {
      items.find(item => item.item_id === params.p_item_id).annotation_markdown = params.p_annotation;
    }
    return {data: null};
  };
  const text = new Proxy({
    defaultDescriptions: {}, statusLabels: {},
    problemCount: n => `${n} problems`, completedCount: n => `${n} complete`, reviewingCount: n => `${n} reviewing`,
    selectItem: title => `Select ${title}`, removeItem: title => `Remove ${title}`,
  }, {get: (target, key) => target[key] || key});
  const dependencies = {
    'react-icons/fa': {}, '@docusaurus/Link': 'a',
    '@docusaurus/router': {useHistory: () => ({}), useLocation: () => ({search: mode === 'detail' ? '?setId=plan' : ''})},
    './useAuth': {useAuth: () => auth}, '@site/src/hooks/useAuth': {useAuth: () => auth},
    './supabaseClient': {getSupabaseClient: () => ({rpc})},
    '@site/src/hooks/useProblemSetsFeature': {useProblemSetsFeature: () => true},
    '@site/src/i18n/useUiText': {useUiText: () => text},
    '@site/src/services/documentMetadata': {getDocumentTitle: (_id, title) => title},
    '@site/src/services/authReturn': {consumeAuthReturnIntent: () => false},
    '@site/src/services/problemSetErrors': {getProblemSetMembershipErrorCode: () => 'failed'},
    '@site/src/components/ProblemSetSharing/SharePanel': () => null,
    '@site/src/components/ProblemSetSharing/ImportPanel': () => null,
    './styles.module.css': {},
  };
  const runtime = createHookRuntime(dependencies, {window, CustomEvent,
    document: {addEventListener() {}, removeEventListener() {}}});
  dependencies['@site/src/hooks/useProblemSets'] = runtime.load('src/hooks/useProblemSets.js');
  dependencies['@site/src/services/problemSetService'] = runtime.load('src/services/problemSetService.js');
  dependencies['@site/src/services/problemSetTypes'] = runtime.load('src/services/problemSetTypes.js');
  if (mode === 'picker') {
    const Picker = runtime.load('src/components/AddToProblemSet/index.jsx').default;
    runtime.mount(() => Picker({docId: 'example'}));
  } else {
    const Content = runtime.load('src/components/ProblemSetsContent/index.jsx').default;
    runtime.mount(() => {const child = Content(); return child.type(child.props);});
  }
  return {runtime, calls, service: dependencies['@site/src/services/problemSetService'], delayNextRequest: (name) => {
    const delay = deferred();
    delayedRequests.set(name, delay);
    return delay;
  }};
}

test('creating and saving picker memberships each refresh the list once and preserve the new selection', async () => {
  const {runtime, calls, delayNextRequest} = setFixture('picker');
  await runtime.flush();
  find(runtime.current, node => node.type === 'button').props.onClick();
  await runtime.flush();
  const firstCheckbox = () => find(runtime.current, node => node.type === 'input' && node.props.type === 'checkbox');
  firstCheckbox().props.onChange();
  find(runtime.current, node => node.type === 'input' && node.props.placeholder === 'quickCreatePlaceholder')
    .props.onChange({target: {value: 'Created plan'}});
  await runtime.flush();
  const reload = delayNextRequest('get_my_problem_sets');
  await button(runtime.current, 'create').props.onClick();
  await runtime.flush();
  assert.equal(calls.filter(name => name === 'get_my_problem_sets').length, 2, 'initial read plus one mutation refresh');
  assert.equal(firstCheckbox().props.disabled, true,
    'membership edits remain disabled until the refreshed list arrives');
  assert.equal(button(runtime.current, 'saveMemberships').props.disabled, true);
  reload.resolve();
  await runtime.flush();
  assert.equal(firstCheckbox().props.checked, true, 'quick-create preserves other unsaved selections');
  const created = find(runtime.current, node => node.type === 'label' && find(node, child => child.type === 'strong' && child.props.children.includes('Created plan')));
  assert.equal(find(created, node => node.type === 'input').props.checked, true);
  await button(runtime.current, 'saveMemberships').props.onClick();
  await runtime.flush();
  assert.equal(calls.filter(name => name === 'get_my_problem_sets').length, 3);
  assert.ok(find(runtime.current, node => node.props?.role === 'status' && node.props.children.includes('saved')));
  runtime.unmount();
});

test('saving an annotation keeps other drafts and any edits made during the request', async () => {
  const {runtime, delayNextRequest} = setFixture('detail', [
    {item_id: 'second', doc_id: 'other', annotation_markdown: 'old', content_available: true},
  ]);
  await runtime.flush();
  const editor = key => find(find(runtime.current, node => node.type === 'article' && node.props.key === key),
    node => node.type === 'textarea').props;
  editor('item').onChange({target: {value: 'first draft'}});
  editor('second').onChange({target: {value: ''}});
  await runtime.flush();
  const saving = delayNextRequest('update_problem_set_item_annotation');
  const saved = button(runtime.current, 'saveAnnotation').props.onClick();
  await runtime.flush();
  editor('item').onChange({target: {value: 'newer draft'}});
  saving.resolve();
  await saved;
  await runtime.flush();
  assert.equal(editor('item').value, 'newer draft');
  assert.equal(editor('second').value, '', 'clearing an annotation is also a pending edit');
  runtime.unmount();
});

test('an annotation stays visible through a slow or failed refresh and yields to later confirmed changes', async () => {
  const {runtime, service, delayNextRequest} = setFixture('detail');
  const editor = () => find(runtime.current, node => node.props?.placeholder === 'annotationPlaceholder').props;
  await runtime.flush();
  editor().onChange({target: {value: 'saved text'}});
  await runtime.flush();
  const reload = delayNextRequest('get_my_problem_set');
  await button(runtime.current, 'saveAnnotation').props.onClick();
  await runtime.flush();
  assert.equal(editor().value, 'saved text');
  reload.reject(new Error('offline'));
  await runtime.flush();
  assert.equal(editor().value, 'saved text');
  await button(runtime.current, 'refresh').props.onClick();
  await runtime.flush();
  assert.equal(editor().value, 'saved text');
  assert.equal(button(runtime.current, 'refresh'), undefined);
  await service.updateProblemSetItemAnnotation('plan', 'item', 'external edit');
  await runtime.flush();
  assert.equal(editor().value, 'external edit');
  runtime.unmount();
});

test('a saved title and description survive a failed refresh without masking newer server data', async () => {
  const {runtime, service, delayNextRequest} = setFixture('detail');
  const heading = () => find(runtime.current, node => node.type === 'h2').props.children[0];
  const title = () => find(runtime.current, node => node.props?.maxLength === 80).props;
  const description = () => find(runtime.current, node => node.props?.maxLength === 2000).props;
  await runtime.flush();
  button(runtime.current, 'edit').props.onClick();
  await runtime.flush();
  title().onChange({target: {value: ' Updated '}});
  description().onChange({target: {value: 'New description'}});
  await runtime.flush();
  const reload = delayNextRequest('get_my_problem_set');
  await button(runtime.current, 'save').props.onClick();
  await runtime.flush();
  assert.equal(heading(), 'Updated');
  reload.reject(new Error('offline'));
  await runtime.flush();
  button(runtime.current, 'edit').props.onClick();
  await runtime.flush();
  assert.equal(title().value, 'Updated');
  assert.equal(description().value, 'New description');
  await button(runtime.current, 'refresh').props.onClick();
  await runtime.flush();
  await service.updateMyProblemSet('plan', {title: 'Other title', description: 'Other description'});
  await runtime.flush();
  assert.equal(heading(), 'Other title');
  assert.equal(description().value, 'Other description');
  runtime.unmount();
});

test('creating a set refreshes the list once, and explicit user refresh still reloads', async () => {
  const {runtime, calls} = setFixture('list');
  await runtime.flush();
  find(runtime.current, node => node.props?.id === 'problem-set-title').props.onChange({target: {value: 'Created plan'}});
  await runtime.flush();
  await find(runtime.current, node => node.type === 'form').props.onSubmit({preventDefault() {}});
  await runtime.flush();
  assert.equal(calls.filter(name => name === 'get_my_problem_sets').length, 2);
  assert.ok(find(runtime.current, node => node.type === 'h3' && node.props.children.includes('Created plan')));
  await find(runtime.current, node => node.props?.['aria-label'] === 'refresh').props.onClick();
  await runtime.flush();
  assert.equal(calls.filter(name => name === 'get_my_problem_sets').length, 3);
  runtime.unmount();
});

test('removing a detail item performs one detail refresh and one summary refresh', async () => {
  const {runtime, calls} = setFixture('detail');
  await runtime.flush();
  await find(runtime.current, node => node.props?.['aria-label'] === 'Remove Example').props.onClick();
  await runtime.flush();
  assert.equal(calls.filter(name => name === 'get_my_problem_set').length, 2);
  assert.equal(calls.filter(name => name === 'get_my_problem_sets').length, 2);
  assert.equal(find(runtime.current, node => node.props?.['aria-label'] === 'Remove Example'), undefined);
  runtime.unmount();
});

const tutorStatus = (progress, notes = false) => ({
  configured: true, consents: {progress, notes, history: false},
});

function tutorFixture() {
  const save = deferred(), reload = deferred();
  let reads = 0;
  const runtime = createHookRuntime({
    'react-icons/fa': {}, './styles.module.css': {},
    '@site/src/context/LanguageContext': {useCurrentLanguage: () => 'en'},
    '@site/src/hooks/useAuth': {useAuth: () => ({isConfigured: true, isLoggedIn: true, authReady: true})},
    '@site/src/services/agentBridgeService': {
      loadAgentBridgeStatus: async () => {
        reads += 1;
        if (reads === 1) return tutorStatus(true);
        if (reads === 2) return reload.promise;
        return tutorStatus(false, true);
      },
      updateAgentConsents: () => save.promise,
    },
  });
  const {AgentTutorContent} = runtime.load('src/components/AgentTutorContent/index.jsx');
  const toggle = key => find(runtime.current, node => node.props?.key === key)?.props;
  const action = label => find(runtime.current, node => node.type === 'button'
    && find(node, child => child.type === 'span' && child.props.children.includes(label)))?.props;
  const alert = () => find(runtime.current, node => node.props?.role === 'alert');
  runtime.mount(AgentTutorContent);
  return {runtime, toggle, action, alert, save, reload, reads: () => reads};
}

test('agent consent saves lock all actions and need no extra read on success', async () => {
  const {runtime, toggle, action, save, reads} = tutorFixture();
  await runtime.flush();
  const saving = toggle('progress').onChange(false);
  await runtime.flush();
  assert.equal(toggle('progress').checked, false);
  assert.equal(toggle('notes').disabled, true);
  assert.equal(action('Create session').disabled, true);
  save.resolve(tutorStatus(false));
  await saving;
  await runtime.flush();
  assert.equal(reads(), 1);
  assert.equal(toggle('progress').checked, false);
  assert.equal(toggle('notes').disabled, false);
  runtime.unmount();
});

test('agent consent rechecks a lost response and keeps the error alongside the committed flags', async () => {
  const {runtime, toggle, action, alert, save, reload, reads} = tutorFixture();
  await runtime.flush();
  const saving = toggle('progress').onChange(false);
  save.reject(new Error('offline'));
  await runtime.flush();
  assert.equal(reads(), 2);
  assert.equal(toggle('notes').disabled, true);
  assert.equal(action('Create session').disabled, true);
  assert.equal(action('Retry').disabled, true);
  reload.resolve(tutorStatus(false, true));
  await saving;
  await runtime.flush();
  assert.equal(toggle('progress').checked, false);
  assert.equal(toggle('notes').checked, true);
  assert.equal(action('Create session').disabled, false);
  assert.match(find(alert(), node => node.type === 'span').props.children[0], /Could not confirm.*offline/);
  runtime.unmount();
});

test('agent consent restores unchanged flags only after a fresh read', async () => {
  const {runtime, toggle, alert, save, reload, reads} = tutorFixture();
  await runtime.flush();
  const saving = toggle('progress').onChange(false);
  save.reject(new Error('not saved'));
  reload.resolve(tutorStatus(true));
  await saving;
  await runtime.flush();
  assert.equal(reads(), 2);
  assert.equal(toggle('progress').checked, true);
  assert.equal(toggle('notes').disabled, false);
  assert.ok(alert());
  runtime.unmount();
});

test('agent consent blocks sessions until a failed reconciliation is explicitly retried', async () => {
  const {runtime, toggle, action, alert, save, reload, reads} = tutorFixture();
  await runtime.flush();
  const saving = toggle('progress').onChange(false);
  save.reject(new Error('lost response'));
  await runtime.flush();
  reload.reject(new Error('offline'));
  await saving;
  await runtime.flush();
  assert.equal(action('Create session'), undefined);
  assert.equal(toggle('progress'), undefined);
  assert.match(find(alert(), node => node.type === 'p').props.children[0], /Could not confirm.*lost response/);
  assert.equal(action('Retry').disabled, false);
  await action('Retry').onClick();
  await runtime.flush();
  assert.equal(reads(), 3);
  assert.equal(toggle('notes').checked, true);
  assert.equal(action('Create session').disabled, false);
  assert.equal(alert(), undefined);
  runtime.unmount();
});

test('agent consent treats incomplete acknowledgements and status snapshots as unconfirmed', async () => {
  const {runtime, toggle, action, alert, save, reload, reads} = tutorFixture();
  await runtime.flush();
  const saving = toggle('progress').onChange(false);
  save.resolve({});
  reload.resolve({configured: true, consents: {progress: true}});
  await saving;
  await runtime.flush();
  assert.equal(reads(), 2);
  assert.ok(alert());
  assert.equal(action('Create session'), undefined);
  assert.equal(action('Retry').disabled, false);
  runtime.unmount();
});

test('annotation and note consumers share only concurrent reads, with retry after failure', async () => {
  let reads = 0;
  let pending = deferred();
  const runtime = createHookRuntime({
    './useAuth': {useAuth: () => ({isLoggedIn: true, user: {id: 'owner'}})},
    '../services/studyDataService': {fetchDocNote: () => {reads += 1; return pending.promise;}},
  }, {window: new EventTarget(), CustomEvent});
  const {useDocNotes} = runtime.load('src/hooks/useNotes.js');
  runtime.mount(() => [useDocNotes('example'), useDocNotes('example')]);
  await runtime.flush();
  assert.equal(reads, 1);
  pending.resolve({content: 'Saved note'});
  await runtime.flush();
  assert.deepEqual(runtime.current.map(note => note.content), ['Saved note', 'Saved note']);
  pending = deferred();
  void runtime.current[0].refresh();
  void runtime.current[1].refresh();
  await runtime.flush();
  assert.equal(reads, 2, 'settled reads are not a permanent cache');
  pending.reject(new Error('offline'));
  await runtime.flush();
  assert.ok(runtime.current.every(note => note.error?.message === 'offline'));
  pending = deferred();
  void runtime.current[0].refresh();
  await runtime.flush();
  assert.equal(reads, 3, 'failed requests release the shared promise');
  pending.resolve({content: 'Retried note'});
  await runtime.flush();
  assert.equal(runtime.current[0].content, 'Retried note');
  runtime.unmount();
});

test('concurrent note reads stay isolated when the account changes', async () => {
  const first = deferred(), second = deferred();
  let userId = 'first';
  let reads = 0;
  const runtime = createHookRuntime({
    './useAuth': {useAuth: () => ({isLoggedIn: true, user: {id: userId}})},
    '../services/studyDataService': {fetchDocNote: () => {reads += 1; return userId === 'first' ? first.promise : second.promise;}},
  }, {window: new EventTarget(), CustomEvent});
  const {useDocNotes} = runtime.load('src/hooks/useNotes.js');
  runtime.mount(() => [useDocNotes('example'), useDocNotes('example')]);
  await runtime.flush();
  userId = 'second'; runtime.render();
  await runtime.flush();
  assert.equal(reads, 2, 'one independent request per account');
  second.resolve({content: 'Second account'});
  await runtime.flush();
  first.resolve({content: 'First account'});
  await runtime.flush();
  assert.deepEqual(runtime.current.map(note => note.content), ['Second account', 'Second account']);
  runtime.unmount();
});

test('note writes invalidate older shared reads without releasing a newer read', async () => {
  const first = deferred(), second = deferred();
  let reads = 0;
  const window = new EventTarget();
  const runtime = createHookRuntime({
    './useAuth': {useAuth: () => ({isLoggedIn: true, user: {id: 'owner'}})},
    '../services/studyDataService': {fetchDocNote: () => (++reads === 1 ? first : second).promise},
  }, {window, CustomEvent});
  const {useDocNotes} = runtime.load('src/hooks/useNotes.js');
  const {emitStudyEvent, NOTES_UPDATED_EVENT} = runtime.load('src/services/studyEvents.js');
  runtime.mount(() => [useDocNotes('example'), useDocNotes('example')]);
  await runtime.flush();
  emitStudyEvent(NOTES_UPDATED_EVENT, {userId: 'owner', docId: 'example', value: {content: 'Saved edit'}});
  await runtime.flush();
  void runtime.current[0].refresh();
  await runtime.flush();
  assert.equal(reads, 2, 'a read after the write cannot reuse the older response');
  first.resolve({content: 'Before edit'});
  await runtime.flush();
  assert.deepEqual(runtime.current.map(note => note.content), ['Saved edit', 'Saved edit']);
  void runtime.current[1].refresh();
  await runtime.flush();
  assert.equal(reads, 2, 'settling the older request leaves the newer shared read intact');
  second.resolve({content: 'Saved edit'});
  await runtime.flush();
  assert.deepEqual(runtime.current.map(note => note.content), ['Saved edit', 'Saved edit']);
  runtime.unmount();
});
