import katex from 'katex';
import 'katex/contrib/mhchem';

// The style generator must use the same renderer and options as the site,
// without importing the generated style table it is about to create.
export function renderFormula(source, displayMode, {recover = false} = {}) {
  return katex.renderToString(String(source ?? ''), {
    displayMode: displayMode === true,
    output: 'htmlAndMathml',
    strict: false,
    throwOnError: !recover,
    trust: false,
  });
}
