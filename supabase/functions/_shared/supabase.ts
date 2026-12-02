import {createClient, type User} from 'npm:@supabase/supabase-js@2.98.0';
import {getBearerToken} from './http.ts';

const url = Deno.env.get('SUPABASE_URL') || '';
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
export const hasSupabaseConfig = Boolean(url && serviceRoleKey);

let client: ReturnType<typeof createClient<any, 'public'>> | null = null;

export function getSupabase() {
  if (!hasSupabaseConfig) return null;
  client ??= createClient<any, 'public'>(url, serviceRoleKey, {
    auth: {persistSession: false, autoRefreshToken: false},
  });
  return client;
}

export async function requireUser(
  req: Request,
  errorResponse: (status: number, code: string, message: string) => Response,
): Promise<{user: User} | {response: Response}> {
  const supabase = getSupabase();
  if (!supabase) {
    return { response: errorResponse(500, 'server_not_configured', 'Supabase Edge Function is not configured.') };
  }

  const token = getBearerToken(req);
  if (!token) {
    return { response: errorResponse(401, 'missing_auth', 'Login is required.') };
  }

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) {
    return { response: errorResponse(401, 'invalid_auth', 'Invalid or expired login session.') };
  }

  return { user: data.user };
}
