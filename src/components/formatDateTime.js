import {getLanguageLocale} from '@site/src/context/LanguageContext';

export function formatDateTime(value, language, fallback = '') {
  if (!value) return fallback;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return fallback;
  return date.toLocaleString(getLanguageLocale(language), {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  });
}
