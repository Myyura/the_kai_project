import React from 'react';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import {
  FaArchive,
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUp,
  FaCheckCircle,
  FaClone,
  FaEdit,
  FaExclamationTriangle,
  FaLayerGroup,
  FaPlus,
  FaRedo,
  FaSave,
  FaSearch,
  FaTrashAlt,
  FaShareAlt,
  FaFileImport,
} from 'react-icons/fa';
import SharePanel from '@site/src/components/ProblemSetSharing/SharePanel';
import ImportPanel from '@site/src/components/ProblemSetSharing/ImportPanel';
import {useProblemSet, useProblemSets} from '@site/src/hooks/useProblemSets';
import {useUiText} from '@site/src/i18n/useUiText';
import {
  archiveMyProblemSet,
  createMyProblemSet,
  deleteMyProblemSet,
  removeProblemSetItems,
  reorderProblemSetItems,
  transferProblemSetItems,
  updateMyProblemSet,
  updateProblemSetItemAnnotation,
} from '@site/src/services/problemSetService';
import {PROBLEM_SET_KIND} from '@site/src/services/problemSetTypes';
import {problemSetName, problemSetPath, withSetContext} from '../problemSetDisplay';
import {getDocumentTitle} from '@site/src/services/documentMetadata';
import styles from './styles.module.css';

function EmptyState({t}) {
  return (
    <div className={styles.emptyState}>
      <FaLayerGroup />
      <p>{t.empty}</p>
      <Link to="/docs/intro">{t.browseProblems} <FaArrowRight /></Link>
    </div>
  );
}

