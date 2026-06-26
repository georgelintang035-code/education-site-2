// ──────────────────────────────────────────────────────────────────────────
// Supabase client.
// In a Lovable project this file is normally auto-generated when you connect
// Supabase. It is included here so the import path "@/integrations/supabase/client"
// resolves. If Lovable already created one, keep Lovable's version.
// ──────────────────────────────────────────────────────────────────────────
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
