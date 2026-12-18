import React, {useState} from 'react';
import {FiBookOpen, FiGrid} from 'react-icons/fi';
import catalog from '@generated/docusaurus-plugin-content-blog/default/experience-catalog.json';
import {universities} from '@site/src/data/universities';
import {archivePath} from '@site/src/components/SchoolDepartmentCards/model.cjs';
import {useUiText} from '@site/src/i18n/useUiText';
import ExperienceResults from './ExperienceResults';
import {indexCatalog, readFilters} from './model.cjs';
import styles from './styles.module.css';

const index = indexCatalog(catalog);
const archives = new Map();
const defaults = readFilters('', catalog);

// Only graduate schools host stories. Programs and years use the same page template.
for (const {id: school, departments} of universities) {
  for (const department of departments) {
    const id = `${school}/${department.id}`;
    const count = index.departmentCounts.get(id);
    if (department.archiveUrl && count) {
      archives.set(archivePath(department.archiveUrl), {school, department: id, count});
    }
  }
}
export function experienceArchive(permalink, baseUrl) {
  return archives.get(archivePath(permalink, baseUrl));
}

export function ArchiveNavigation({count}) {
  const t = useUiText('blogPage');
  return (
    <nav className={styles.jumps} aria-label={t.pageSections}>
      <a href="#exam-catalog"><FiGrid aria-hidden="true" />{t.examCatalog}</a>
      <a href="#experiences"><FiBookOpen aria-hidden="true" />{t.related}<strong>{count}</strong></a>
    </nav>
  );
}

export default function ArchiveExperiences({archive}) {
  const [selection, setSelection] = useState({});
  const update = (patch) => setSelection(current => ({...current, page: 1, ...patch}));
  const {count, ...scope} = archive;
  const filters = {...defaults, ...selection, ...scope};
  return (
    <ExperienceResults catalog={catalog} index={index} archiveCount={count} filters={filters}
      update={update} reset={() => setSelection({})} />
  );
}
