const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { getSchoolTagForUniversity } = require('./tag-taxonomy');
const {buildCatalog} = require('../plugins/experience-blog/catalog.cjs');
const {normalizeBackground} = require('../supabase/functions/content-submissions/background.mjs');
const {canonicalExperienceUrl, externalExperiencePath, readExternalExperiences} = require('../src/data/experiences/external.cjs');
const {universities} = require('../src/data/universities');
const {writeFileAtomicSync} = require('./file-utils');

const PAYLOAD_RE = /<!--\s*kai-submission-payload:([A-Za-z0-9_-]+)\s*-->/;
const SIGNATURE_RE = /<!--\s*kai-submission-signature:([a-f0-9]+)\s*-->/i;

function stableStringify(value) {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => (
      `${JSON.stringify(key)}:${stableStringify(value[key])}`
    )).join(',')}}`;
  }
  return JSON.stringify(value);
}

function base64UrlDecode(value) {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=');
  return Buffer.from(padded, 'base64').toString('utf8');
}

function hmacSha256Hex(secret, input) {
  return crypto.createHmac('sha256', secret).update(input).digest('hex');
}

function extractMarkdownBlock(body, name) {
  const pattern = new RegExp(
    `<!--\\s*kai-submission-${name}:start\\s*-->\\r?\\n`
      + '(?<fence>`{3,}|~{3,})markdown\\r?\\n'
      + '(?<content>[\\s\\S]*?)\\r?\\n'
      + '\\k<fence>\\r?\\n'
      + `<!--\\s*kai-submission-${name}:end\\s*-->`,
  );
  const match = String(body || '').match(pattern);
  if (!match?.groups) {
    throw new Error(`Issue body does not contain a signed ${name} Markdown block.`);
  }
  return match.groups.content;
}

function extractSubmissionFromIssueBody(body) {
  const payloadMatch = String(body || '').match(PAYLOAD_RE);
  const signatureMatch = String(body || '').match(SIGNATURE_RE);
  if (!payloadMatch || !signatureMatch) {
    throw new Error('Issue body does not contain a Kai submission payload and signature.');
  }

  const payload = JSON.parse(base64UrlDecode(payloadMatch[1]));
  if (payload?.version !== 3) {
    throw new Error('Unsupported submission payload version.');
  }
  if (payload.submissionType === 'new_solution') {
    if (
      payload.content?.descriptionMarkdown
      || payload.content?.kaiMarkdown
    ) {
      throw new Error('New-solution Issue payload must not duplicate visible Markdown content.');
    }
    payload.content = {
      descriptionMarkdown: extractMarkdownBlock(body, 'description'),
      kaiMarkdown: extractMarkdownBlock(body, 'kai'),
    };
  }
  if (payload.submissionType === 'experience' && payload.experience?.kind === 'internal') {
    if (payload.experience.markdown) throw new Error('Experience Issue payload must not duplicate visible Markdown content.');
    payload.experience.markdown = extractMarkdownBlock(body, 'experience');
  }
  return {
    payload,
    canonicalPayload: stableStringify(payload),
    signature: signatureMatch[1],
  };
}

function verifySubmissionSignature({ canonicalPayload, signature }, secret) {
  if (!secret) {
    throw new Error('CLA_ATTESTATION_SECRET is required to verify this submission.');
  }
  const expected = hmacSha256Hex(secret, canonicalPayload);
  const expectedBuffer = Buffer.from(expected, 'hex');
  const actualBuffer = Buffer.from(signature, 'hex');
  if (expectedBuffer.length !== actualBuffer.length || !crypto.timingSafeEqual(expectedBuffer, actualBuffer)) {
    throw new Error('Submission signature verification failed.');
  }
}

function rejectDangerousMdx(markdown, fieldName) {
  const lines = String(markdown || '').split(/\r?\n/);
  let fence = null;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      const length = fenceMatch[1].length;
      if (!fence) fence = { marker, length };
      else if (marker === fence.marker && length >= fence.length) fence = null;
      continue;
    }
    if (fence) continue;
    if (/^\s*(import|export)\s/.test(line)) {
      throw new Error(`${fieldName} contains MDX import/export at line ${index + 1}.`);
    }
    if (/<\/?[A-Z][A-Za-z0-9_.:-]*(?:\s[^<>]*?)?\/?>/.test(line)) {
      throw new Error(`${fieldName} contains JSX-like markup at line ${index + 1}.`);
    }
  }
}

