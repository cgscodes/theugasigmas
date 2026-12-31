import { env } from "cloudflare:workers";

const bindings = env as unknown as Record<string, string | undefined>;

export const lineageEnv = {
  SUPABASE_URL: bindings.SUPABASE_URL,
  SUPABASE_ANON_KEY: bindings.SUPABASE_ANON_KEY,
  SUPABASE_LINEAGE_EMAIL: bindings.SUPABASE_LINEAGE_EMAIL,
};