function ProblemSetList() {
  const t = useUiText('problemSets');
  const history = useHistory();
  const {search} = useLocation();
  const initialCode = new URLSearchParams(search).get('import') || '';
  const [importing, setImporting] = React.useState(Boolean(initialCode));
  const {sets, loading, error, refresh} = useProblemSets();
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [creating, setCreating] = React.useState(false);
  const [message, setMessage] = React.useState('');

  const createSet = async (event) => {
    event.preventDefault();
    if (creating || !title.trim()) return;
    setCreating(true);
    setMessage('');
    try {
      await createMyProblemSet({title: title.trim(), description});
      setTitle('');
      setDescription('');
      setMessage(t.created);
    } catch {
      setMessage(t.saveFailed);
    } finally {
      setCreating(false);
    }
  };

  const toggleArchive = async (problemSet) => {
    setMessage('');
    try {
      await archiveMyProblemSet(problemSet.id, !problemSet.archivedAt);
    } catch {
      setMessage(t.saveFailed);
    }
  };

  const activeSets = sets.filter((item) => !item.archivedAt);
  const archivedSets = sets.filter((item) => item.archivedAt);

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div>
          <h2><FaLayerGroup /> {t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className={styles.importButton} aria-expanded={importing} onClick={() => setImporting((value) => !value)}><FaFileImport /> {t.importSet}</button>
          <button type="button" className={styles.iconButton} onClick={refresh} disabled={loading} title={t.refresh} aria-label={t.refresh}>
            <FaRedo className={loading ? styles.spin : ''} />
          </button>
        </div>
      </header>

      {importing && <ImportPanel initialCode={initialCode} onClose={() => setImporting(false)} onImported={(id) => history.push(problemSetPath(id))} />}

      <form className={styles.createPanel} onSubmit={createSet}>
        <div>
          <label htmlFor="problem-set-title">{t.newSet}</label>
          <input
            id="problem-set-title"
            value={title}
            disabled={creating}
            maxLength={80}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={t.titlePlaceholder}
          />
        </div>
        <div className={styles.descriptionField}>
          <label htmlFor="problem-set-description">{t.description}</label>
          <input
            id="problem-set-description"
            value={description}
            disabled={creating}
            maxLength={2000}
            onChange={(event) => setDescription(event.target.value)}
            placeholder={t.descriptionPlaceholder}
          />
        </div>
        <button type="submit" disabled={creating || !title.trim()}>
          <FaPlus /> {creating ? t.saving : t.create}
        </button>
      </form>

      {message && <p className={styles.message}>{message}</p>}
      {error && !sets.length && (
        <button type="button" className={styles.errorState} onClick={refresh}>
          <FaExclamationTriangle /> {t.loadFailed}
        </button>
      )}

      {!loading && activeSets.length === 0 ? <EmptyState t={t} /> : (
        <div className={styles.setGrid}>
          {activeSets.map((problemSet) => {
            const total = problemSet.itemCount || 0;
            const percentage = total ? Math.round((problemSet.completedCount / total) * 100) : 0;
            return (
              <article key={problemSet.id} className={`${styles.setCard} ${problemSet.kind !== PROBLEM_SET_KIND.CUSTOM ? styles.systemCard : ''}`}>
                <Link to={problemSetPath(problemSet.id)} className={styles.cardLink}>
                  <div className={styles.cardHeading}>
                    <h3>{problemSetName(problemSet, t)}</h3>
                    {problemSet.kind !== PROBLEM_SET_KIND.CUSTOM && <span>{t.systemSet}</span>}
                  </div>
                  <p>{problemSet.description || t.defaultDescriptions[problemSet.kind] || t.noDescription}</p>
                  <div className={styles.cardStats}>
                    <span>{t.problemCount(problemSet.itemCount)}</span>
                    <span><FaCheckCircle /> {problemSet.completedCount}</span>
                    <span>{t.reviewingCount(problemSet.reviewingCount)}</span>
                  </div>
                  <div className={styles.progressTrack}><span style={{width: `${percentage}%`}} /></div>
                </Link>
                {problemSet.kind === PROBLEM_SET_KIND.CUSTOM && (
                  <button type="button" className={styles.archiveButton} onClick={() => toggleArchive(problemSet)}>
                    <FaArchive /> {t.archive}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}

      {archivedSets.length > 0 && (
        <section className={styles.archivedSection}>
          <h3>{t.archived}</h3>
          {archivedSets.map((problemSet) => (
            <div key={problemSet.id} className={styles.archivedRow}>
              <span>{problemSetName(problemSet, t)} · {t.problemCount(problemSet.itemCount)}</span>
              <button type="button" onClick={() => toggleArchive(problemSet)}>{t.restore}</button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function ProblemSetDetail({setId}) {
  const t = useUiText('problemSets');
  const {problemSet: loadedSet, loading, error, refresh} = useProblemSet(setId);
  const {sets} = useProblemSets();
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState('all');
  const [selected, setSelected] = React.useState([]);
  const [targetSetId, setTargetSetId] = React.useState('');
  const [editingSet, setEditingSet] = React.useState(false);
  const [title, setTitle] = React.useState(null);
  const [description, setDescription] = React.useState(null);
  const [savedDetails, setSavedDetails] = React.useState(null);
  const [annotationDrafts, setAnnotationDrafts] = React.useState({});
  const [message, setMessage] = React.useState('');
  const [sharing, setSharing] = React.useState(false);
  const [mutating, setMutating] = React.useState(false);
  const actionRef = React.useRef(false);
  const busy = mutating || loading || Boolean(error);

  // A successful write starts a separate refresh. Keep its text visible until
  // that read confirms it, even if the read fails or another edit starts.
  React.useEffect(() => {
    if (!loadedSet || busy) return;
    setSavedDetails((saved) => saved && saved.title === loadedSet.title
      && saved.description === loadedSet.description ? null : saved);
    setAnnotationDrafts((drafts) => {
      let next = drafts;
      for (const {id, annotation} of loadedSet.items) {
        if (!drafts[id]?.saved || drafts[id].text !== annotation) continue;
        if (next === drafts) next = {...drafts};
        delete next[id];
      }
      return next;
    });
  }, [loadedSet, busy]);

  const retry = error && (
    <button type="button" className={styles.errorState} onClick={refresh}>
      <FaExclamationTriangle /> {t.loadFailed} <FaRedo /> {t.refresh}
    </button>
  );
  if (loading && !loadedSet) return <div className={styles.loadingState}><FaRedo className={styles.spin} /> {t.loading}</div>;
  if (!loadedSet) return retry;

  const problemSet = savedDetails ? {...loadedSet, ...savedDetails} : loadedSet;

  const isCustom = problemSet.kind === PROBLEM_SET_KIND.CUSTOM;
  const isArchived = Boolean(problemSet.archivedAt);
  const items = (problemSet.items || []).map((item) => ({
    ...item,
    title: getDocumentTitle(item.docId, item.title),
  }));
  const term = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchesText = !term
      || item.title.toLowerCase().includes(term)
      || item.docId.toLowerCase().includes(term);
    return matchesText && (status === 'all' || item.progressStatus === status);
  });
  const unfinishedItem = items.find((item) => item.contentAvailable && item.progressStatus !== 'completed');
  const nextItem = unfinishedItem || items.find((item) => item.contentAvailable);
  const unavailableItems = items.filter((item) => !item.contentAvailable);
  const targets = sets.filter((item) => item.id !== setId && !item.archivedAt);

  const runAction = async (action, successText = t.saved) => {
    if (actionRef.current) return;
    actionRef.current = true;
    setMutating(true);
    setMessage('');
    try {
      await action();
      setSelected([]);
      setMessage(successText);
    } catch {
      setMessage(t.saveFailed);
    } finally {
      actionRef.current = false;
      setMutating(false);
    }
  };

  const saveSet = () => runAction(async () => {
    const details = {
      title: (title ?? problemSet.title ?? '').trim(),
      description: description ?? problemSet.description,
    };
    await updateMyProblemSet(setId, details);
    setSavedDetails(details);
    setTitle(null);
    setDescription(null);
    setEditingSet(false);
  });

  const saveAnnotation = (item) => runAction(async () => {
    const draft = annotationDrafts[item.id];
    await updateProblemSetItemAnnotation(setId, item.id, draft?.text ?? item.annotation);
    setAnnotationDrafts((current) => {
      if (!draft || current[item.id] !== draft) return current;
      return {...current, [item.id]: {...draft, saved: true}};
    });
  });

  const moveItem = (itemId, direction) => {
    const currentIndex = items.findIndex((item) => item.id === itemId);
    const targetIndex = currentIndex + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const ordered = [...items];
    [ordered[currentIndex], ordered[targetIndex]] = [ordered[targetIndex], ordered[currentIndex]];
    void runAction(() => reorderProblemSetItems(setId, ordered.map((item) => item.id)));
  };

  const transfer = (copy) => {
    if (!targetSetId || selected.length === 0) return;
    void runAction(() => transferProblemSetItems({
      sourceSetId: setId,
      targetSetId,
      itemIds: selected,
      copy,
    }), copy ? t.copied : t.moved);
  };

  const toggleSelected = (itemId) => {
    setSelected((current) => current.includes(itemId)
      ? current.filter((id) => id !== itemId)
      : [...current, itemId]);
  };

  return (
    <div className={styles.shell}>
      <Link className={styles.backLink} to="/me?tab=sets"><FaArrowLeft /> {t.back}</Link>
      <header className={styles.detailHeader}>
        <div>
          <div className={styles.detailTitleRow}>
            <h2>{problemSetName(problemSet, t)}</h2>
            {!isCustom && <span>{t.systemSet}</span>}
          </div>
          <p>{problemSet.description || t.defaultDescriptions[problemSet.kind] || t.noDescription}</p>
          <div className={styles.cardStats}>
            <span>{t.problemCount(problemSet.itemCount)}</span>
            <span>{t.completedCount(problemSet.completedCount)}</span>
            <span>{t.reviewingCount(problemSet.reviewingCount)}</span>
          </div>
        </div>
        <div className={styles.detailActions}>
          {nextItem && <Link to={withSetContext(nextItem.permalink, setId)} title={unfinishedItem ? t.continueHint : t.reviewFromStartHint}>
            {unfinishedItem ? t.continue : t.reviewFromStart} <FaArrowRight />
          </Link>}
          {isCustom && <button type="button" aria-expanded={sharing} onClick={() => setSharing((value) => !value)}><FaShareAlt /> {t.shareSet}</button>}
          {isCustom && <button type="button" onClick={() => setEditingSet((value) => !value)}><FaEdit /> {t.edit}</button>}
        </div>
      </header>

      {sharing && isCustom && <SharePanel key={setId} problemSet={{...problemSet, items}} onClose={() => setSharing(false)} />}

      {editingSet && isCustom && (
        <div className={styles.editSetPanel}>
          <input value={title ?? problemSet.title ?? ''} disabled={busy} maxLength={80} onChange={(event) => setTitle(event.target.value)} />
          <textarea value={description ?? problemSet.description} disabled={busy} maxLength={2000} rows={3} onChange={(event) => setDescription(event.target.value)} />
          <div>
            <button type="button" disabled={busy} onClick={saveSet}><FaSave /> {t.save}</button>
            <button type="button" disabled={busy} onClick={() => runAction(() => archiveMyProblemSet(setId, true), t.archivedOk)}>
              <FaArchive /> {t.archive}
            </button>
            <button type="button" className={styles.dangerButton} disabled={busy} onClick={() => {
              if (window.confirm(t.deleteConfirm)) {
                void runAction(async () => {
                  await deleteMyProblemSet(setId);
                  window.location.assign('/me?tab=sets');
                });
              }
            }}><FaTrashAlt /> {t.delete}</button>
          </div>
        </div>
      )}

      {message && <p className={styles.message} role="status">{message}</p>}
      {retry}

      {isArchived && <div className={styles.archivedNotice}>
        <p>{t.restoreBeforeEditing}</p>
        <button type="button" className={styles.importButton} disabled={busy}
          onClick={() => runAction(() => archiveMyProblemSet(setId, false))}><FaArchive aria-hidden="true" /> {t.restore}</button>
      </div>}

      {unavailableItems.length > 0 && <div className={styles.unavailableNotice}>
        <div><strong><FaExclamationTriangle aria-hidden="true" /> {t.unavailableCount(unavailableItems.length)}</strong>
          <p>{t.cleanupHint}</p></div>
        <button type="button" className={styles.removeButton} disabled={busy || isArchived} onClick={() => {
          if (window.confirm(t.clearUnavailableConfirm(unavailableItems.length))) {
            void runAction(() => removeProblemSetItems(setId, unavailableItems.map((item) => item.id)), t.unavailableRemoved(unavailableItems.length));
          }
        }}><FaTrashAlt aria-hidden="true" /> {t.clearUnavailable}</button>
      </div>}

      <div className={styles.toolbar}>
        <label className={styles.searchBox}>
          <FaSearch />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
        </label>
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="all">{t.allStatuses}</option>
          <option value="not_started">{t.notStarted}</option>
          <option value="reviewing">{t.reviewing}</option>
          <option value="completed">{t.completed}</option>
        </select>
      </div>

      {selected.length > 0 && (
        <div className={styles.bulkBar}>
          <strong>{t.selected(selected.length)}</strong>
          <select value={targetSetId} onChange={(event) => setTargetSetId(event.target.value)}>
            <option value="">{t.chooseTarget}</option>
            {targets.map((item) => <option key={item.id} value={item.id}>{problemSetName(item, t)}</option>)}
          </select>
          <button type="button" disabled={busy || !targetSetId} onClick={() => transfer(false)}>{t.move}</button>
          <button type="button" disabled={busy || !targetSetId} onClick={() => transfer(true)}><FaClone /> {t.copy}</button>
          <button type="button" className={styles.dangerButton} disabled={busy || isArchived} onClick={() => runAction(() => removeProblemSetItems(setId, selected), t.removed)}>
            <FaTrashAlt /> {t.remove}
          </button>
        </div>
      )}

      {filtered.length === 0 ? <EmptyState t={t} /> : (
        <div className={styles.itemList}>
          {filtered.map((item) => (
            <article key={item.id} className={styles.itemRow}>
              <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggleSelected(item.id)} aria-label={t.selectItem(item.title)} />
              <div className={styles.itemMain}>
                <div className={styles.itemTop}>
                  {item.contentAvailable
                    ? <Link to={withSetContext(item.permalink, setId)}>{item.title}</Link>
                    : <strong>{item.title}</strong>}
                  <span className={`${styles.statusBadge} ${styles[`status_${item.progressStatus}`] || ''}`}>{t.statusLabels[item.progressStatus]}</span>
                  {!item.contentAvailable && <span className={styles.unavailable}>{t.unavailable}</span>}
                </div>
                <small>{item.docId}</small>
                <div className={styles.annotationEditor}>
                  <textarea
                    rows={2}
                    maxLength={1000}
                    value={annotationDrafts[item.id]?.text ?? item.annotation}
                    placeholder={t.annotationPlaceholder}
                    onChange={({target: {value}}) => setAnnotationDrafts((current) => ({...current, [item.id]: {text: value}}))}
                  />
                  <button type="button" disabled={busy} onClick={() => saveAnnotation(item)}><FaSave /> {t.saveAnnotation}</button>
                </div>
              </div>
              <div className={styles.itemActions}>
                {isCustom && <div className={styles.orderButtons}>
                  <button type="button" disabled={busy || item.id === items[0]?.id} onClick={() => moveItem(item.id, -1)} title={t.moveUp} aria-label={t.moveUp}><FaArrowUp /></button>
                  <button type="button" disabled={busy || item.id === items[items.length - 1]?.id} onClick={() => moveItem(item.id, 1)} title={t.moveDown} aria-label={t.moveDown}><FaArrowDown /></button>
                </div>}
                <button type="button" className={styles.removeButton} disabled={busy || isArchived}
                  aria-label={t.removeItem(item.title)}
                  onClick={() => runAction(() => removeProblemSetItems(setId, [item.id]), t.removed)}>
                  <FaTrashAlt aria-hidden="true" /> {t.remove}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProblemSetsContent() {
  const {search} = useLocation();
  const setId = new URLSearchParams(search).get('setId') || '';
  return setId ? <ProblemSetDetail key={setId} setId={setId} /> : <ProblemSetList />;
}
