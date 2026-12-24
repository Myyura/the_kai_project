import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {addStudyEventListener} from '../services/studyEvents';
import {useAuth} from './useAuth';

const EMPTY_LIST = Object.freeze([]);

// Each account and document/set gets its own request lifetime. Keep existing
// data during a retry, but never render it after the account or target changes.
export function useStudyQuery({
  load, eventName, matches, onLoaded, id = '', enabled = true, empty = EMPTY_LIST,
}) {
  const {isLoggedIn, user} = useAuth();
  const userId = enabled && isLoggedIn ? user?.id : null;
  const scope = useMemo(() => ({userId, id}), [userId, id]);
  const active = useRef(null);
  const [result, setResult] = useState(null);

  const refresh = useCallback(async () => {
    if (!userId || active.current?.scope !== scope) return empty;
    const request = {scope};
    active.current = request;
    setResult((last) => ({
      scope, value: last?.scope === scope ? last.value : empty, loading: true, error: null,
    }));
    try {
      const value = await load(id, userId);
      if (active.current !== request) return empty;
      onLoaded?.(value, userId);
      setResult({scope, value, loading: false, error: null});
      return value;
    } catch (error) {
      if (active.current === request) {
        setResult((last) => ({...last, loading: false, error}));
      }
      return empty;
    }
  }, [scope, id, userId, empty, load, onLoaded]);

  useEffect(() => {
    if (!userId) {
      setResult(null);
      return undefined;
    }
    active.current = {scope};
    void refresh();
    const remove = addStudyEventListener(eventName, (event) => {
      const detail = event.detail ?? {};
      if (detail.userId && detail.userId !== userId) return;
      if (matches && !matches(detail, id)) return;
      if (detail.clearAll) {
        active.current = {scope};
        setResult({scope, value: empty, loading: false, error: null});
      } else {
        void refresh();
      }
    });
    return () => {
      active.current = null;
      remove();
    };
  }, [scope, userId, id, refresh, eventName, matches, empty]);

  const current = result?.scope === scope ? result : null;
  return {
    value: current ? current.value : empty,
    loading: current?.loading ?? Boolean(userId),
    error: current?.error ?? null,
    refresh,
  };
}
