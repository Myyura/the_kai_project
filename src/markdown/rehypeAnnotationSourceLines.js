import {hasClass, isMathPre} from './hast.js';

const ANNOTATABLE_TAGS = new Set([
  'p',
  'li',
  'blockquote',
  'pre',
  'table',
  'figure',
]);

const shouldAnnotate = (node) => (
  node?.type === 'element'
  && (
    ANNOTATABLE_TAGS.has(node.tagName)
    || hasClass(node, 'katex-display')
    || hasClass(node, 'theme-code-block')
  )
);

/**
 * Attach a source line to each annotatable block. A formula's <pre> will be
 * replaced, so put its line on a persistent parent rather than on the code.
 */
export default function rehypeAnnotationSourceLines() {
  return function visit(node) {
    if (!Array.isArray(node?.children)) return;
    node.children.forEach((child, index) => {
      if (shouldAnnotate(child)) {
        const line = Number(child.position?.start?.line);
        const marker = Number.isFinite(line) && line > 0 ? {'data-kl': String(line)} : {};
        if (isMathPre(child)) {
          node.children[index] = {
            type: 'element',
            tagName: 'div',
            properties: marker,
            children: [child],
            position: child.position,
          };
          return;
        }
        child.properties = {...child.properties, ...marker};
      }
      visit(child);
    });
  };
}
