const fs = require('node:fs');
const path = require('node:path');

// Leave ordering to each consumer: identities, API paths and shard planning
// use different sort keys. Only regular files belong in the archive.
function listMarkdownFiles(directory, {includeIntro = true, caseSensitive = true} = {}) {
  const extension = caseSensitive ? /\.mdx?$/ : /\.mdx?$/i;
  const files = [];
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) visit(file);
      else if (entry.isFile() && extension.test(entry.name) && (includeIntro || entry.name !== 'intro.mdx')) {
        files.push(file);
      }
    }
  }
  visit(directory);
  return files;
}

// Scan top-level fences. Four-space indents are literal code, and shorter
// markers or markers with an info string cannot close an existing fence.
function fencedLineMap(lines) {
  let fence = null;
  return lines.map((line) => {
    const match = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (!match) return Boolean(fence);
    const [, marker, rest] = match;
    if (fence) {
      if (marker.startsWith(fence) && !rest.trim()) fence = null;
    } else if (marker[0] === '~' || !rest.includes('`')) {
      fence = marker;
    }
    return true;
  });
}

module.exports = {listMarkdownFiles, fencedLineMap};
