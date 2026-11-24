import { createFileRoute } from "@tanstack/react-router";
import { NONCE_TTL_MS, streamTxcPushSchema } from "@/lib/streamtxc-live";
import { verifyStreamTxcSignature } from "@/lib/streamtxc-live.server";

export const Route = createFileRoute("/api/public/streamtxc-live")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["LIVE_PUSH_SECRET_TEXITCOIN"];
        if (!secret) {
          return new Response("Unauthorized", { status: 401 });
        }

        const rawBody = await request.text();
        const signatureHeader = request.headers.get("x-streamtxc-signature");
        if (!verifyStreamTxcSignature(signatureHeader, rawBody, secret)) {
          return new Response("Unauthorized", { status: 401 });
        }

        let parsedJson: unknown;
        try {
          parsedJson = JSON.parse(rawBody);
        } catch {
          return new Response("Unauthorized", { status: 401 });
        }

        const parsed = streamTxcPushSchema.safeParse(parsedJson);
        if (!parsed.success) {
          return new Response("Unauthorized", { status: 401 });
        }

        const payload = parsed.data;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const now = new Date();
        const nowIso = now.toISOString();
        const nonceCutoffIso = new Date(now.getTime() - NONCE_TTL_MS).toISOString();

        await supabaseAdmin
          .from("streamtxc_live_nonces")
          .delete()
          .lt("created_at", nonceCutoffIso);

        const { error: nonceError } = await supabaseAdmin
          .from("streamtxc_live_nonces")
          .insert({ nonce: payload.nonce, created_at: nowIso });

        if (nonceError) {
          return new Response("Unauthorized", { status: 401 });
        }

        if (payload.event === "live") {
          const { error: upsertError } = await supabaseAdmin
            .from("streamtxc_live_state")
            .upsert(
              {
                id: 1,
                is_live: true,
                stream_id: payload.streamId,
                title: payload.title ?? null,
                started_at: payload.startedAt ?? null,
                embed_url: payload.embedUrl ?? null,
                watch_url: payload.watchUrl ?? null,
                last_seen_at: nowIso,
                updated_at: nowIso,
              },
              { onConflict: "id" },
            );

          if (upsertError) {
            console.error("Failed to save live state:", upsertError.message);
            return new Response("Failed to save state", { status: 500 });
          }
        } else {
          const { data: current } = await supabaseAdmin
            .from("streamtxc_live_state")
            .select("stream_id")
            .eq("id", 1)
            .maybeSingle();

          if (!current || !current.stream_id || current.stream_id === payload.streamId) {
            const { error: endError } = await supabaseAdmin
              .from("streamtxc_live_state")
              .upsert(
                {
                  id: 1,
                  is_live: false,
                  stream_id: null,
                  title: null,
                  started_at: null,
                  embed_url: null,
                  watch_url: null,
                  last_seen_at: nowIso,
                  updated_at: nowIso,
                },
                { onConflict: "id" },
              );

            if (endError) {
              console.error("Failed to clear live state:", endError.message);
              return new Response("Failed to save state", { status: 500 });
            }
          }
        }

        return Response.json({ ok: true }, { status: 200 });
      },
    },
  },
});