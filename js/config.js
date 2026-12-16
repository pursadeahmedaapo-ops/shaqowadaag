
import { createClient } from
  'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://xiikkfbwpofalcpqvhxi.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_uvkVj4LXSGHCi3NDPNOaFA_ctZnoKKl';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);
