import {useCallback} from 'react';
import {getSupabaseClient} from '@site/src/services/supabaseClient';
import {getVerifiedAccessToken} from '@site/src/services/authService';
import {getEdgeFunctionErrorMessage} from '@site/src/services/edgeFunctionErrors';

export function useAccountRequest(name, {notConfigured, sessionMissing}, fallback) {
  return useCallback(async (method, body, endpoint = '') => {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error(notConfigured);

    const accessToken = await getVerifiedAccessToken();
    if (!accessToken) throw new Error(sessionMissing);

    const {data, error} = await supabase.functions.invoke(name + endpoint, {
      method,
      body,
      headers: {Authorization: `Bearer ${accessToken}`},
    });
    if (error) throw new Error(await getEdgeFunctionErrorMessage(error, fallback));
    if (data?.error) throw new Error(data.error.message || data.error.code || fallback);
    return data;
  }, [name, notConfigured, sessionMissing, fallback]);
}