function validateSubmissionPayload(payload) {
  if (!payload || payload.version !== 3) throw new Error('Unsupported submission payload version.');
  if (
    payload.submissionType !== 'new_solution'
    && payload.submissionType !== 'correction'
    && payload.submissionType !== 'admission_data'
    && payload.submissionType !== 'experience'
  ) {
    throw new Error('Unsupported submission type.');
  }
  if (!payload.submissionId || !payload.publicAuthor || !payload.cla?.acceptedAt) {
    throw new Error('Submission payload is missing author, id, or CLA data.');
  }

  if (payload.submissionType === 'experience') {
    validateExperiencePayload(payload);
    return;
  }

  if (payload.submissionType === 'admission_data') {
    const admission = payload.admissionData;
    const expectedPath = admission?.entityId
      ? `docs/${admission.entityId}/_admissions.json`
      : '';
    if (
      !admission
      || !admission.entityId
      || admission.sourcePath !== expectedPath
      || !Number.isInteger(admission.admissionYear)
      || admission.admissionYear < 1900
      || admission.admissionYear > 2200
      || !admission.series?.label
      || !admission.series?.degree
      || !admission.series?.period
      || !admission.series?.selection
      || !['official', 'community'].includes(admission.source?.type)
      || !/^https?:\/\//.test(admission.source?.url || '')
      || !admission.source?.title
      || !admission.source?.evidenceLocator
    ) {
      throw new Error('Admission-data payload is missing a valid target, scope, or source.');
    }
    const countFields = ['capacity', 'applicants', 'examinees', 'admitted', 'enrolled'];
    for (const field of countFields) {
      const value = admission.values?.[field];
      if (value !== null && (!Number.isSafeInteger(value) || value < 0)) {
        throw new Error(`Admission-data payload contains an invalid ${field} value.`);
      }
    }
    const ratio = admission.values?.reportedRatio;
    if (ratio !== null && (!Number.isFinite(ratio) || ratio < 0)) {
      throw new Error('Admission-data payload contains an invalid reported ratio.');
    }
    if (ratio !== null && !admission.values?.reportedRatioBasis) {
      throw new Error('Admission-data payload is missing the reported ratio basis.');
    }
    if (!countFields.some((field) => admission.values?.[field] !== null) && ratio === null) {
      throw new Error('Admission-data payload contains no exact values.');
    }
    return;
  }

  rejectDangerousMdx(payload.content?.descriptionMarkdown, 'Description');
  rejectDangerousMdx(payload.content?.kaiMarkdown, 'Kai');
  if (payload.submissionType === 'correction') {
    const correction = payload.correction;
    if (!correction || !/^[a-f0-9]{40}$/.test(correction.baseBlobSha || '')) {
      throw new Error('Correction payload is missing a valid base blob SHA.');
    }
    if (!Array.isArray(correction.changes) || correction.changes.length === 0) {
      throw new Error('Correction payload contains no line changes.');
    }
  }
}

function externalExperienceEntry(story) {
  const background = normalizeBackground(story.background);
  return {
    title: story.title, url: story.url, publishedYear: story.publishedYear,
    ...(background ? {background} : {}), placements: story.placements,
  };
}

function validateExperiencePayload(payload) {
  const story = payload.experience;
  if (!story || !['external', 'internal'].includes(story.kind)
      || typeof story.title !== 'string' || !story.title.trim() || story.title.length > 240
      || !Number.isInteger(story.publishedYear) || story.publishedYear < 1900 || story.publishedYear > 2100
      || !Array.isArray(story.placements) || story.placements.length > 20
      || typeof story.notes !== 'string' || story.notes.length > 2000) {
    throw new Error('Invalid experience submission metadata.');
  }
  if (story.placements.some(p => p?.examYear !== undefined && !['summer', 'winter'].includes(p.season))) {
    throw new Error('Choose an exam season when an exam year is provided.');
  }
  const entry = externalExperienceEntry(story);
  if (story.kind === 'internal') {
    if (story.url || typeof story.markdown !== 'string' || !story.markdown.trim() || story.markdown.length > 50000) throw new Error('Invalid on-site story content.');
    rejectDangerousMdx(story.markdown, 'Story');
    entry.url = 'https://example.org/validated-internal-story';
  } else {
    if (story.markdown || !story.url || /[\s<>]/.test(story.url) || story.url.length > 2000) throw new Error('Invalid external story content or URL.');
    entry.url = canonicalExperienceUrl(story.url);
    if (new URL(entry.url).hostname === 'www.runjp.com') throw new Error('Use an on-site story for this URL.');
  }
  // The same validator used to build the public directory owns canonical scope checks.
  buildCatalog({universities, external: [entry], blogPosts: [], siteUrl: 'https://runjp.com'});
}

