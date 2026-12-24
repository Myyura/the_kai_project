import {PROBLEM_SETS_UPDATED_EVENT as eventName} from '../services/studyEvents';
import {useStudyQuery} from './useStudyQuery';

const loadSets = async (docId) => {
  const {fetchMyProblemSets} = await import('../services/problemSetService');
  return fetchMyProblemSets(docId);
};

const loadSet = async (setId) => {
  const {fetchMyProblemSet} = await import('../services/problemSetService');
  return fetchMyProblemSet(setId);
};

const affectsSet = (detail, setId) => (
  !detail.setId || detail.setId === setId || detail.targetSetId === setId
);

export function useProblemSets(docId = '', {enabled = true} = {}) {
  const {value, ...state} = useStudyQuery({load: loadSets, eventName, id: docId, enabled});
  return {sets: value, ...state};
}

export function useProblemSet(setId, {enabled = true} = {}) {
  const {value, ...state} = useStudyQuery({
    load: loadSet, eventName, id: setId, enabled: enabled && Boolean(setId), empty: null, matches: affectsSet,
  });
  return {problemSet: value, ...state};
}
