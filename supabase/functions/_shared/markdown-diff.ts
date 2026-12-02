export type DiffEntry = {
  type: 'context' | 'delete' | 'insert';
  line: string;
  oldLine: number | null;
  newLine: number | null;
};

export function normalizeMarkdown(value: string) {
  return String(value || '').replace(/\r\n?/g, '\n');
}

export function createLineDiff(originalValue: string, proposedValue: string) {
  const original = normalizeMarkdown(originalValue).split('\n');
  const proposed = normalizeMarkdown(proposedValue).split('\n');
  const table = Array.from(
    { length: original.length + 1 },
    () => new Uint32Array(proposed.length + 1),
  );

  for (let oldIndex = original.length - 1; oldIndex >= 0; oldIndex -= 1) {
    for (let newIndex = proposed.length - 1; newIndex >= 0; newIndex -= 1) {
      table[oldIndex][newIndex] = original[oldIndex] === proposed[newIndex]
        ? table[oldIndex + 1][newIndex + 1] + 1
        : Math.max(table[oldIndex + 1][newIndex], table[oldIndex][newIndex + 1]);
    }
  }

  const entries: DiffEntry[] = [];
  let oldIndex = 0;
  let newIndex = 0;
  while (oldIndex < original.length && newIndex < proposed.length) {
    if (original[oldIndex] === proposed[newIndex]) {
      entries.push({ type: 'context', line: original[oldIndex], oldLine: oldIndex + 1, newLine: newIndex + 1 });
      oldIndex += 1;
      newIndex += 1;
    } else if (table[oldIndex + 1][newIndex] >= table[oldIndex][newIndex + 1]) {
      entries.push({ type: 'delete', line: original[oldIndex], oldLine: oldIndex + 1, newLine: null });
      oldIndex += 1;
    } else {
      entries.push({ type: 'insert', line: proposed[newIndex], oldLine: null, newLine: newIndex + 1 });
      newIndex += 1;
    }
  }
  while (oldIndex < original.length) {
    entries.push({ type: 'delete', line: original[oldIndex], oldLine: oldIndex + 1, newLine: null });
    oldIndex += 1;
  }
  while (newIndex < proposed.length) {
    entries.push({ type: 'insert', line: proposed[newIndex], oldLine: null, newLine: newIndex + 1 });
    newIndex += 1;
  }

  return entries;
}

export function buildDiffHunks(entries: DiffEntry[], contextLines = 3) {
  const ranges: Array<{start: number; end: number}> = [];
  for (const [index, entry] of entries.entries()) {
    if (entry.type === 'context') continue;
    const start = Math.max(0, index - contextLines);
    const end = Math.min(entries.length, index + contextLines + 1);
    const previous = ranges[ranges.length - 1];
    if (previous && start <= previous.end) {
      previous.end = Math.max(previous.end, end);
    } else {
      ranges.push({ start, end });
    }
  }

  return ranges.map(({ start, end }) => {
    const before = entries.slice(0, start);
    const lines = entries.slice(start, end);
    const oldBefore = before.filter((entry) => entry.type !== 'insert').length;
    const newBefore = before.filter((entry) => entry.type !== 'delete').length;
    const oldCount = lines.filter((entry) => entry.type !== 'insert').length;
    const newCount = lines.filter((entry) => entry.type !== 'delete').length;
    const oldStart = oldCount === 0 ? oldBefore : oldBefore + 1;
    const newStart = newCount === 0 ? newBefore : newBefore + 1;

    return {
      header: `@@ -${oldStart},${oldCount} +${newStart},${newCount} @@`,
      lines,
    };
  });
}
