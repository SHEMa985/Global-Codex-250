import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ohlexpshlqgatduxasvs.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_gmR4spsWwV1LdEi48M1_MA_kaseAaCr";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);