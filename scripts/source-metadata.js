const path = require('node:path');
const {execFileSync} = require('node:child_process');

const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_REPOSITORY = 'https://github.com/Myyura/the_kai_project';

function getGitValue(args, fallback = '') {
  try {
    return execFileSync('git', args, {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim() || fallback;
  } catch {
    return fallback;
  }
}

function getSourceMetadata() {
  const repository = process.env.GITHUB_REPOSITORY
    ? `https://github.com/${process.env.GITHUB_REPOSITORY}`
    : DEFAULT_REPOSITORY;
  return {
    repository,
    commit: process.env.GITHUB_SHA || getGitValue(['rev-parse', 'HEAD']),
    ref: process.env.GITHUB_REF_NAME || getGitValue(['rev-parse', '--abbrev-ref', 'HEAD'], 'main'),
  };
}

module.exports = {getSourceMetadata};
