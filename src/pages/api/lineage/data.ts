import type { APIRoute } from "astro";
import {
  createLineageClient,
  lineageArchiveBucket,
  lineageLoginEmail,
  privateResponseHeaders,
} from "../../../lib/lineage-supabase";

export const prerender = false;

export const GET: APIRoute = async (context) => {
  const headers = privateResponseHeaders(new Headers({ "Content-Type": "application/json; charset=utf-8" }));

  try {
    const supabase = createLineageClient(context, headers);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user || userData.user.email !== lineageLoginEmail) {
      return new Response(JSON.stringify({ error: "Sign in to view the archive." }), { status: 401, headers });
    }

    const { data, error } = await supabase.storage.from(lineageArchiveBucket).download("lineage-data.json");
    if (error || !data) {
      return new Response(JSON.stringify({ error: "The private lineage data has not been added yet." }), { status: 404, headers });
    }
    if (data.size > 2_000_000) {
      return new Response(JSON.stringify({ error: "The private lineage data file is too large." }), { status: 413, headers });
    }

    const payload = await data.text();
    JSON.parse(payload);
    headers.set("Content-Length", String(new TextEncoder().encode(payload).byteLength));
    return new Response(payload, { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ error: "The private lineage data could not be loaded." }), { status: 503, headers });
  }
};
