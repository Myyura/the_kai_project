import sharedStyles from './sharedStyles.generated.js';
import {compactMathStyles} from './sharedStyles.mjs';
import {renderFormula} from './formula.mjs';

export function renderKaiMathToString(source, displayMode, options) {
  return compactMathStyles(renderFormula(source, displayMode, options), sharedStyles);
}
