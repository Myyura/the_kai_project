// An omitted outcome means the result for this specific attempt is unconfirmed.
const EXPERIENCE_OUTCOMES = ['passed', 'failed', 'screened_out', 'withdrawn'];
const OUTCOME_FILTERS = ['passed', 'failed', 'unknown'];

// Group for display and filtering only. Keep the original outcome on each attempt.
function outcomeGroup(outcome) {
  if (outcome === 'screened_out' || outcome === 'withdrawn') return 'failed';
  return OUTCOME_FILTERS.includes(outcome) ? outcome : 'unknown';
}

module.exports = {EXPERIENCE_OUTCOMES, OUTCOME_FILTERS, outcomeGroup};
