import { createServerClient, parseCookieHeader } from "@supabase/ssr";
import type { APIContext } from "astro";
import { lineageEnv } from "@lineage-runtime";

const supabaseUrl = lineageEnv.SUPABASE_URL;
const supabaseKey = lineageEnv.SUPABASE_ANON_KEY;

export const lineageLoginEmail = lineageEnv.SUPABASE_LINEAGE_EMAIL;
export const lineageArchiveBucket = "lineage-archive";
export const lineageArchiveConfigured = Boolean(supabaseUrl && supabaseKey && lineageLoginEmail);

export function createLineageClient({ request, cookies }: Pick<APIContext, "request" | "cookies">, responseHeaders: Headers) {
  if (!supabaseUrl || !supabaseKey) throw new Error("Supabase archive configuration is missing.");

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return parseCookieHeader(request.headers.get("cookie") ?? "");
      },
      setAll(cookiesToSet, cacheHeaders) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookies.set(name, value, {
            ...options,
            httpOnly: true,
            secure: new URL(request.url).protocol === "https:",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 8,
          });
        });
        Object.entries(cacheHeaders).forEach(([name, value]) => responseHeaders.set(name, value));
      },
    },
  });
}

export function privateResponseHeaders(headers = new Headers()) {
  headers.set("Cache-Control", "private, no-store, max-age=0");
  headers.set("Pragma", "no-cache");
  headers.set("Expires", "0");
  headers.set("Vary", "Cookie");
  return headers;
}

export function isSameOriginRequest(request: Request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}
