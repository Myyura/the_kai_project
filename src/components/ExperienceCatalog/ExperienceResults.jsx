import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import {FiArrowUp, FiArrowUpRight, FiBookOpen, FiChevronDown, FiEdit3, FiExternalLink, FiUser} from 'react-icons/fi';
import BrowseSearchField from '@site/src/components/BrowseSearchField';
import BrowseEmptyState from '@site/src/components/BrowseEmptyState';
import {OUTCOME_FILTERS, outcomeGroup} from '@site/src/data/experiences/outcomes.cjs';
import {useUiText} from '@site/src/i18n/useUiText';
import {experienceContributionHref} from '@site/src/utils/contributionRoutes';
import ExperienceStats from './ExperienceStats';
import {PAGE_SIZE, filterEntries, filterSearch} from './model.cjs';
import styles from './styles.module.css';

const DIRECTORY_ATTEMPTS = 3;

function scopeName(scope, t) {
  if (scope.level === 'school') return t.unspecifiedDepartment;
  if (scope.level === 'department') return t.unspecifiedProgram;
  return scope.name;
}

function attemptDate({year, yearSource, examYear, season}, t, submission) {
  const yearText = yearSource === 'publication' ? t.publishedYear(year) : year ? t.admissionYear(year) : t.yearUnknown;
  const examText = season ? [examYear, submission[season]].filter(Boolean).join(' ') : examYear ? t.examYear(examYear) : '';
  return [examText, yearText].filter(Boolean).join(' · ');
}

function Placement({placement, index, filters, archive, date}) {
  const t = useUiText('blogPage');
  const program = index.programs.get(placement.scope);
  const school = index.schools.get(program.school);
  const name = program.level === 'department' ? `${program.department} · ${t.unspecifiedProgram}` : scopeName(program, t);
  const label = archive ? name : `${school.name} · ${name}`;
  const outcome = outcomeGroup(placement.outcome);
  return (
    <div className={styles.attempt}>
      <div>
        {program.archiveUrl ? (
          <Link className={styles.program} to={`${program.archiveUrl}#exam-catalog`} title={t.examCatalog}>
            {label} <FiArrowUpRight aria-hidden="true" />
          </Link>
        ) : filters.program === program.id ? <span>{label}</span> : (
          <Link className={styles.program} to={'/blog' + filterSearch({program: program.id})}>{label}</Link>
        )}
        {date && <div className={styles.dates} title={t.sortNote}>{date}</div>}
      </div>
      <span className={`${styles.outcome} ${styles[outcome]}`}>{t.outcomes[outcome]}</span>
    </div>
  );
}

