import type { APIRoute } from "astro";
import { createLineageClient, isSameOriginRequest, lineageLoginEmail, privateResponseHeaders } from "../../../lib/lineage-supabase";

export const prerender = false;

export const POST: APIRoute = async (context) => {
  const headers = privateResponseHeaders(new Headers({ "Content-Type": "application/json" }));
  if (!isSameOriginRequest(context.request)) return new Response(JSON.stringify({ error: "Request denied." }), { status: 403, headers });
  if (!lineageLoginEmail) return new Response(JSON.stringify({ error: "Archive setup is pending." }), { status: 503, headers });

  let body: unknown;
  try {
    const raw = await context.request.text();
    if (raw.length > 4096) return new Response(JSON.stringify({ error: "Invalid request." }), { status: 413, headers });
    body = JSON.parse(raw);
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request." }), { status: 400, headers });
  }

  const password = typeof body === "object" && body !== null && "password" in body ? body.password : undefined;
  if (typeof password !== "string" || password.length < 1 || password.length > 1024) {
    return new Response(JSON.stringify({ error: "Enter the archive password." }), { status: 400, headers });
  }

  try {
    const supabase = createLineageClient(context, headers);
    const { error } = await supabase.auth.signInWithPassword({ email: lineageLoginEmail, password });
    if (error) return new Response(JSON.stringify({ error: "That password wasn’t accepted. Try again." }), { status: 401, headers });
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ error: "Archive setup is unavailable." }), { status: 503, headers });
  }
};
