import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { createHmac } from "crypto";
import {
  LIVE_HEARTBEAT_TTL_MS,
  isStreamActive,
  streamTxcPushSchema,
} from "./streamtxc-live";
import { verifyStreamTxcSignature } from "./streamtxc-live.server";

function sign(secret: string, timestamp: number, body: string): string {
  const v1 = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
  return `t=${timestamp},v1=${v1}`;
}

describe("streamTXC live push verification", () => {
  const secret = "test-secret-key-at-least-32-chars-long";
  const rawBody = JSON.stringify({
    event: "live",
    siteId: "saved-site-123",
    streamId: "stream-uuid-1",
    title: "Honest Money Hour",
    startedAt: "2026-11-24T19:00:00Z",
    embedUrl: "https://streamtxc.com/embed/live/stream-uuid-1",
    watchUrl: "https://streamtxc.com/live/stream-uuid-1",
    sentAt: "2026-11-24T19:00:05Z",
    nonce: "nonce-1",
  });

  it("accepts a valid HMAC-SHA256 signature within 300 seconds", () => {
    const now = 1_764_010_805;
    const header = sign(secret, now - 10, rawBody);
    assert.equal(verifyStreamTxcSignature(header, rawBody, secret, now), true);
  });

  it("rejects a signature older than 300 seconds", () => {
    const now = 1_764_010_805;
    const header = sign(secret, now - 301, rawBody);
    assert.equal(verifyStreamTxcSignature(header, rawBody, secret, now), false);
  });

  it("rejects a tampered body", () => {
    const now = 1_764_010_805;
    const header = sign(secret, now, rawBody);
    assert.equal(verifyStreamTxcSignature(header, `${rawBody} `, secret, now), false);
  });

  it("accepts siteId payloads and rejects non-streamtxc URLs", () => {
    assert.equal(streamTxcPushSchema.safeParse(JSON.parse(rawBody)).success, true);

    const badUrl = {
      ...JSON.parse(rawBody),
      embedUrl: "https://evil.example.com/embed/live/1",
    };
    assert.equal(streamTxcPushSchema.safeParse(badUrl).success, false);
  });

  it("treats a stream as offline if last_seen_at is older than 12 minutes", () => {
    const now = Date.parse("2026-11-24T19:20:00Z");
    const freshRow = {
      is_live: true,
      stream_id: "stream-uuid-1",
      title: "Honest Money Hour",
      started_at: "2026-11-24T19:00:00Z",
      embed_url: "https://streamtxc.com/embed/live/stream-uuid-1",
      watch_url: "https://streamtxc.com/live/stream-uuid-1",
      last_seen_at: new Date(now - (LIVE_HEARTBEAT_TTL_MS - 1_000)).toISOString(),
    };
    const staleRow = {
      ...freshRow,
      last_seen_at: new Date(now - (LIVE_HEARTBEAT_TTL_MS + 1_000)).toISOString(),
    };
    assert.equal(isStreamActive(freshRow, now), true);
    assert.equal(isStreamActive(staleRow, now), false);
  });
});