/**
 * Markdown → HTML using markdown-it + KaTeX for math rendering
 * Supports: headers, nested lists, tables, blockquotes, fenced code,
 *           strikethrough, links, images, inline/block math
 */

import MarkdownIt from 'markdown-it';
import {drawSmiles, getDocumentColorMode} from '@site/src/components/Chemistry/smilesRenderer';

const MAX_SMILES_PER_CONTAINER = 24;

// ─── URL 安全校验（防止 javascript: 等 XSS 协议） ──────────────
const SAFE_PROTOCOLS = /^(?:https?|mailto|tel|ftp):/i;
const DATA_IMAGE = /^data:image\/(?:png|jpe?g|gif|webp);base64,[a-z0-9+/]+=*$/i;

function sanitizeUrl(url) {
  const s = (url || '').trim();
  if (!s) return null;
  if (!s.includes(':') || s.startsWith('/') || s.startsWith('.') || s.startsWith('#')) return s;
  if (SAFE_PROTOCOLS.test(s) || DATA_IMAGE.test(s)) return s;
  return null; // 拒绝 javascript:, vbscript:, data:text/html 等危险协议
}

// ─── markdown-it 实例 ────────────────────────────────────────
const md = new MarkdownIt({
  html: false,        // 禁止用户输入原始 HTML（XSS 防护）
  linkify: true,      // 自动将纯 URL 转为链接
  typographer: false,
  breaks: true,       // 单换行 → <br>（与原行为一致）
});

// 链接：加 target="_blank" + rel，并清理 URL
const _origLinkOpen = md.renderer.rules.link_open
  || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const hrefIdx = token.attrIndex('href');
  if (hrefIdx >= 0) {
    const safe = sanitizeUrl(token.attrs[hrefIdx][1]);
    token.attrs[hrefIdx][1] = safe !== null ? safe : '#';
  }
  token.attrSet('target', '_blank');
  token.attrSet('rel', 'noopener noreferrer');
  return _origLinkOpen(tokens, idx, options, env, self);
};

// 图片：清理 src，限制最大宽度
md.renderer.rules.image = (tokens, idx) => {
  const token = tokens[idx];
  const srcIdx = token.attrIndex('src');
  const rawSrc = srcIdx >= 0 ? token.attrs[srcIdx][1] : '';
  const safeSrc = sanitizeUrl(rawSrc);
  const alt = token.children
    ? token.children.reduce((acc, t) => acc + (t.content || ''), '')
    : '';
  const escapedSrc = safeSrc ? md.utils.escapeHtml(safeSrc) : '';
  const escapedAlt = md.utils.escapeHtml(alt);
  return `<img src="${escapedSrc}" alt="${escapedAlt}" style="max-width:100%"/>`;
};

// 代码块：保持原有 CSS 类名
md.renderer.rules.fence = (tokens, idx) => {
  const token = tokens[idx];
  const info = token.info ? token.info.trim() : '';
  const language = info.split(/\s+/, 1)[0].toLowerCase();

  if (language === 'smiles') {
    const smiles = token.content.trim();
    const encodedSmiles = encodeURIComponent(smiles);
    const escapedSmiles = md.utils.escapeHtml(smiles);
    const ariaLabel = md.utils.escapeHtml(`Chemical structure: ${smiles}`);
    return [
      `<figure class="note-smiles-figure" data-smiles="${encodedSmiles}" data-smiles-state="loading">`,
      '<div class="note-smiles-surface">',
      `<svg class="note-smiles-structure" role="img" aria-label="${ariaLabel}"></svg>`,
      '<span class="note-smiles-status" role="status">Rendering structure…</span>',
      '</div>',
      `<figcaption class="note-smiles-caption"><code>${escapedSmiles}</code></figcaption>`,
      '</figure>\n',
    ].join('');
  }

  const lang = token.info ? ` class="language-${md.utils.escapeHtml(token.info.trim())}"` : '';
  const code = md.utils.escapeHtml(token.content.trimEnd());
  return `<pre class="note-code-block"><code${lang}>${code}</code></pre>\n`;
};

md.renderer.rules.code_block = md.renderer.rules.fence;

// 行内代码：保持原有 CSS 类名
md.renderer.rules.code_inline = (tokens, idx) => {
  const code = md.utils.escapeHtml(tokens[idx].content);
  return `<code class="note-inline-code">${code}</code>`;
};

// Parse formulas as Markdown tokens. Code, link destinations and escaped
// delimiters stay under markdown-it's own rules, even next to a real formula.
const delimiters = new Map([['$', '$'], ['$$', '$$'], ['\\(', '\\)'], ['\\[', '\\]']]);

function mathEnd(source, start, limit, close) {
  for (let pos = start; pos <= limit - close.length; pos++) {
    if (close === '$' && source.startsWith('$$', pos)) return -1;
    if (source.startsWith(close, pos)) return pos;
    if (source[pos] === '\n' && close === '$') return -1;
    if (source[pos] === '\\') pos++;
  }
  return -1;
}

// Tables split cells before inline rules run. Protect pipes only within
// formulas, then restore token text (including code) before inline parsing.
// markdown-it normalizes input NULs to U+FFFD before this pass.
md.core.ruler.before('block', 'note_math_pipes', (state) => {
  if (!state.src.includes('|') || !state.src.includes('-')) return;
  state.src = state.src.replace(/^.*\|.*$/gm, (line) => {
    const starts = /\\.|\${1,2}/g;
    let start;
    let output = '';
    let cursor = 0;
    while ((start = starts.exec(line))) {
      const close = delimiters.get(start[0]);
      if (!close) continue;
      const end = mathEnd(line, starts.lastIndex, line.length, close);
      if (end < 0) continue;
      output += line.slice(cursor, start.index);
      cursor = end + close.length;
      output += line.slice(start.index, cursor).replaceAll('|', '\0');
      starts.lastIndex = cursor;
    }
    return output + line.slice(cursor);
  });
});

