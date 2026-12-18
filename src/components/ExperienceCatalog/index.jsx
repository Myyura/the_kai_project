import React, {useMemo} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {FiArrowRight} from 'react-icons/fi';
import ExperienceResults from './ExperienceResults';
import {useUiText} from '@site/src/i18n/useUiText';
import {readFilters, filterSearch, indexCatalog} from './model.cjs';
import styles from './styles.module.css';
import {experienceContributionHref} from '@site/src/utils/contributionRoutes';

export default function ExperienceCatalog({catalog}) {
  const t = useUiText('blogPage');
  const experienceText = useUiText('experienceSubmission');
  const location = useLocation();
  const history = useHistory();
  const isBrowser = useIsBrowser();
  const search = isBrowser ? location.search : '';
  const filters = readFilters(search, catalog);
  const index = useMemo(() => indexCatalog(catalog), [catalog]);
  const {schoolCounts} = index;
  const update = (patch, replace = false) => {
    const search = filterSearch({...filters, page: 1, ...patch});
    history[replace ? 'replace' : 'push']({...location, search, hash: ''});
  };
  const reset = () => history.push({...location, search: '', hash: ''});
  const schoolLink = (school) => filterSearch({...filters, school, department: '', program: '', year: '', page: 1});

  return (
    <Layout title={t.title} description={t.subtitle}>
      <div className="container margin-vert--lg">
        <div className="row">
          <main className={`col col--10 col--offset-1 ${styles.page}`}>
            <header className={styles.hero}>
              <span>Community Stories</span>
              <h1>{t.title}</h1>
              <p>{t.subtitle}</p>
            </header>

            <div className={styles.overview}>
              <div className={styles.stats} aria-label={t.overview}>
                <div><strong>{catalog.schools.length}</strong><span>{t.schools}</span></div>
                <div><strong>{catalog.programs.filter((scope) => scope.level === 'program').length}</strong><span>{t.programs}</span></div>
                <div><strong>{catalog.entries.length}</strong><span>{t.stories}</span></div>
              </div>
              <Link className={styles.submitLink} to={experienceContributionHref(filters.program || filters.department || filters.school)}>
                {experienceText.title}<FiArrowRight aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.workspace}>
              <aside className={styles.sidebar}>
                <nav className={styles.schools} aria-label={t.chooseSchool}>
                  <h2 className={styles.navigationTitle}>{t.chooseSchool}</h2>
                  <Link to={location.pathname + schoolLink('')} className={`${styles.school} ${!filters.school ? styles.active : ''}`} aria-current={!filters.school ? 'true' : undefined}>
                    <span>{t.allSchools}</span><span className={styles.schoolCount}>{catalog.entries.length}</span>
                  </Link>
                  {catalog.schools.map((school) => (
                    <Link key={school.id} to={location.pathname + schoolLink(school.id)} className={`${styles.school} ${filters.school === school.id ? styles.active : ''}`} aria-current={filters.school === school.id ? 'true' : undefined}>
                      <span>{school.name}</span><span className={styles.schoolCount}>{schoolCounts.get(school.id) || 0}</span>
                    </Link>
                  ))}
                </nav>
                <label className={`${styles.selectField} ${styles.mobileSchool}`}>
                  <span>{t.chooseSchool}</span>
                  <select value={filters.school} onChange={(event) => history.push({...location, search: schoolLink(event.target.value), hash: ''})}>
                    <option value="">{t.allSchools}</option>
                    {catalog.schools.map((school) => <option key={school.id} value={school.id}>{school.name}</option>)}
                  </select>
                </label>
              </aside>

              <ExperienceResults catalog={catalog} index={index} filters={filters} update={update} reset={reset} />
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
}
