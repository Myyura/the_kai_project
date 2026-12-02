import {buildDiffHunks, createLineDiff, normalizeMarkdown} from '../../supabase/functions/_shared/markdown-diff.ts';

export function buildDiffPreview(originalValue, proposedValue, contextLines = 3) {
  const entries = createLineDiff(originalValue, proposedValue);
  return {
    additions: entries.filter((entry) => entry.type === 'insert').length,
    deletions: entries.filter((entry) => entry.type === 'delete').length,
    hunks: buildDiffHunks(entries, contextLines),
  };
}

export function markdownHasChanges(originalValue, proposedValue) {
  return normalizeMarkdown(originalValue) !== normalizeMarkdown(proposedValue);
}