function writeExperienceToRepo(repoRoot, payload) {
  const story = payload.experience;
  if (story.kind === 'external') {
    const entries = readExternalExperiences(repoRoot);
    const url = canonicalExperienceUrl(story.url);
    const duplicate = entries.find(entry => canonicalExperienceUrl(entry.url) === url);
    if (duplicate) {
      return {relativePath: externalExperiencePath(duplicate), action: 'conflict', conflict: true, conflictKind: 'duplicate_external_url'};
    }
    const entry = {...externalExperienceEntry(story), url};
    buildCatalog({universities, external: [...entries, entry], blogPosts: [], siteUrl: 'https://runjp.com'});
    const relativePath = externalExperiencePath(entry);
    const absolutePath = ensureWithinRepo(repoRoot, relativePath);
    const updated = [...entries.filter(item => externalExperiencePath(item) === relativePath), entry];
    fs.mkdirSync(path.dirname(absolutePath), {recursive: true});
    const content = `${JSON.stringify(updated, null, 2)}\n`;
    let action = 'create';
    try {
      fs.writeFileSync(absolutePath, content, {encoding: 'utf8', flag: 'wx'});
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      writeFileAtomicSync(absolutePath, content);
      action = 'update';
    }
    return {relativePath, action, conflict: false};
  }
  if (!/^[a-f0-9-]{36}$/i.test(payload.submissionId) || !/^\d{4}-\d{2}-\d{2}T/.test(payload.createdAt)
      || !Number.isFinite(Date.parse(payload.createdAt)) || new Date(payload.createdAt).getUTCFullYear() !== story.publishedYear) {
    throw new Error('Invalid on-site story publication identity.');
  }
  const relativePath = `blog/${payload.createdAt.slice(0, 10)}-experience-${payload.submissionId}.md`;
  const absolutePath = ensureWithinRepo(repoRoot, relativePath);
  const background = normalizeBackground(story.background);
  const markdown = [
    '---', `title: ${yamlString(story.title)}`, `date: ${yamlString(payload.createdAt)}`,
    `authors: [{name: ${yamlString(payload.publicAuthor)}}]`,
    ...(background ? [`background: ${JSON.stringify(background)}`] : []),
    `experience: ${JSON.stringify(story.placements)}`, '---', '', story.markdown.trim(), '',
  ].join('\n');
  fs.mkdirSync(path.dirname(absolutePath), {recursive: true});
  try {
    fs.writeFileSync(absolutePath, markdown, {encoding: 'utf8', flag: 'wx'});
  } catch (error) {
    if (error?.code !== 'EEXIST') throw error;
    return {relativePath, action: 'conflict', conflict: true, conflictKind: 'target_exists'};
  }
  return {relativePath, action: 'create', conflict: false};
}

function normalizePath(input) {
  return String(input || '').replace(/\\/g, '/').replace(/^\/+/, '');
}

