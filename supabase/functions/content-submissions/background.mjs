// Shared by the form, Edge Function and repository build. Background belongs to
// the applicant, so it is recorded once regardless of the number of attempts.
export const BACKGROUND_MAX_LENGTH = 40;
const fields = ['school', 'major', 'japanese', 'english'];

/** @typedef {{school?: string, major?: string, japanese?: string, english?: string}} ExperienceBackground */

/**
 * @param {unknown} value
 * @returns {ExperienceBackground | undefined}
 */
export function normalizeBackground(value) {
  if (value == null || (typeof value === 'string' && !value.trim())) return undefined;
  if (typeof value !== 'object' || Array.isArray(value)) throw new Error('invalid background');
  const result = {};
  for (const [key, raw] of Object.entries(value)) {
    if (!fields.includes(key) || typeof raw !== 'string') throw new Error('invalid background field');
    const text = raw.trim();
    if (!text) continue;
    if (text.length > BACKGROUND_MAX_LENGTH || /[\u0000-\u001f\u007f\u2028\u2029]/u.test(text)) {
      throw new Error('invalid background text');
    }
    result[key] = text;
  }
  return Object.keys(result).length ? result : undefined;
}

/** @param {ExperienceBackground} [background] */
export function formatBackground(background = {}) {
  const {school, major, japanese, english} = background;
  const languages = [japanese?.trim(), english?.trim()].filter(Boolean).join(' / ');
  return [school?.trim(), major?.trim(), languages].filter(Boolean).join(' · ');
}
