#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const {fencedLineMap, listMarkdownFiles} = require('./markdown-utils');

const REPO_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');
const CANONICAL_HEADING = '## **Description**';

function parseDescriptionHeading(line) {
  if (!/^##\s+/.test(line)) return null;

  let title = line.replace(/^##\s+/, '').trim();
  if (title.startsWith('**') && title.endsWith('**')) {
    title = title.slice(2, -2).trim();
  }
  title = title.normalize('NFKC');

  const match = /^Description(.*)$/i.exec(title);
  if (!match) return null;

  const detail = match[1].trim();
  if (detail && !detail.startsWith('(')) return null;
  return {detail};
}

function languageLabel(detail, fallback) {
  const normalized = detail.toLocaleLowerCase();
  if (normalized.includes('日本語') || normalized.includes('japanese')) {
    return '日本語';
  }
  if (normalized.includes('english')) {
    return normalized.includes('ai translated')
      ? 'English (AI translated)'
      : 'English';
  }
  return fallback;
}

function memorizedLabel(detail) {
  const normalized = detail.toLocaleLowerCase();
  if (!normalized.includes('memorized version')) return null;
  return normalized.includes('english')
    ? 'Memorized version (English)'
    : 'Memorized version';
}

function isLanguageHeading(line) {
  return /^###\s+(?:日本語(?:版)?|English(?: Version)?(?: \(AI translated\))?|Japanese(?: Version)?|中文(?:版)?|题目描述)\s*$/i.test(
    line,
  );
}

function demoteHeadings(lines, inFence, start, end, {keepLanguages = false} = {}) {
  let demote = !keepLanguages;
  for (let index = start; index < end; index += 1) {
    if (inFence[index]) continue;
    const line = lines[index];
    if (keepLanguages && /^###\s+/.test(line)) demote = !isLanguageHeading(line);
    if (!demote) continue;
    if (/^######\s+/.test(line)) {
      throw new Error(`cannot demote level-6 heading on line ${index + 1}`);
    }
    if (/^#{3,5}\s+/.test(line)) lines[index] = `#${line}`;
  }
}

function insertChildHeading(lines, parentIndex, label) {
  if (lines[parentIndex + 1]?.trim() === '') {
    lines.splice(parentIndex + 2, 0, `### ${label}`, '');
    return;
  }
  lines.splice(parentIndex + 1, 0, '', `### ${label}`, '');
}

function normalizeDescriptionSections(source) {
  const lines = source.split(/\r?\n/);
  const newline = source.match(/\r?\n/)?.[0] ?? '\n';
  const inFence = fencedLineMap(lines);
  const descriptions = [];

  lines.forEach((line, index) => {
    if (inFence[index]) return;
    const parsed = parseDescriptionHeading(line);
    if (parsed) descriptions.push({index, ...parsed});
  });

  if (descriptions.length === 0) return source;

  const duplicateIndexes = new Set();
  descriptions.forEach((description, index) => {
    if (index === 0) return;
    const previous = descriptions[index - 1];
    const onlyWhitespaceBetween = lines
      .slice(previous.index + 1, description.index)
      .every((line) => line.trim() === '');
    if (
      description.detail === previous.detail &&
      onlyWhitespaceBetween
    ) {
      duplicateIndexes.add(description.index);
    }
  });

  if (duplicateIndexes.size > 0) {
    return normalizeDescriptionSections(lines.filter((_, index) => !duplicateIndexes.has(index)).join(newline));
  }

  const start = descriptions[0].index + 1;
  const lastHeading = descriptions.at(-1).index;
  const nextHeading = lines.findIndex(
    (line, index) => index > lastHeading && !inFence[index] && /^##\s+/.test(line),
  );
  const end = nextHeading < 0 ? lines.length : nextHeading;

  if (descriptions.length === 1) {
    const description = descriptions[0];
    const childLabel = memorizedLabel(description.detail);
    lines[description.index] = CANONICAL_HEADING;
    if (childLabel) {
      demoteHeadings(lines, inFence, start, end);
      insertChildHeading(lines, description.index, childLabel);
    } else {
      let languages = 0;
      for (let index = start; index < end; index += 1) {
        if (!inFence[index] && isLanguageHeading(lines[index])) languages++;
      }
      if (languages > 1) demoteHeadings(lines, inFence, start, end, {keepLanguages: true});
    }
    return lines.join(newline);
  }

  demoteHeadings(lines, inFence, start, end);

  descriptions.forEach((description, index) => {
    if (index === 0) {
      lines[description.index] = CANONICAL_HEADING;
      return;
    }
    lines[description.index] = `### ${languageLabel(
      description.detail,
      `Version ${index + 1}`,
    )}`;
  });

  insertChildHeading(
    lines,
    descriptions[0].index,
    languageLabel(descriptions[0].detail, '日本語'),
  );

  return lines.join(newline);
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const changedFiles = [];

  for (const filePath of listMarkdownFiles(DOCS_DIR, {caseSensitive: false})) {
    const source = fs.readFileSync(filePath, 'utf8');
    let normalized;
    try {
      normalized = normalizeDescriptionSections(source);
    } catch (error) {
      const relativePath = path.relative(REPO_ROOT, filePath);
      throw new Error(`${relativePath}: ${error.message}`);
    }

    if (normalized === source) continue;
    changedFiles.push(path.relative(REPO_ROOT, filePath));
    if (!checkOnly) {
      fs.writeFileSync(filePath, normalized);
    }
  }

  if (checkOnly && changedFiles.length > 0) {
    console.error('Description section normalization is required:');
    changedFiles.forEach((filePath) => console.error(`  - ${filePath}`));
    process.exit(1);
  }

  const verb = checkOnly ? 'Validated' : 'Normalized';
  console.log(`${verb} Description sections in ${changedFiles.length} file(s).`);
}

if (require.main === module) {
  main();
}

module.exports = {
  normalizeDescriptionSections,
  parseDescriptionHeading,
};
