import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaPlay,
  FaRedo,
  FaRobot,
  FaShieldAlt,
} from 'react-icons/fa';
import { useCurrentLanguage } from '@site/src/context/LanguageContext';
import { useAuth } from '@site/src/hooks/useAuth';
import {
  loadAgentBridgeStatus,
  startChat,
  updateAgentConsents,
} from '@site/src/services/agentBridgeService';
import styles from './styles.module.css';

const TEXT = {
  zh: {
    title: 'AI Tutor',
    subtitle: '管理学习辅导 agent 的授权、额度和短期会话。',
    loading: '正在加载 AI Tutor 状态...',
    notConfiguredTitle: 'Agent Bridge 尚未配置',
    notConfiguredText: '数据库骨架可用，但还需要配置 agent 服务地址和 JWK 密钥后才能创建会话。',
    unavailable: 'AI Tutor 暂不可用',
    loginRequired: '请先登录后再使用 AI Tutor。',
    loadFailed: '加载 AI Tutor 状态失败。',
    saveFailed: '未能确认授权更改是否已保存。',
    sessionFailed: '创建会话失败。',
    retry: '重试',
    configured: '已配置',
    notConfigured: '未配置',
    bridgeStatus: 'Bridge 状态',
    plan: '套餐',
    usage: '本月消息',
    tokens: '本月 Token',
    unlimited: '不限',
    reserved: '预占',
    consentsTitle: '上下文授权',
    sessionTitle: 'Chat Session',
    startSession: '创建会话',
    starting: '创建中...',
    sessionReady: '会话已创建',
    sessionId: 'Session ID',
    replyPreview: '回复',
    consentProgress: '学习进度',
    consentProgressDesc: '允许 agent 读取题目完成状态、复习状态和标签摘要。',
    consentNotes: '题目笔记',
    consentNotesDesc: '允许 agent 读取你保存的题目笔记。',
    consentHistory: '聊天历史',
    consentHistoryDesc: '允许后续私有 agent 使用跨会话对话历史。',
  },
  ja: {
    title: 'AI Tutor',
    subtitle: '学習支援 agent の権限、利用枠、短期セッションを管理します。',
    loading: 'AI Tutor の状態を読み込んでいます...',
    notConfiguredTitle: 'Agent Bridge は未設定です',
    notConfiguredText: 'データベースの骨格は利用できますが、セッション作成には agent URL と JWK 鍵の設定が必要です。',
    unavailable: 'AI Tutor は現在利用できません',
    loginRequired: 'AI Tutor を使うにはログインしてください。',
    loadFailed: 'AI Tutor の状態を読み込めませんでした。',
    saveFailed: '権限の変更が保存されたか確認できませんでした。',
    sessionFailed: 'セッションを作成できませんでした。',
    retry: '再試行',
    configured: '設定済み',
    notConfigured: '未設定',
    bridgeStatus: 'Bridge 状態',
    plan: 'プラン',
    usage: '今月のメッセージ',
    tokens: '今月の Token',
    unlimited: '無制限',
    reserved: '予約',
    consentsTitle: 'コンテキスト権限',
    sessionTitle: 'Chat Session',
    startSession: 'セッション作成',
    starting: '作成中...',
    sessionReady: 'セッションを作成しました',
    sessionId: 'Session ID',
    replyPreview: '応答',
    consentProgress: '学習進捗',
    consentProgressDesc: 'agent が問題の完了状態、復習状態、タグ概要を読めるようにします。',
    consentNotes: '問題ノート',
    consentNotesDesc: 'agent が保存済みの問題ノートを読めるようにします。',
    consentHistory: 'チャット履歴',
    consentHistoryDesc: '今後の private agent がセッションをまたいだ会話履歴を使えるようにします。',
  },
  en: {
    title: 'AI Tutor',
    subtitle: 'Manage tutoring agent access, quota, and short-lived chat sessions.',
    loading: 'Loading AI Tutor status...',
    notConfiguredTitle: 'Agent Bridge is not configured',
    notConfiguredText: 'The database skeleton is available, but an agent URL and JWK keys are required before sessions can be created.',
    unavailable: 'AI Tutor is unavailable',
    loginRequired: 'Log in to use AI Tutor.',
    loadFailed: 'Failed to load AI Tutor status.',
    saveFailed: 'Could not confirm whether your consent changes were saved.',
    sessionFailed: 'Failed to create a session.',
    retry: 'Retry',
    configured: 'Configured',
    notConfigured: 'Not configured',
    bridgeStatus: 'Bridge status',
    plan: 'Plan',
    usage: 'Messages this month',
    tokens: 'Tokens this month',
    unlimited: 'Unlimited',
    reserved: 'reserved',
    consentsTitle: 'Context Access',
    sessionTitle: 'Chat Session',
    startSession: 'Create session',
    starting: 'Creating...',
    sessionReady: 'Session created',
    sessionId: 'Session ID',
    replyPreview: 'Reply',
    consentProgress: 'Study progress',
    consentProgressDesc: 'Allow the agent to read problem status, review status, and tag summaries.',
    consentNotes: 'Problem notes',
    consentNotesDesc: 'Allow the agent to read saved problem notes.',
    consentHistory: 'Chat history',
    consentHistoryDesc: 'Allow the future private agent to use conversation history across sessions.',
  },
};