function Story({result: {entry, placements}, index, filters, archive}) {
  const t = useUiText('blogPage');
  const submission = useUiText('experienceSubmission');
  const [expanded, setExpanded] = useState(false);
  const internal = entry.kind === 'internal';
  // Keep retakes distinguishable. A shared date only needs to appear once.
  const dates = placements.map(p => attemptDate(p, t, submission));
  const sharedDate = !archive && dates.every(date => date === dates[0]);
  const extra = archive ? 0 : Math.max(0, placements.length - DIRECTORY_ATTEMPTS);
  const visible = extra && !expanded ? placements.slice(0, DIRECTORY_ATTEMPTS) : placements;
  return (
    <li className={styles.story}>
      <div>
        <h3>{internal ? <Link to={entry.url}>{entry.title}</Link> : <a href={entry.url}>{entry.title}</a>}</h3>
        <div className={styles.byline}>
          <span>
            {internal ? <><FiBookOpen aria-hidden="true" />{t.internal}</> : <><FiExternalLink aria-hidden="true" />{entry.source}</>}
            {entry.authors?.length > 0 && ` · ${entry.authors.join(' · ')}`}
          </span>
          {entry.background && <span><FiUser role="img" title={t.candidateBackground} />{entry.background}</span>}
        </div>
        {sharedDate && <div className={styles.dates} title={t.sortNote}>{dates[0]}</div>}
      </div>
      <div>
        {visible.map((placement, i) => (
          <Placement key={i} placement={placement} index={index} filters={filters} archive={archive}
            date={sharedDate ? '' : dates[i]} />
        ))}
        {extra > 0 && (
          <button type="button" className={styles.expand} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? t.collapseAttempts : t.moreAttempts(extra)} <FiChevronDown aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  );
}

function ExperienceFilters({filters, update, schoolPrograms, departments, programCounts, allYears}) {
  const t = useUiText('blogPage');
  const submission = useUiText('experienceSubmission');
  return (
    <>
      {schoolPrograms.length > (filters.department ? 1 : 0) && (
        <label className={`${styles.selectField} ${styles.programField}`}>
          <span>{filters.department ? submission.program : t.chooseProgram}</span>
          <select value={filters.program} onChange={(event) => update({program: event.target.value, year: ''})}>
            <option value="">{t.allPrograms}</option>
            {departments.map((department) => (
              <optgroup key={department || ''} label={department || t.unspecifiedDepartment}>
                {schoolPrograms.filter((program) => program.department === department).map((program) => (
                  <option key={program.id} value={program.id}>{scopeName(program, t)} · {t.postsUnit(programCounts.get(program.id) || 0)}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      )}
      <div className={styles.filters}>
        <div className={styles.searchField}>
          <label htmlFor="experience-query">{t.filterLabel}</label>
          <BrowseSearchField id="experience-query" value={filters.q} onChange={(q) => update({q}, true)}
            label={t.filterLabel} placeholder={filters.program ? t.programPlaceholder : t.filterPlaceholder} resultsId="experience-results" />
        </div>
        <label className={styles.selectField}>
          <span>{submission.season}</span>
          <select value={filters.season} onChange={(event) => update({season: event.target.value})}>
            <option value="">{t.allSeasons}</option>
            {['summer', 'winter'].map((key) => <option key={key} value={key}>{submission[key]}</option>)}
          </select>
        </label>
        <label className={styles.selectField}>
          <span>{t.outcome}</span>
          <select value={filters.outcome} onChange={(event) => update({outcome: event.target.value})}>
            <option value="">{t.allOutcomes}</option>
            {OUTCOME_FILTERS.map((key) => <option key={key} value={key}>{t.outcomes[key]}</option>)}
          </select>
        </label>
      </div>
      <ExperienceStats results={allYears} value={filters.year} onChange={(year) => update({year})} />
    </>
  );
}

export default function ExperienceResults({catalog, index, filters, update, reset, archiveCount}) {
  const t = useUiText('blogPage');
  const submission = useUiText('experienceSubmission');
  const {schools, programs, programCounts} = index;
  const archive = archiveCount !== undefined;
  const selectedProgram = programs.get(filters.program);
  const schoolPrograms = catalog.programs.filter((program) => program.school === filters.school
    && (!filters.department || program.departmentId === filters.department));
  const departments = [...new Set(schoolPrograms.map((program) => program.department))];
  const heading = selectedProgram ? scopeName(selectedProgram, t)
    : filters.department ? departments[0] : schools.get(filters.school)?.name || t.allStories;
  const allYears = filterEntries(catalog, {...filters, year: ''}, index);
  const results = filters.year ? filterEntries(catalog, filters, index) : allYears;
  const pageSize = archive ? 6 : PAGE_SIZE;
  const pages = Math.max(1, Math.ceil(results.length / pageSize));
  const page = Math.min(filters.page, pages);
  const visible = results.slice((page - 1) * pageSize, page * pageSize);
  const changePage = (page) => {
    update({page});
    document.getElementById('experience-results')?.scrollIntoView({block: 'start'});
  };
  const filtered = filters.q || filters.year || filters.outcome || filters.season
    || filters.program || (!archive && filters.school);

  return (
    <section id="experiences" className={`${styles.results} ${archive ? styles.archive : styles.directory}`} aria-labelledby="experience-results-heading">
      {archive && (
        <a href="#exam-catalog" className={styles.backToExams}>
          <FiArrowUp aria-hidden="true" />
          {schools.get(filters.school).name} · {departments[0]} · {t.examCatalog}
        </a>
      )}
      <div className={styles.resultsHeading}>
        <div>
          {!archive && selectedProgram && <p>{selectedProgram.department}</p>}
          <h2 id="experience-results-heading">{archive ? t.related : heading}</h2>
        </div>
        <span role="status" aria-live="polite" aria-atomic="true">{t.postsUnit(results.length)}</span>
        {archive && (
          <Link className={styles.share} to={experienceContributionHref(filters.program || filters.department)}>
            <FiEdit3 aria-hidden="true" />{submission.title}
          </Link>
        )}
      </div>
      {archiveCount !== 1 && (
        <ExperienceFilters filters={filters} update={update}
          schoolPrograms={schoolPrograms} departments={departments} programCounts={programCounts}
          allYears={allYears} />
      )}
      <div id="experience-results" className={styles.resultBody}>
        {results.length ? (
          <>
            <div className={styles.note}>
              <span>{t.outcomeNote}</span>
              {filtered && <button type="button" onClick={reset}>{t.reset}</button>}
            </div>
            <div className={styles.columns} aria-hidden="true">
              <span>{t.original}</span>
              {archive ? (
                <div><span>{t.programDate}</span><span>{t.outcome}</span></div>
              ) : <span>{t.programOutcomes}</span>}
            </div>
            <ul key={filterSearch(filters)} className={styles.list} role="list">
              {visible.map(result => (
                <Story key={result.entry.url} result={result} index={index} filters={filters} archive={archive} />
              ))}
            </ul>
          </>
        ) : <BrowseEmptyState message={t.noResults} onReset={reset} resetLabel={t.reset} focusTargetId="experience-query" />}
      </div>
      {pages > 1 && (
        <nav className={styles.pagination} aria-label={t.pagination}>
          <button type="button" disabled={page === 1} onClick={() => changePage(page - 1)}>{t.previous}</button>
          <span>{t.pageLabel(page, pages)}</span>
          <button type="button" disabled={page === pages} onClick={() => changePage(page + 1)}>{t.next}</button>
        </nav>
      )}
    </section>
  );
}
