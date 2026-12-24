import {getSupabaseClient} from './supabaseClient';
import {resolveCurrentDocId, resolveDocumentUuid} from './documentIdentity';
import {emitStudyEvent, PROGRESS_UPDATED_EVENT, NOTES_UPDATED_EVENT} from './studyEvents';

const PAGE_SIZE = 500;
const PROGRESS_COLUMNS = 'doc_id,document_uuid,status,title,permalink,tags,review_count,updated_at';
const NOTE_COLUMNS = 'doc_id,document_uuid,content,version,updated_at';

const requireClient = () => {
  const client = getSupabaseClient();
  if (!client) throw new Error('Supabase 未配置');
  return client;
};

const requireUserId = async (client, expectedUserId, changedMessage = '账号已切换，请重新操作。') => {
  const {data, error} = await client.auth.getSession();
  const userId = data?.session?.user?.id;
  if (error || !userId) throw new Error('请先登录。');
  if (expectedUserId && userId !== expectedUserId) throw new Error(changedMessage);
  return userId;
};

const toTimestamp = (value) => {
  const timestamp = value ? new Date(value).getTime() : 0;
  return Number.isFinite(timestamp) ? timestamp : 0;
};

const normalizeProgress = (row) => row ? ({
  id: resolveCurrentDocId(row),
  documentUuid: row.document_uuid || null,
  status: row.status,
  title: row.title || row.doc_id,
  permalink: row.permalink || `/docs/${row.doc_id}`,
  tags: Array.isArray(row.tags) ? row.tags : [],
  reviewCount: Math.max(0, Number(row.review_count) || 0),
  updatedAt: toTimestamp(row.updated_at),
}) : null;

const normalizeNote = (row) => row ? ({
  id: resolveCurrentDocId(row),
  documentUuid: row.document_uuid || null,
  content: row.content || '',
  version: Math.max(1, Number(row.version) || 1),
  updatedAt: toTimestamp(row.updated_at),
}) : null;

// Keep every page scoped to the account that started this read. The active
// Supabase session can change between requests or while resolving an ID.
async function activeRows(table, columns, expectedUserId) {
  const client = requireClient();
  const userId = await requireUserId(client, expectedUserId);
  return () => client.from(table).select(columns).eq('user_id', userId).is('deleted_at', null);
}

async function fetchDocRow(table, columns, docId, expectedUserId) {
  const select = await activeRows(table, columns, expectedUserId);
  const documentUuid = await resolveDocumentUuid(docId);
  const {data, error} = await select().eq('document_uuid', documentUuid).maybeSingle();
  if (error) throw error;
  return data;
}

async function fetchAllRows(table, columns, expectedUserId) {
  const select = await activeRows(table, columns, expectedUserId);
  const rows = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const {data, error} = await select()
      .order('updated_at', {ascending: false})
      .order('document_uuid', {ascending: true})
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < PAGE_SIZE) break;
  }
  return rows;
}

export async function fetchDocProgress(docId, expectedUserId) {
  return normalizeProgress(await fetchDocRow('user_progress_items', PROGRESS_COLUMNS, docId, expectedUserId));
}

export async function fetchAllProgress(expectedUserId) {
  const rows = await fetchAllRows('user_progress_items', PROGRESS_COLUMNS, expectedUserId);
  return rows.map(normalizeProgress).filter(Boolean);
}

export async function saveDocProgress({docId, status, title, permalink, tags, reviewCount, eventType, expectedUserId = ''}) {
  const client = requireClient();
  const userId = await requireUserId(client, expectedUserId, '账号已切换，请重新保存进度。');
  const now = Date.now();
  const documentUuid = await resolveDocumentUuid(docId);
  const payload = {
    user_id: userId,
    doc_id: docId,
    document_uuid: documentUuid,
    status,
    title: title || docId,
    permalink: permalink || `/docs/${docId}`,
    tags: Array.isArray(tags) ? tags : [],
    review_count: Math.max(0, Number(reviewCount) || 0),
    client_updated_at: now,
    deleted_at: null,
  };
  const {data, error} = await client
    .from('user_progress_items')
    .upsert(payload, {onConflict: 'user_id,document_uuid'})
    .select(PROGRESS_COLUMNS)
    .single();
  if (error) throw error;

  if (eventType && globalThis.crypto?.randomUUID) {
    try {
      const {error: eventError} = await client.rpc('record_practice_events', {
        p_events: [{id: globalThis.crypto.randomUUID(), docId, eventType, occurredAt: now}],
      });
      if (eventError) throw eventError;
    } catch (eventError) {
      // The progress row is the primary user record. A secondary leaderboard
      // event must never make a successful progress write look like it failed.
      console.warn('Failed to record practice event', eventError);
    }
  }

  const value = normalizeProgress(data);
  emitStudyEvent(PROGRESS_UPDATED_EVENT, {userId, docId, value});
  return value;
}

export async function deleteDocProgress(docId, expectedUserId = '') {
  const client = requireClient();
  const userId = await requireUserId(client, expectedUserId);
  const documentUuid = await resolveDocumentUuid(docId);
  const {error} = await client
    .from('user_progress_items')
    .delete()
    .eq('user_id', userId)
    .eq('document_uuid', documentUuid);
  if (error) throw error;
  emitStudyEvent(PROGRESS_UPDATED_EVENT, {userId, docId, value: null});
}

export async function clearMyProgress(expectedUserId = '') {
  const client = requireClient();
  const userId = await requireUserId(client, expectedUserId);
  const {error} = await client.from('user_progress_items').delete().eq('user_id', userId);
  if (error) throw error;
  emitStudyEvent(PROGRESS_UPDATED_EVENT, {userId, clearAll: true});
}

export async function fetchDocNote(docId, expectedUserId) {
  return normalizeNote(await fetchDocRow('user_note_items', NOTE_COLUMNS, docId, expectedUserId));
}

export async function fetchAllNotes(expectedUserId) {
  const rows = await fetchAllRows('user_note_items', NOTE_COLUMNS, expectedUserId);
  return rows.map(normalizeNote).filter(Boolean);
}

export async function saveDocNote(docId, content, expectedUserId = '') {
  const client = requireClient();
  const userId = await requireUserId(client, expectedUserId, '账号已切换，请重新保存笔记。');
  const normalized = String(content || '');
  const documentUuid = await resolveDocumentUuid(docId);
  if (!normalized.trim()) {
    const {error} = await client
      .from('user_note_items')
      .delete()
      .eq('user_id', userId)
      .eq('document_uuid', documentUuid);
    if (error) throw error;
    emitStudyEvent(NOTES_UPDATED_EVENT, {userId, docId, value: null});
    return null;
  }

  const payload = {
    user_id: userId,
    doc_id: docId,
    document_uuid: documentUuid,
    content: normalized,
    client_updated_at: Date.now(),
    deleted_at: null,
  };
  const {data, error} = await client
    .from('user_note_items')
    .upsert(payload, {onConflict: 'user_id,document_uuid'})
    .select(NOTE_COLUMNS)
    .single();
  if (error) throw error;
  const value = normalizeNote(data);
  emitStudyEvent(NOTES_UPDATED_EVENT, {userId, docId, value});
  return value;
}