function requireConsentSnapshot(data) {
  if (!['progress', 'notes', 'history'].every(key => typeof data?.consents?.[key] === 'boolean')) {
    throw new Error('Incomplete consent data.');
  }
  return data;
}

function formatNumber(value) {
  const number = Number(value || 0);
  return Number.isFinite(number) ? number.toLocaleString() : '0';
}

function formatLimit(used, limit, t) {
  const safeLimit = Number(limit || 0);
  return `${formatNumber(used)} / ${safeLimit > 0 ? formatNumber(safeLimit) : t.unlimited}`;
}

function StatItem({ label, value, sub }) {
  return (
    <div className={styles.statItem}>
      <span>{label}</span>
      <strong>{value}</strong>
      {sub ? <small>{sub}</small> : null}
    </div>
  );
}

function ToggleRow({ label, description, checked, disabled, onChange }) {
  return (
    <label className={styles.toggleRow}>
      <span className={styles.toggleText}>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}

export function AgentTutorContent() {
  const language = useCurrentLanguage();
  const t = TEXT[language] || TEXT.zh;
  const { isConfigured, isLoggedIn, authReady } = useAuth();
  const [status, setStatus] = useState(null);
  const [session, setSession] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);
  const busy = loading || saving || creating;

  const consents = status?.consents || {};
  const usage = status?.usage || {};
  const entitlement = status?.entitlements || {};
  const configured = Boolean(status?.configured);

  const loadStatus = useCallback(async (saveFailure = null) => {
    if (!authReady || !isLoggedIn) return;
    setLoading(true);
    setMessage(saveFailure);
    try {
      setStatus(requireConsentSnapshot(await loadAgentBridgeStatus()));
    } catch (error) {
      setStatus(null);
      setSession(null);
      setMessage(saveFailure || { type: 'error', text: error?.message });
    } finally {
      setLoading(false);
    }
  }, [authReady, isLoggedIn]);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const consentItems = useMemo(() => [
    {
      key: 'progress',
      label: t.consentProgress,
      description: t.consentProgressDesc,
    },
    {
      key: 'notes',
      label: t.consentNotes,
      description: t.consentNotesDesc,
    },
    {
      key: 'history',
      label: t.consentHistory,
      description: t.consentHistoryDesc,
    },
  ], [t]);

  const handleConsentChange = async (key, value) => {
    if (!configured || busy) return;
    const nextConsents = {
      progress: Boolean(consents.progress),
      notes: Boolean(consents.notes),
      history: Boolean(consents.history),
      [key]: value,
    };
    // The endpoint replaces all flags at once. Disable sibling toggles until
    // the server has acknowledged the full snapshot.
    setSaving(true);
    setMessage(null);
    setSession(null);
    setStatus((current) => current ? {
      ...current,
      consents: {
        ...current.consents,
        ...nextConsents,
      },
    } : current);
    try {
      const data = requireConsentSnapshot(await updateAgentConsents(nextConsents));
      setStatus((current) => current ? {
        ...current,
        consents: data.consents,
      } : current);
    } catch (error) {
      // A failed response can follow a committed write. Re-read before
      // allowing another full-snapshot update or starting a session.
      await loadStatus({ type: 'error', text: [t.saveFailed, error?.message].filter(Boolean).join(' ') });
    } finally {
      setSaving(false);
    }
  };

  // 经 agent-session 服务端代理发一条测试消息，验证端到端链路（浏览器不直连 amaterasu、不接触 token）。
  const handleCreateSession = async () => {
    if (!configured || busy) return;
    setCreating(true);
    setMessage(null);
    try {
      const data = await startChat({ prompt: 'ping' });
      setSession(data);
      setMessage({ type: 'success', text: t.sessionReady });
    } catch (error) {
      setMessage({ type: 'error', text: error?.message || t.sessionFailed });
    } finally {
      setCreating(false);
    }
  };

  if (!authReady || (isLoggedIn && !status && (loading || !message))) {
    return (
      <section className={styles.shell}>
        <div className={styles.loadingPanel}>{t.loading}</div>
      </section>
    );
  }

  if (!isConfigured || !isLoggedIn) {
    return (
      <section className={styles.shell}>
        <div className={styles.noticePanel}>
          <FaShieldAlt className={styles.noticeIcon} />
          <h1>{t.unavailable}</h1>
          <p>{!isConfigured ? t.notConfiguredText : t.loginRequired}</p>
        </div>
      </section>
    );
  }

  const retryButton = (
    <button className={styles.secondaryButton} type="button" onClick={() => loadStatus()} disabled={busy}>
      <FaRedo />
      <span>{t.retry}</span>
    </button>
  );

  if (!status) {
    return (
      <section className={styles.shell}>
        <div className={styles.noticePanel} role="alert">
          <FaExclamationTriangle className={styles.noticeIcon} />
          <h1>{t.loadFailed}</h1>
          {message?.text ? <p>{message.text}</p> : null}
          {retryButton}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.shell}>
      <header className={styles.header}>
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        {retryButton}
      </header>

      {message ? (
        <div
          role={message.type === 'success' ? 'status' : 'alert'}
          className={`${styles.message} ${message.type === 'success' ? styles.messageSuccess : styles.messageError}`}
        >
          {message.type === 'success' ? <FaCheckCircle /> : <FaExclamationTriangle />}
          <span>{message.text}</span>
        </div>
      ) : null}

      {!configured ? (
        <div className={styles.statusPanel}>
          <FaExclamationTriangle />
          <div>
            <strong>{t.notConfiguredTitle}</strong>
            <p>{t.notConfiguredText}</p>
          </div>
        </div>
      ) : null}

      <div className={styles.stats}>
        <StatItem
          label={t.bridgeStatus}
          value={configured ? t.configured : t.notConfigured}
          sub={status?.agentUserId || '-'}
        />
        <StatItem
          label={t.plan}
          value={entitlement.plan || 'free'}
          sub={entitlement.status || 'active'}
        />
        <StatItem
          label={t.usage}
          value={formatLimit(usage.messagesUsed, usage.messageLimit || entitlement.monthlyMessageLimit, t)}
          sub={`${formatNumber(usage.messagesReserved)} ${t.reserved}`}
        />
        <StatItem
          label={t.tokens}
          value={formatLimit(usage.totalTokens, usage.tokenLimit || entitlement.monthlyTokenLimit, t)}
          sub={`${formatNumber(usage.inputTokens)} / ${formatNumber(usage.outputTokens)}`}
        />
      </div>

      <div className={styles.grid}>
        <div className={styles.panel}>
          <h2>
            <FaShieldAlt />
            <span>{t.consentsTitle}</span>
          </h2>
          <div className={styles.toggleList}>
            {consentItems.map((item) => (
              <ToggleRow
                key={item.key}
                label={item.label}
                description={item.description}
                checked={Boolean(consents[item.key])}
                disabled={!configured || busy}
                onChange={(value) => handleConsentChange(item.key, value)}
              />
            ))}
          </div>
        </div>

        <div className={styles.panel}>
          <h2>
            <FaRobot />
            <span>{t.sessionTitle}</span>
          </h2>
          <div className={styles.sessionActions}>
            <button
              className={styles.primaryButton}
              type="button"
              disabled={!configured || busy}
              onClick={handleCreateSession}
            >
              <FaPlay />
              <span>{creating ? t.starting : t.startSession}</span>
            </button>
          </div>

          {session ? (
            <dl className={styles.sessionDetails}>
              <div>
                <dt>{t.sessionId}</dt>
                <dd>{session.sessionId || '-'}</dd>
              </div>
              <div>
                <dt>{t.replyPreview}</dt>
                <dd>{session.reply || '-'}</dd>
              </div>
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  );
}
