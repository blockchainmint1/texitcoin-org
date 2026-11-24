import { z } from "zod";

export const STREAMTXC_ORIGIN = "https://streamtxc.com/";
export const STREAMTXC_SITE_CODE = "texitcoin";
export const LIVE_HEARTBEAT_TTL_MS = 12 * 60 * 1000;
export const SIGNATURE_MAX_DRIFT_SECONDS = 300;
export const NONCE_TTL_MS = 10 * 60 * 1000;

export type PushedLiveState = {
  isLive: boolean;
  streamId: string | null;
  title: string | null;
  startedAt: string | null;
  embedUrl: string | null;
  watchUrl: string | null;
  lastSeenAt: string | null;
};

export type LiveStateRow = {
  is_live: boolean;
  stream_id: string | null;
  title: string | null;
  started_at: string | null;
  embed_url: string | null;
  watch_url: string | null;
  last_seen_at: string | null;
};

export function isAllowedStreamUrl(url: string | null | undefined): url is string {
  return typeof url === "string" && url.startsWith(STREAMTXC_ORIGIN);
}

export function isStreamActive(row: LiveStateRow | null, nowMs = Date.now()): boolean {
  if (!row || !row.is_live) return false;
  if (!isAllowedStreamUrl(row.embed_url) || !isAllowedStreamUrl(row.watch_url)) return false;
  if (!row.last_seen_at) return false;
  const lastSeenMs = Date.parse(row.last_seen_at);
  if (!Number.isFinite(lastSeenMs)) return false;
  return nowMs - lastSeenMs <= LIVE_HEARTBEAT_TTL_MS;
}

export function toPushedLiveState(row: LiveStateRow | null, nowMs = Date.now()): PushedLiveState {
  if (!row || !isStreamActive(row, nowMs)) {
    return {
      isLive: false,
      streamId: null,
      title: null,
      startedAt: null,
      embedUrl: null,
      watchUrl: null,
      lastSeenAt: row?.last_seen_at ?? null,
    };
  }
  return {
    isLive: true,
    streamId: row.stream_id,
    title: row.title,
    startedAt: row.started_at,
    embedUrl: row.embed_url,
    watchUrl: row.watch_url,
    lastSeenAt: row.last_seen_at,
  };
}

const streamUrlSchema = z
  .string()
  .refine((value) => value.startsWith(STREAMTXC_ORIGIN), {
    message: "URL must start with https://streamtxc.com/",
  });

export const streamTxcPushSchema = z
  .object({
    event: z.enum(["live", "ended"]),
    site: z.string().min(1).optional(),
    siteId: z.string().min(1).optional(),
    streamId: z.string().min(1).max(128),
    title: z.string().max(240).nullable().optional(),
    startedAt: z.string().max(64).nullable().optional(),
    embedUrl: streamUrlSchema.nullable().optional(),
    watchUrl: streamUrlSchema.nullable().optional(),
    sentAt: z.string().max(64).optional(),
    nonce: z.string().min(1).max(128),
  })
  .superRefine((data, ctx) => {
    if (!data.siteId && data.site !== STREAMTXC_SITE_CODE) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Missing siteId or invalid site code",
        path: ["site"],
      });
    }
    if (data.site && data.site !== STREAMTXC_SITE_CODE) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Invalid site code",
        path: ["site"],
      });
    }
    if (data.event === "live" && (!data.embedUrl || !data.watchUrl)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "embedUrl and watchUrl are required for live events",
        path: ["embedUrl"],
      });
    }
  });

export type StreamTxcPushPayload = z.infer<typeof streamTxcPushSchema>;