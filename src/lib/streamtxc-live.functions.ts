import { createServerFn } from "@tanstack/react-start";
import { publicDataClient } from "./public-data-client";
import { toPushedLiveState, type PushedLiveState } from "./streamtxc-live";

export const getPushedLiveState = createServerFn({ method: "GET" }).handler(
  async (): Promise<PushedLiveState> => {
    const supabase = publicDataClient();
    const { data, error } = await supabase
      .from("streamtxc_live_state")
      .select("is_live, stream_id, title, started_at, embed_url, watch_url, last_seen_at")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      return toPushedLiveState(null);
    }
    return toPushedLiveState(data);
  },
);