function cleanSegment(input, fallback = 'submission') {
  const cleaned = String(input || '')
    .trim()
    .replace(/\.mdx?$/i, '')
    .replace(/[^A-Za-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  return cleaned || fallback;
}

function slugFromTitle(title) {
  return String(title || '').replace(/\s+/g, '');
}

function cleanProgramPath(input) {
  return normalizePath(input)
    .split('/')
    .map((segment) => cleanSegment(segment, ''))
    .filter(Boolean)
    .join('/');
}

function buildNewSolutionPath(payload) {
  const doc = payload.document || {};
  const year = Number(doc.year);
  if (!doc.universityId || !doc.departmentId || !Number.isInteger(year)) {
    throw new Error('New solution payload is missing university, department, or year.');
  }

  const parts = [
    'docs',
    cleanSegment(doc.universityId),
    cleanSegment(doc.departmentId),
  ];
  const programPath = cleanProgramPath(doc.programId);
  if (programPath) parts.push(...programPath.split('/'));
  parts.push(String(year));
  // CJK subjects can disappear during ASCII cleanup, leaving identical dates.
  // Keep explicit slugs, but disambiguate automatically named submissions.
  const automaticSlug = cleanSegment(slugFromTitle(doc.title), '') || 'submission';
  const fileSlug = cleanSegment(doc.fileSlug, '')
    || `${automaticSlug}-${cleanSegment(payload.submissionId).slice(0, 8)}`;
  parts.push(`${fileSlug}.md`);
  return parts.join('/');
}

function yamlString(value) {
  return JSON.stringify(String(value || ''));
}

function formatTags(tags, universityId) {
  const cleanTags = Array.isArray(tags)
    ? tags.map((tag) => String(tag || '').trim()).filter(Boolean)
    : [];
  const schoolTag = getSchoolTagForUniversity(universityId);
  if (schoolTag?.id && !cleanTags.includes(schoolTag.id)) {
    cleanTags.unshift(schoolTag.id);
  }
  if (cleanTags.length === 0) return 'tags: []';
  return `tags:\n${cleanTags.map((tag) => `  - ${tag}`).join('\n')}`;
}

function buildNewSolutionMarkdown(payload) {
  const doc = payload.document || {};
  const content = payload.content || {};
  const title = doc.title || doc.sidebarLabel || 'Untitled submission';
  const sidebarLabel = doc.sidebarLabel || title;
  const description = String(content.descriptionMarkdown || '').trim();
  const kai = String(content.kaiMarkdown || '').trim();
  if (!description && !kai) throw new Error('New solution payload contains no Description or Kai markdown.');

  const sections = [
    '---',
    `sidebar_label: ${yamlString(sidebarLabel)}`,
    formatTags(doc.tags, doc.universityId),
    '---',
    `# ${title}`,
    '',
    '## **Author**',
    payload.publicAuthor,
  ];

  if (description) {
    sections.push('', '## **Description**', description);
  }
  if (kai) {
    sections.push('', '## **Kai**', kai);
  }

  return `${sections.join('\n')}\n`;
}

function targetPathForCorrection(payload) {
  const targetDocId = normalizePath(payload.document?.targetDocId).replace(/^docs\//, '').replace(/\.mdx?$/i, '');
  if (!targetDocId) throw new Error('Correction payload is missing targetDocId.');
  const sourcePath = normalizePath(payload.correction?.sourcePath);
  const sourceDocId = sourcePath.replace(/^docs\//, '').replace(/\.mdx?$/i, '');
  if (sourceDocId !== targetDocId || !/^docs\/[A-Za-z0-9._/-]+\.mdx?$/.test(sourcePath)) {
    throw new Error('Correction source path does not match targetDocId.');
  }
  if (sourcePath.split('/').some((segment) => !segment || segment === '.' || segment === '..')) {
    throw new Error('Correction source path contains an invalid segment.');
  }
  return sourcePath;
}

function gitBlobSha(content) {
  const bytes = Buffer.isBuffer(content) ? content : Buffer.from(String(content), 'utf8');
  const header = Buffer.from(`blob ${bytes.length}\0`, 'utf8');
  return crypto.createHash('sha1').update(Buffer.concat([header, bytes])).digest('hex');
}

function applyLineChanges(existing, changes) {
  const originalLines = String(existing).replace(/\r\n?/g, '\n').split('\n');
  const output = [];
  let cursor = 0;

  for (const change of changes) {
    if (
      !change
      || !Number.isInteger(change.oldStart)
      || change.oldStart < cursor
      || !Array.isArray(change.oldLines)
      || !Array.isArray(change.newLines)
      || !change.oldLines.every((line) => typeof line === 'string')
      || !change.newLines.every((line) => typeof line === 'string')
    ) {
      throw new Error('Correction payload contains an invalid line change.');
    }
    if (change.oldStart > originalLines.length) {
      throw new Error('Correction line change starts outside the source document.');
    }

    output.push(...originalLines.slice(cursor, change.oldStart));
    const actualOldLines = originalLines.slice(change.oldStart, change.oldStart + change.oldLines.length);
    if (
      actualOldLines.length !== change.oldLines.length
      || actualOldLines.some((line, index) => line !== change.oldLines[index])
    ) {
      throw new Error('Correction line change does not match the signed source content.');
    }
    output.push(...change.newLines);
    cursor = change.oldStart + change.oldLines.length;
  }
  output.push(...originalLines.slice(cursor));
  return output.join('\n');
}

function ensureWithinRepo(repoRoot, relativePath) {
  const absolutePath = path.resolve(repoRoot, relativePath);
  const normalizedRoot = path.resolve(repoRoot);
  if (!absolutePath.startsWith(`${normalizedRoot}${path.sep}`)) {
    throw new Error(`Refusing to write outside repository: ${relativePath}`);
  }
  return absolutePath;
}

function writeMissingSolutionCategories(repoRoot, relativePath) {
  const segments = relativePath.split('/').slice(1, -1);
  const university = universities.find((item) => item.id === segments[0]);
  const department = university?.departments.find((item) => item.id === segments[1]);
  const createdPaths = [];

  for (let index = 0; index < segments.length; index += 1) {
    const categorySegments = segments.slice(0, index + 1);
    const categoryPath = `docs/${categorySegments.join('/')}/_category_.json`;
    const absolutePath = ensureWithinRepo(repoRoot, categoryPath);
    const isYear = index === segments.length - 1;
    const knownCategory = index === 0 ? university : index === 1 ? department
      : department?.programs?.find((item) => item.id === categorySegments.slice(2).join('/'));
    const key = categorySegments.join('-');
    const category = {
      label: isYear ? `${segments[index]}年度` : knownCategory?.name || segments[index],
      ...(isYear ? {position: Number(segments[index])} : {}),
      link: {type: 'generated-index', slug: `/category/${key}`},
      key,
    };
    // Exclusive creation preserves all existing labels, ordering, links and aliases.
    try {
      fs.writeFileSync(absolutePath, `${JSON.stringify(category, null, 2)}\n`, {encoding: 'utf8', flag: 'wx'});
      createdPaths.push(categoryPath);
    } catch (error) {
      if (error?.code !== 'EEXIST') throw error;
    }
  }
  return createdPaths;
}

function writeSubmissionToRepo({ repoRoot, payload }) {
  validateSubmissionPayload(payload);
  if (payload.submissionType === 'experience') return writeExperienceToRepo(repoRoot, payload);

  if (payload.submissionType === 'admission_data') {
    return {
      relativePath: payload.admissionData.sourcePath,
      action: 'skip',
      skip: true,
      skipReason: 'admission_data_requires_manual_review',
      conflict: false,
    };
  }

  if (payload.submissionType === 'new_solution') {
    const relativePath = buildNewSolutionPath(payload);
    const absolutePath = ensureWithinRepo(repoRoot, relativePath);
    fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
    try {
      fs.writeFileSync(absolutePath, buildNewSolutionMarkdown(payload), {
        encoding: 'utf8',
        flag: 'wx',
      });
    } catch (error) {
      if (error?.code !== 'EEXIST') throw error;
      return {
        relativePath,
        action: 'conflict',
        conflict: true,
        conflictKind: 'target_exists',
      };
    }
    const categoryPaths = writeMissingSolutionCategories(repoRoot, relativePath);
    return { relativePath, action: 'create', filePaths: [relativePath, ...categoryPaths] };
  }

  const relativePath = targetPathForCorrection(payload);
  const absolutePath = ensureWithinRepo(repoRoot, relativePath);
  let existing;
  try {
    existing = fs.readFileSync(absolutePath, 'utf8');
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
    throw new Error(`Target document does not exist: ${relativePath}`);
  }
  const currentBlobSha = gitBlobSha(Buffer.from(existing, 'utf8'));
  if (payload.correction.conflict || currentBlobSha !== payload.correction.baseBlobSha) {
    return {
      relativePath,
      action: 'conflict',
      conflict: true,
      conflictKind: 'source_changed',
      expectedBlobSha: payload.correction.baseBlobSha,
      currentBlobSha,
    };
  }

  const proposed = applyLineChanges(existing, payload.correction.changes);
  rejectDangerousMdx(proposed, 'Proposed document');
  fs.writeFileSync(absolutePath, proposed, 'utf8');
  return { relativePath, action: 'update', conflict: false };
}

function buildPullRequestBody({ payload, issue, relativePath, filePaths = [relativePath] }) {
  if (payload.submissionType === 'admission_data') {
    throw new Error('Admission-data submissions require manual review and cannot be converted automatically.');
  }
  const kind = payload.submissionType === 'experience'
    ? (payload.experience.kind === 'external' ? '经验贴外链推荐' : '站内原创经验贴')
    : payload.submissionType === 'new_solution' ? '新增题解' : '纠错/补充';
  return [
    `Resolves #${issue.number}.`,
    '',
    `- Type: ${kind}`,
    `- Source issue: ${issue.html_url}`,
    `- File: \`${relativePath}\``,
    ...filePaths.filter((filePath) => filePath !== relativePath)
      .map((filePath) => `- Category metadata: \`${filePath}\``),
    ...(payload.submissionType === 'new_solution'
      ? [
        '- The shared university catalog is regenerated from the document categories.',
        '- Display-math delimiters and surrounding whitespace are normalized after signature verification.',
      ] : []),
    `- Public author: ${payload.publicAuthor}`,
    `- CLA accepted at: ${payload.cla.acceptedAt}`,
    ...(payload.correction ? [`- Base blob: \`${payload.correction.baseBlobSha}\``] : []),
    '',
    'This PR was generated from a signed The Kai Project web submission payload.',
  ].join('\n');
}

module.exports = {
  applyLineChanges,
  buildPullRequestBody,
  extractSubmissionFromIssueBody,
  gitBlobSha,
  stableStringify,
  verifySubmissionSignature,
  writeSubmissionToRepo,
};
