const {EXPERIENCE_OUTCOMES, outcomeGroup} = require('../../data/experiences/outcomes.cjs');

const PAGE_SIZE = 24;

// Map older links to the visible group without turning an empty filter into "unknown".
function filterOutcome(value) {
  return value === 'unknown' || EXPERIENCE_OUTCOMES.includes(value) ? outcomeGroup(value) : '';
}

function readFilters(search, catalog) {
  const params = new URLSearchParams(search);
  const school = catalog.schools.some((item) => item.id === params.get('school')) ? params.get('school') : '';
  const department = catalog.programs.find((item) => item.departmentId === params.get('department') && (!school || item.school === school));
  const program = catalog.programs.find((item) => item.id === params.get('program')
    && (!school || item.school === school)
    && (!department || item.departmentId === department.departmentId));
  return {
    school: school || department?.school || program?.school || '',
    department: department?.departmentId || '',
    program: program?.id || '',
    year: /^(19|20)\d{2}$/.test(params.get('year') || '') ? params.get('year') : '',
    season: ['summer', 'winter'].includes(params.get('season')) ? params.get('season') : '',
    outcome: filterOutcome(params.get('outcome')),
    q: params.get('q') || '',
    page: Math.max(1, Number.parseInt(params.get('page'), 10) || 1),
  };
}

function filterSearch(filters) {
  const params = new URLSearchParams();
  for (const key of ['school', 'department', 'program', 'year', 'season', 'outcome', 'q', 'page']) {
    const value = key === 'outcome' ? filterOutcome(filters[key]) : filters[key];
    if (value && !(key === 'page' && value === 1)) params.set(key, value);
  }
  const search = params.toString();
  return search ? `?${search}` : '';
}

function normalize(value) {
  return value.normalize('NFKC').toLocaleLowerCase();
}

function indexCatalog(catalog) {
  const programs = new Map(catalog.programs.map((program) => [program.id, program]));
  const schools = new Map(catalog.schools.map((school) => [school.id, school]));
  const scopeLabels = new Map();
  const exactLabels = new Set();
  for (const program of catalog.programs) {
    const school = schools.get(program.school);
    const labels = [
      school.name, ...(school.aliases || []),
      program.department, ...(program.departmentAliases || []),
      program.name, ...(program.aliases || []),
    ].filter(Boolean).map(normalize);
    scopeLabels.set(program.id, labels);
    for (const label of labels) exactLabels.add(label);
  }
  function countStories(key) {
    const counts = new Map();
    for (const entry of catalog.entries) {
      const ids = new Set(entry.placements.map(({scope}) => programs.get(scope)[key]));
      for (const id of ids) {
        if (id) counts.set(id, (counts.get(id) || 0) + 1);
      }
    }
    return counts;
  }
  return {
    programs, schools, scopeLabels, exactLabels,
    schoolCounts: countStories('school'),
    departmentCounts: countStories('departmentId'),
    programCounts: countStories('id'),
  };
}

function tokenMatcher(token, {exactLabels, scopeLabels}) {
  if (token === 'summer' || /^夏[季期]?(入[试試]?|試験|考试)?$/.test(token)) return (p) => p.season === 'summer';
  if (token === 'winter' || /^冬[季期]?(入[试試]?|試験|考试)?$/.test(token)) return (p) => p.season === 'winter';
  // A known label is a scope constraint. 京大 must not match 東京大学,
  // including when the unrelated school is mentioned in the article title.
  if (exactLabels.has(token)) return (p) => scopeLabels.get(p.scope).includes(token);
  return (p, text) => text.includes(token) || scopeLabels.get(p.scope).some((label) => label.includes(token));
}

function filterEntries(catalog, filters, index = indexCatalog(catalog)) {
  const matchers = normalize(filters.q || '').split(/\s+/).filter(Boolean).map((token) => tokenMatcher(token, index));
  const outcome = filterOutcome(filters.outcome);
  return catalog.entries
    .map((entry) => {
      const text = matchers.length ? normalize([
        entry.title, entry.source, ...(entry.authors || []), ...(entry.keywords || []),
      ].join(' ')) : '';
      const placements = entry.placements.filter((placement) => {
        const program = index.programs.get(placement.scope);
        return (!filters.school || program.school === filters.school)
          && (!filters.department || program.departmentId === filters.department)
          && (!filters.program || placement.scope === filters.program)
          && (!filters.year || String(placement.year) === filters.year)
          && (!filters.season || placement.season === filters.season)
          && (!outcome || outcomeGroup(placement.outcome) === outcome)
          && matchers.every((matches) => matches(placement, text));
      });
      return {entry, placements};
    })
    .filter(({placements}) => placements.length > 0)
    .sort((a, b) => (
      Math.max(...b.placements.map((p) => p.year || 0)) - Math.max(...a.placements.map((p) => p.year || 0))
      || (a.entry.kind === 'internal' ? 0 : 1) - (b.entry.kind === 'internal' ? 0 : 1)
      || a.entry.title.localeCompare(b.entry.title, 'zh')
    ));
}

module.exports = {PAGE_SIZE, readFilters, filterSearch, indexCatalog, filterEntries};
