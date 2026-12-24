import {hasClass, isMathPre, nodeText} from './hast.js';

// Leave TeX as a component prop. Both SSR and client navigation use KaiMath.
export default function rehypeRuntimeKatex() {
  return function visit(node) {
    if (!Array.isArray(node?.children)) return;
    node.children.forEach((child, index) => {
      if (child.type !== 'element') {
        visit(child);
        return;
      }
      const displayMode = isMathPre(child) || hasClass(child, 'math-display');
      if (!displayMode && !hasClass(child, 'math-inline') && !hasClass(child, 'language-math')) {
        visit(child);
        return;
      }
      const attributes = [{type: 'mdxJsxAttribute', name: 'source', value: nodeText(child)}];
      if (displayMode) attributes.push({type: 'mdxJsxAttribute', name: 'displayMode', value: null});
      node.children[index] = {
        type: displayMode ? 'mdxJsxFlowElement' : 'mdxJsxTextElement',
        name: 'KaiMath',
        attributes,
        children: [],
        position: child.position,
      };
    });
  };
}
