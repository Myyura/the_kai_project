import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {FaArrowLeft, FaArrowRight, FaLayerGroup} from 'react-icons/fa';
import {useAuth} from '@site/src/hooks/useAuth';
import {useProblemSet} from '@site/src/hooks/useProblemSets';
import {useProblemSetsFeature} from '@site/src/hooks/useProblemSetsFeature';
import {useUiText} from '@site/src/i18n/useUiText';
import {problemSetName, problemSetPath, withSetContext} from '../problemSetDisplay';
import styles from './styles.module.css';

export default function ProblemSetNavigator({docId}) {
  const featureEnabled = useProblemSetsFeature();
  const {isLoggedIn} = useAuth();
  const t = useUiText('problemSets');
  const {search} = useLocation();
  const setId = new URLSearchParams(search).get('set') || '';
  const {problemSet} = useProblemSet(setId, {enabled: Boolean(featureEnabled && isLoggedIn && setId)});
  if (!featureEnabled || !isLoggedIn || !setId || !problemSet?.items?.length) return null;
  const index = problemSet.items.findIndex((item) => item.docId === docId);
  if (index < 0) return null;
  const previous = problemSet.items.slice(0, index).reverse().find((item) => item.contentAvailable);
  const next = problemSet.items.slice(index + 1).find((item) => item.contentAvailable);

  return (
    <nav className={styles.navigator} aria-label={t.navigatorLabel}>
      <div className={styles.context}>
        <FaLayerGroup />
        <div>
          <Link to={problemSetPath(setId)}>{problemSetName(problemSet, t)}</Link>
          <span>{t.position(index + 1, problemSet.items.length)} · {t.completedCount(problemSet.completedCount)}</span>
        </div>
      </div>
      <div className={styles.actions}>
        {previous ? <Link to={withSetContext(previous.permalink, setId)}><FaArrowLeft /> {t.previous}</Link> : <span />}
        {next ? <Link to={withSetContext(next.permalink, setId)}>{t.next} <FaArrowRight /></Link> : <span />}
      </div>
    </nav>
  );
}
