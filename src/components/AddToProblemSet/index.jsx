import React from 'react';
import {FaBookmark, FaCheck, FaLayerGroup, FaPlus, FaSave, FaTimes} from 'react-icons/fa';
import {useAuth} from '@site/src/hooks/useAuth';
import {useProblemSets} from '@site/src/hooks/useProblemSets';
import {useProblemSetsFeature} from '@site/src/hooks/useProblemSetsFeature';
import {useUiText} from '@site/src/i18n/useUiText';
import {PROBLEM_SET_KIND} from '@site/src/services/problemSetTypes';
import {getProblemSetMembershipErrorCode} from '@site/src/services/problemSetErrors';
import {consumeAuthReturnIntent, saveAuthReturnIntent} from '@site/src/services/authReturn';
import {problemSetName} from '../problemSetDisplay';
import styles from './styles.module.css';

export default function AddToProblemSet({docId}) {
  const featureEnabled = useProblemSetsFeature();
  const {isLoggedIn, authReady, user} = useAuth();
  const t = useUiText('problemSets');
  const {sets, loading, error, refresh} = useProblemSets(docId, {enabled: featureEnabled && isLoggedIn});
  const [open, setOpen] = React.useState(false);
  // Keep only local choices. A refresh after quick-create must not discard
  // the user's other changes or re-add a set they just unchecked.
  const [choices, setChoices] = React.useState({});
  const [newTitle, setNewTitle] = React.useState('');
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState('');
  const [messageIsError, setMessageIsError] = React.useState(false);
  const triggerRef = React.useRef(null);
  const dialogRef = React.useRef(null);
  const requestRef = React.useRef(null);
  const closeTimerRef = React.useRef(null);
  const scope = `${user?.id || ''}:${docId}`;

  const activeSets = sets.filter((item) => !item.archivedAt);
  const containsAny = activeSets.some((item) => item.containsDoc);
  const busy = saving || loading || Boolean(error);

  React.useEffect(() => {
    setSaving(false);
    setOpen(false);
    setMessage('');
    setNewTitle('');
    setChoices({});
    return () => {
      requestRef.current = null;
      window.clearTimeout(closeTimerRef.current);
    };
  }, [scope]);

  React.useEffect(() => {
    if (featureEnabled && authReady && isLoggedIn && consumeAuthReturnIntent({intent: 'add-to-set', docId})) {
      setOpen(true);
    }
  }, [authReady, docId, featureEnabled, isLoggedIn]);

  React.useEffect(() => {
    if (!open) return undefined;
    dialogRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        )].filter((element) => !element.hasAttribute('hidden'));
        if (focusable.length === 0) {
          event.preventDefault();
          dialogRef.current.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  const openPicker = () => {
    if (!isLoggedIn) {
      const returnTo = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      saveAuthReturnIntent({returnTo, intent: 'add-to-set', docId});
      window.location.assign('/login');
      return;
    }
    setMessage('');
    setMessageIsError(false);
    window.clearTimeout(closeTimerRef.current);
    setOpen(true);
  };

  const isSelected = (item) => choices[item.id] ?? item.containsDoc;

  const runRequest = async (action, onSuccess, errorText) => {
    if (busy || requestRef.current) return;
    const request = Symbol();
    requestRef.current = request;
    window.clearTimeout(closeTimerRef.current);
    setSaving(true);
    setMessage('');
    setMessageIsError(false);
    try {
      const service = await import('@site/src/services/problemSetService');
      if (requestRef.current !== request) return;
      const result = await action(service);
      if (requestRef.current === request) onSuccess(result);
    } catch (reason) {
      if (requestRef.current !== request) return;
      setMessage(errorText(reason));
      setMessageIsError(true);
    } finally {
      if (requestRef.current === request) {
        requestRef.current = null;
        setSaving(false);
      }
    }
  };

  const createSet = () => {
    const title = newTitle.trim();
    if (!title) return;
    return runRequest(
      (service) => service.createMyProblemSet({title}),
      (id) => {
        setChoices((current) => ({...current, [id]: true}));
        setNewTitle('');
      },
      () => t.saveFailed,
    );
  };

  const save = () => runRequest(
    (service) => service.setDocProblemSetMemberships(docId, activeSets.filter(isSelected).map((item) => item.id)),
    () => {
      setChoices({});
      setMessage(t.saved);
      closeTimerRef.current = window.setTimeout(() => setOpen(false), 350);
    },
    (reason) => t.membershipErrors[getProblemSetMembershipErrorCode(reason)],
  );

  if (!featureEnabled) return null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`${styles.trigger} ${containsAny ? styles.triggerActive : ''}`}
        onClick={openPicker}
      >
        {containsAny ? <FaCheck /> : <FaBookmark />}
        <span>{containsAny ? t.added : t.addToSet}</span>
      </button>

      {open && (
        <div className={styles.overlay} role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}>
          <section
            ref={dialogRef}
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="problem-set-dialog-title"
            tabIndex={-1}
          >
            <header>
              <div>
                <h2 id="problem-set-dialog-title"><FaLayerGroup /> {t.pickerTitle}</h2>
                <p>{t.pickerHint}</p>
              </div>
              <button type="button" className={styles.closeButton} onClick={() => setOpen(false)} aria-label={t.close}>
                <FaTimes />
              </button>
            </header>

            {loading && !sets.length ? <p className={styles.stateText}>{t.loading}</p> : (
              <div className={styles.optionList}>
                {activeSets.map((problemSet) => (
                  <label key={problemSet.id} className={styles.option}>
                    <input
                      type="checkbox"
                      checked={isSelected(problemSet)}
                      disabled={busy}
                      onChange={() => setChoices((current) => ({
                        ...current,
                        [problemSet.id]: !(current[problemSet.id] ?? problemSet.containsDoc),
                      }))}
                    />
                    <span>
                      <strong>{problemSetName(problemSet, t)}</strong>
                      <small>{t.problemCount(problemSet.itemCount)}</small>
                    </span>
                    {problemSet.kind !== PROBLEM_SET_KIND.CUSTOM && <em>{t.systemSet}</em>}
                  </label>
                ))}
              </div>
            )}

            <div className={styles.createRow}>
              <input
                value={newTitle}
                disabled={busy}
                maxLength={80}
                onChange={(event) => setNewTitle(event.target.value)}
                placeholder={t.quickCreatePlaceholder}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    void createSet();
                  }
                }}
              />
              <button type="button" className={styles.saveButton} disabled={busy || !newTitle.trim()} onClick={createSet}><FaPlus /> {t.create}</button>
            </div>

            {(message || error) && <p className={`${styles.message} ${messageIsError || error ? styles.errorMessage : ''}`}
              role={messageIsError || error ? 'alert' : 'status'}>{error ? t.loadFailed : message}</p>}
            <footer>
              <button type="button" className={styles.cancelButton} onClick={() => {
                setChoices({});
                setNewTitle('');
                setOpen(false);
              }}>{t.cancel}</button>
              {error && <button type="button" className={styles.saveButton} onClick={refresh}>{t.refresh}</button>}
              <button type="button" className={styles.saveButton} disabled={busy} onClick={save}>
                <FaSave /> {saving ? t.saving : t.saveMemberships}
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
