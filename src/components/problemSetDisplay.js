import {PROBLEM_SET_KIND} from '../services/problemSetTypes';

export function problemSetName({kind, title}, t) {
  if (kind === PROBLEM_SET_KIND.LATER) return t.later;
  if (kind === PROBLEM_SET_KIND.MISTAKES) return t.mistakes;
  return title || t.untitled;
}

export const problemSetPath = (id) => `/me?tab=sets&setId=${encodeURIComponent(id)}`;

export function withSetContext(permalink, setId) {
  // Only the local path is used, including during server rendering.
  const url = new URL(permalink, 'https://example.invalid');
  url.searchParams.set('set', setId);
  return `${url.pathname}${url.search}${url.hash}`;
}
