// These expressions only process KaTeX's serialized span tags, never TeX input.
const SPAN = /<span\b(?:[^>"']|"[^"]*"|'[^']*')*>/g;
const STYLE = / style="([^"]*)"/;
const CLASS = / class="([^"]*)"/;

// KaTeX uses these tokens to resolve atom types and insert spacing nodes in
// buildHTML. Only discard them after renderToString has finished that work.
const SPACING_CLASSES = new Set([
  'mord', 'mbin', 'mrel', 'mpunct', 'mopen', 'mclose', 'mop', 'minner', 'mtight',
]);

export function visitMathStyles(html, visit) {
  for (const match of html.matchAll(SPAN)) {
    const style = STYLE.exec(match[0]);
    if (style && CLASS.test(match[0])) visit(style[1]);
  }
}

/** Unknown styles retain their inline declarations, including newly edited TeX. */
export function compactMathStyles(html, styles) {
  return html.replace(SPAN, (tag) => {
    const classes = CLASS.exec(tag);
    if (!classes) return tag;
    const style = STYLE.exec(tag);
    const className = style && Object.prototype.hasOwnProperty.call(styles, style[1]) && styles[style[1]];
    const tokens = classes[1].split(' ').filter((token) => !SPACING_CLASSES.has(token));
    if (className) tokens.push(className);
    const compact = tokens.join(' ');
    if (!className && compact === classes[1]) return tag;
    const result = className ? tag.replace(STYLE, '') : tag;
    return result.replace(CLASS, () => compact ? ` class="${compact}"` : '');
  });
}
