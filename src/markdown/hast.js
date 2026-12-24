export function nodeText(node) {
  if (node?.type === 'text' || node?.type === 'raw') return node.value || '';
  return Array.isArray(node?.children) ? node.children.map(nodeText).join('') : '';
}

export function hasClass(node, name) {
  const value = node?.properties?.className;
  return Array.isArray(value)
    ? value.includes(name)
    : typeof value === 'string' && value.split(/\s+/).includes(name);
}

// remark-math and fenced math code both become pre > code. The annotation
// pass and the runtime transform must agree about which <pre> gets replaced.
export function isMathPre(node) {
  return node?.type === 'element' && node.tagName === 'pre'
    && node.children?.some((child) => child.type === 'element' && child.tagName === 'code'
      && (hasClass(child, 'language-math') || hasClass(child, 'math-display')));
}
