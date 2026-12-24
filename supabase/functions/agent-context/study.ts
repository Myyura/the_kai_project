import type {SupabaseClient} from 'npm:@supabase/supabase-js@2.98.0';
import {parsePositiveInt} from '../_shared/http.ts';

type Activity = {client_updated_at: number | string | null; updated_at: string};
type DocumentRow = Activity & {document_uuid: string; doc_id: string};
type StudyRows = {
  user_progress_items: DocumentRow & {
    status: string; title: string; permalink: string; tags: string[] | null; review_count: number;
  };
  user_note_items: DocumentRow & {content: string; version: number};
};

type StudyTable = keyof StudyRows;
type SummaryRows = {
  user_progress_items: Pick<StudyRows['user_progress_items'], 'status' | 'tags'> & Activity;
  user_note_items: Activity;
};

const studySources = {
  user_progress_items: {
    columns: 'document_uuid,doc_id,status,title,permalink,tags,review_count,client_updated_at,updated_at',
    summary: 'status,tags,client_updated_at,updated_at',
    defaultLimit: 50,
    maxLimit: 100,
  },
  user_note_items: {
    columns: 'document_uuid,doc_id,content,version,client_updated_at,updated_at',
    summary: 'client_updated_at,updated_at',
    defaultLimit: 25,
    maxLimit: 50,
  },
};

function activeRows<Row>(
  supabase: SupabaseClient, userId: string, table: StudyTable, columns: string,
) {
  return supabase.from(table).select<string, Row>(columns).eq('user_id', userId).is('deleted_at', null);
}

// The handlers check the corresponding scope before requesting either dataset.
export async function readStudyItems<Table extends StudyTable>(
  supabase: SupabaseClient,
  userId: string,
  table: Table,
  params: URLSearchParams,
) {
  const source = studySources[table];
  const limit = parsePositiveInt(params.get('limit'), source.defaultLimit, source.maxLimit);
  let query = activeRows<StudyRows[Table]>(supabase, userId, table, source.columns)
    .order('updated_at', {ascending: false})
    .order('document_uuid', {ascending: true})
    .limit(limit);

  const docId = params.get('docId');
  if (docId) query = query.eq('doc_id', docId);
  const updatedAfter = params.get('updatedAfter');
  if (updatedAfter) query = query.gte('updated_at', updatedAfter);

  const {data, error} = await query;
  if (error) throw error;
  return data || [];
}

// Page the summary independently of the limit on detailed API responses.
export async function readActivity<Table extends StudyTable>(
  supabase: SupabaseClient, userId: string, table: Table,
) {
  const rows = [];
  const pageSize = 500;
  for (let from = 0; ; from += pageSize) {
    const {data, error} = await activeRows<SummaryRows[Table]>(supabase, userId, table, studySources[table].summary)
      .order('document_uuid', {ascending: true})
      .range(from, from + pageSize - 1);
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < pageSize) return rows;
  }
}

function activityTime(row: Activity) {
  const clientMs = new Date(Number(row.client_updated_at)).getTime();
  const serverMs = Date.parse(row.updated_at || '');
  // Ignore malformed client clocks instead of losing the entire summary.
  return Math.max(clientMs || 0, serverMs || 0);
}

export function summarizeActivity(
  progressRows: SummaryRows['user_progress_items'][],
  noteRows: Activity[],
) {
  const tagCounts = new Map<string, number>();
  let completed = 0;
  let reviewing = 0;
  let latestActivityMs = 0;

  for (const row of progressRows) {
    if (row.status === 'completed') completed += 1;
    if (row.status === 'reviewing') reviewing += 1;
    latestActivityMs = Math.max(latestActivityMs, activityTime(row));
    for (const tag of new Set(Array.isArray(row.tags) ? row.tags : [])) {
      if (typeof tag === 'string' && tag.trim()) {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      }
    }
  }

  for (const row of noteRows) {
    latestActivityMs = Math.max(latestActivityMs, activityTime(row));
  }

  const topTags = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([tag, count]) => ({ tag, count }));

  return {
    completed, reviewing, topTags,
    latestActivityAt: latestActivityMs ? new Date(latestActivityMs).toISOString() : null,
  };
}
