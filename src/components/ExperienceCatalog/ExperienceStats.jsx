import React from 'react';
import {useCurrentLanguage} from '@site/src/context/LanguageContext';
import styles from './stats.module.css';

const copy = {
  zh: {
    title: '各入学年度经验篇数', all: '全部',
    multiple: '跨年度的经验在各年度分别计一次', fallback: '入学年度不详时按发布年归类',
    count: (year, n) => `${year}，${n} 篇经验`,
  },
  ja: {
    title: '入学年度別の体験記数', all: '全て',
    multiple: '複数年度の体験記は各年度に1件ずつ集計', fallback: '入学年度が不明の場合は公開年を使用',
    count: (year, n) => `${year}、体験記${n}件`,
  },
  en: {
    title: 'Stories by admission year', all: 'All',
    multiple: 'Each story counts once per relevant year', fallback: 'Publication year used if admission year is unknown',
    count: (year, n) => `${year}, ${n} ${n === 1 ? 'story' : 'stories'}`,
  },
};

export default function ExperienceStats({results, value = '', onChange}) {
  const t = copy[useCurrentLanguage()];
  const counts = new Map();
  let multiple = false;
  let fallback = false;
  // Only matched placements belong to this scope, even for a multi-school story.
  for (const {placements} of results) {
    const years = new Set();
    for (const {year, yearSource} of placements) {
      if (!year) continue;
      years.add(String(year));
      if (yearSource === 'publication') fallback = true;
    }
    if (years.size > 1) multiple = true;
    for (const year of years) counts.set(year, (counts.get(year) || 0) + 1);
  }
  // A second filter can empty the selected year. Keep it available to clear.
  if (value && !counts.has(value)) counts.set(value, 0);
  if (!counts.size) return null;

  const peak = Math.max(1, ...counts.values());
  const years = [...counts.keys()].sort().reverse();
  const notes = [multiple && t.multiple, fallback && t.fallback].filter(Boolean);
  return (
    <div className={styles.stats} role="group" aria-label={t.title}>
      <div className={styles.caption}>
        <span>{t.title}</span>
        {notes.length > 0 && <span className={styles.note}>{notes.join(' · ')}</span>}
      </div>
      <div className={styles.chart} style={{maxWidth: `${(years.length + 1) * 5}rem`}}>
        <button type="button" aria-pressed={!value} aria-label={t.count(t.all, results.length)} onClick={() => onChange('')}>
          <strong>{results.length}</strong>
          <span>{t.all}</span>
        </button>
        {years.map((year) => (
          <button
            key={year}
            type="button"
            aria-label={t.count(year, counts.get(year))}
            aria-pressed={year === value}
            onClick={() => onChange(value === year ? '' : year)}>
            <strong>{counts.get(year)}</strong>
            {years.length > 1 && (
              <span className={styles.bar} aria-hidden="true" style={{height: `${counts.get(year) / peak * 1.4}rem`}} />
            )}
            <span>{year}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
