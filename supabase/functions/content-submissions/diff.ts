import {buildDiffHunks, createLineDiff, type DiffEntry} from '../_shared/markdown-diff.ts';

export type CorrectionChange = {
  oldStart: number;
  oldLines: string[];
  newLines: string[];
};

function buildLineChanges(entries: DiffEntry[]) {
  const changes: CorrectionChange[] = [];
  let oldCursor = 0;
  let pending: CorrectionChange | null = null;

  const flush = () => {
    if (!pending) return;
    changes.push(pending);
    pending = null;
  };

  for (const entry of entries) {
    if (entry.type === 'context') {
      flush();
      oldCursor += 1;
      continue;
    }
    if (!pending) {
      pending = { oldStart: oldCursor, oldLines: [], newLines: [] };
    }
    if (entry.type === 'delete') {
      pending.oldLines.push(entry.line);
      oldCursor += 1;
    } else {
      pending.newLines.push(entry.line);
    }
  }
  flush();
  return changes;
}

function formatUnifiedDiff(entries: DiffEntry[], sourcePath: string) {
  const hunks = buildDiffHunks(entries);
  if (!hunks.length) return '';
  const output = [`--- a/${sourcePath}`, `+++ b/${sourcePath}`];
  for (const {header, lines} of hunks) {
    output.push(header);
    for (const entry of lines) {
      const prefix = entry.type === 'insert' ? '+' : entry.type === 'delete' ? '-' : ' ';
      output.push(`${prefix}${entry.line}`);
    }
  }
  return output.join('\n');
}

export function buildCorrectionDiff(originalValue: string, proposedValue: string, sourcePath: string) {
  const entries = createLineDiff(originalValue, proposedValue);
  return {
    changes: buildLineChanges(entries),
    correctionDiff: formatUnifiedDiff(entries, sourcePath),
  };
}