md.core.ruler.after('block', 'note_math_restore', (state) => {
  if (!state.src.includes('\0')) return;
  for (const token of state.tokens) {
    token.content = token.content.replaceAll('\0', '|');
    token.info = token.info.replaceAll('\0', '|');
  }
});

md.inline.ruler.before('escape', 'note_math', (state, silent) => {
  const {src, pos, posMax} = state;
  if (src[pos] !== '$' && src[pos] !== '\\') return false;
  const open = src[pos] === '$' && src[pos + 1] !== '$' ? '$' : src.slice(pos, pos + 2);
  const close = delimiters.get(open);
  if (!close) return false;
  const start = pos + open.length;
  const end = mathEnd(src, start, posMax, close);
  if (end <= start) return false;
  if (!silent) {
    const token = state.push('note_math', 'span', 0);
    token.markup = open;
    token.content = src.slice(start, end);
  }
  state.pos = end + close.length;
  return true;
});

// Keep multiline display math together across blank lines and Markdown lists.
md.block.ruler.before('fence', 'note_math', (state, line, endLine, silent) => {
  const start = state.bMarks[line] + state.tShift[line];
  const open = state.src.slice(start, start + 2);
  if (open !== '$$' && open !== '\\[') return false;
  const close = delimiters.get(open);
  const end = mathEnd(state.src, start + 2, state.eMarks[endLine - 1], close);
  if (end < 0) return false;
  let last = line;
  while (state.eMarks[last] < end + 2) last++;
  if (state.src.slice(end + 2, state.eMarks[last]).trim()) return false;
  if (silent) return true;
  const token = state.push('note_math', 'div', 0);
  token.markup = open;
  token.map = [line, last + 1];
  token.content = state.getLines(line, last + 1, state.blkIndent, false).trim().slice(2, -2);
  state.line = last + 1;
  return true;
}, {alt: ['paragraph']});

md.renderer.rules.note_math = (tokens, idx) => {
  const {markup, tag, content} = tokens[idx];
  const display = markup === '$$' || markup === '\\[';
  const name = display ? 'note-math-display' : 'note-math-inline';
  const math = encodeURIComponent(display ? content.trim() : content);
  const style = display && tag === 'span' ? ' style="display:block"' : '';
  return `<${tag} class="${name}"${style} data-math="${math}"></${tag}>`;
};

export function markdownToHtml(text) {
  return text ? md.render(text) : '';
}

// ─── KaTeX + mhchem 动态加载 ────────────────────────────────
let katexPromise = null;

function loadKaTeX() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('KaTeX is only loaded in the browser.'));
  }
  if (katexPromise) return katexPromise;

  katexPromise = Promise.all([
    import('katex'),
    import('katex/contrib/mhchem'),
  ]).then(([katexModule]) => katexModule.default || katexModule)
    .catch((error) => {
      katexPromise = null;
      throw error;
    });

  return katexPromise;
}

/**
 * 渲染容器内所有 data-math 元素
 * @param {HTMLElement} container
 */
export async function renderMathInContainer(container) {
  if (!container) return;
  const mathElements = container.querySelectorAll('[data-math]');
  if (mathElements.length === 0) return;

  const katex = await loadKaTeX().catch(() => null);
  mathElements.forEach((el) => {
    let math = el.getAttribute('data-math');
    try {
      math = decodeURIComponent(math);
      if (!katex) {
        el.textContent = displaySource(el, math);
        return;
      }
      katex.render(math, el, {
        displayMode: el.classList.contains('note-math-display'),
        throwOnError: false,
        strict: false,
        trust: false,
        maxSize: 20,
        maxExpand: 1000,
      });
    } catch {
      el.textContent = math;
    }
  });
}

/**
 * 渲染容器内由 ```smiles fenced block 生成的结构式占位符。
 * @param {HTMLElement} container
 * @param {'light'|'dark'} [theme]
 */
export async function renderSmilesInContainer(container, theme = getDocumentColorMode()) {
  if (!container) return;
  const figures = Array.from(container.querySelectorAll('[data-smiles]'));
  if (figures.length === 0) return;

  const renderable = figures.slice(0, MAX_SMILES_PER_CONTAINER);
  figures.slice(MAX_SMILES_PER_CONTAINER).forEach((figure) => {
    figure.dataset.smilesState = 'error';
    const status = figure.querySelector('.note-smiles-status');
    if (status) status.textContent = 'Too many SMILES structures in one preview.';
  });

  await Promise.all(renderable.map(async (figure) => {
    const svg = figure.querySelector('.note-smiles-structure');
    const status = figure.querySelector('.note-smiles-status');
    figure.setAttribute('aria-busy', 'true');

    try {
      const smiles = decodeURIComponent(figure.getAttribute('data-smiles') || '');
      const result = await drawSmiles(svg, smiles, theme, {
        isCurrent: () => figure.isConnected && container.contains(figure),
      });
      if (!result) return;
      figure.dataset.smilesState = 'ready';
      figure.removeAttribute('aria-busy');
      if (status) status.hidden = true;
    } catch {
      figure.dataset.smilesState = 'error';
      figure.removeAttribute('aria-busy');
      if (status) {
        status.hidden = false;
        status.setAttribute('role', 'alert');
        status.textContent = 'Unable to render this SMILES structure.';
      }
    }
  }));
}

function displaySource(el, math) {
  return el.classList.contains('note-math-display') ? `$$${math}$$` : `$${math}$`;
}
