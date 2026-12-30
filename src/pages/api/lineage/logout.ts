import type { APIRoute } from "astro";
import { createLineageClient, isSameOriginRequest, privateResponseHeaders } from "../../../lib/lineage-supabase";

export const prerender = false;

export const POST: APIRoute = async (context) => {
  const headers = privateResponseHeaders(new Headers({ "Content-Type": "application/json" }));
  if (!isSameOriginRequest(context.request)) return new Response(JSON.stringify({ error: "Request denied." }), { status: 403, headers });
  try {
    const supabase = createLineageClient(context, headers);
    await supabase.auth.signOut();
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ error: "Could not sign out." }), { status: 503, headers });
  }
};
