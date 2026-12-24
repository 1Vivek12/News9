// ============================================================================
// NEWS9 – THE VOICE OF TRUTH
// Trusted Supabase Edge Function: approve-portrait
// ----------------------------------------------------------------------------
// Purpose:
//   Safely approves a Dynamic Portrait Gallery entry by copying its image from
//   the PRIVATE `portraits-staging` bucket into the PUBLIC `portraits` bucket
//   using server-side SUPABASE_SERVICE_ROLE_KEY, updating `public.portraits`,
//   and removing the staging object.
//
// Security:
//   1. Verifies caller's JWT via supabaseAuth.auth.getUser(token).
//   2. Verifies caller has `role === 'super_admin'` AND `is_active === true`
//      in `public.user_profiles`.
//   3. Rejects invalid paths (prevents path traversal or non-staging paths).
//   4. Never exposes service_role key to the browser.
//
// Required Edge Function Secrets:
//   - SUPABASE_URL (auto-injected by Supabase)
//   - SUPABASE_ANON_KEY (auto-injected by Supabase)
//   - SUPABASE_SERVICE_ROLE_KEY (set via `supabase secrets set` or Dashboard)
// ============================================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
      return jsonResponse({ error: "Missing Supabase environment secrets." }, 500);
    }

    const authHeader = req.headers.get("Authorization") ?? "";
    if (!authHeader.startsWith("Bearer ")) {
      return jsonResponse({ error: "Missing Bearer token." }, 401);
    }
    const jwt = authHeader.slice(7).trim();

    // 1. Verify caller identity using caller JWT + anon key
    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${jwt}` } },
    });
    const { data: userData, error: userErr } = await authClient.auth.getUser(jwt);
    if (userErr || !userData?.user) {
      return jsonResponse({ error: "Invalid or expired session." }, 401);
    }

    // 2. Verify active super_admin role via service client
    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: profile, error: profErr } = await adminClient
      .from("user_profiles")
      .select("id, role, is_active")
      .eq("id", userData.user.id)
      .single();

    if (profErr || !profile || profile.is_active !== true || profile.role !== "super_admin") {
      return jsonResponse({ error: "Forbidden: active super_admin required." }, 403);
    }

    const payload = await req.json().catch(() => ({}));
    const portraitId = Number(payload?.portrait_id);
    if (!Number.isInteger(portraitId) || portraitId <= 0) {
      return jsonResponse({ error: "Valid portrait_id is required." }, 400);
    }

    // 3. Load portrait row
    const { data: portrait, error: rowErr } = await adminClient
      .from("portraits")
      .select("id, image_path, is_approved")
      .eq("id", portraitId)
      .single();

    if (rowErr || !portrait) {
      return jsonResponse({ error: "Portrait record not found." }, 404);
    }

    const rawPath = String(portrait.image_path || "").trim();
    const prefix = "portraits-staging/";
    if (!rawPath.startsWith(prefix) || rawPath.includes("..")) {
      return jsonResponse(
        { error: "Portrait is not in portraits-staging or has an invalid path." },
        400
      );
    }
    const stagingKey = rawPath.slice(prefix.length);
    const fileName = stagingKey.split("/").pop() || `portrait-${portraitId}.jpg`;
    const publicKey = `approved/${portraitId}-${Date.now()}-${fileName}`;

    // 4. Download from private staging bucket
    const { data: fileBlob, error: dlErr } = await adminClient.storage
      .from("portraits-staging")
      .download(stagingKey);

    if (dlErr || !fileBlob) {
      return jsonResponse(
        { error: `Failed to download staging portrait: ${dlErr?.message || "unknown"}` },
        500
      );
    }

    // 5. Upload to public portraits bucket
    const { error: upErr } = await adminClient.storage
      .from("portraits")
      .upload(publicKey, fileBlob, {
        contentType: fileBlob.type || "image/jpeg",
        upsert: false,
      });

    if (upErr) {
      return jsonResponse({ error: `Failed to publish portrait: ${upErr.message}` }, 500);
    }

    // 6. Update public.portraits row to approved + public path
    const newImagePath = `portraits/${publicKey}`;
    const { data: updated, error: updErr } = await adminClient
      .from("portraits")
      .update({ is_approved: true, is_active: true, image_path: newImagePath })
      .eq("id", portraitId)
      .select()
      .single();

    if (updErr) {
      return jsonResponse({ error: `Failed to update portrait record: ${updErr.message}` }, 500);
    }

    // 7. Best-effort cleanup of staging file
    await adminClient.storage.from("portraits-staging").remove([stagingKey]);

    return jsonResponse({ ok: true, portrait: updated }, 200);
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : String(err) }, 500);
  }
});
