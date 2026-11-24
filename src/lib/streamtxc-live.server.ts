import { createHmac, timingSafeEqual } from "crypto";
import { SIGNATURE_MAX_DRIFT_SECONDS } from "./streamtxc-live";

export function parseStreamTxcSignature(
  header: string | null,
): { timestamp: number; signature: string } | null {
  if (!header) return null;
  const parts = header.split(",").map((part) => part.trim());
  let tRaw: string | undefined;
  let v1Raw: string | undefined;
  for (const part of parts) {
    if (part.startsWith("t=")) tRaw = part.slice(2);
    else if (part.startsWith("v1=")) v1Raw = part.slice(3);
  }
  if (!tRaw || !v1Raw || !/^\d+$/.test(tRaw) || !/^[0-9a-f]{64}$/i.test(v1Raw)) {
    return null;
  }
  const timestamp = Number(tRaw);
  if (!Number.isSafeInteger(timestamp)) return null;
  return { timestamp, signature: v1Raw.toLowerCase() };
}

export function verifyStreamTxcSignature(
  header: string | null,
  rawBody: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): boolean {
  if (!secret) return false;
  const parsed = parseStreamTxcSignature(header);
  if (!parsed) return false;
  if (Math.abs(nowSeconds - parsed.timestamp) > SIGNATURE_MAX_DRIFT_SECONDS) {
    return false;
  }
  const expectedHex = createHmac("sha256", secret)
    .update(`${parsed.timestamp}.${rawBody}`)
    .digest("hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");
  const actualBuf = Buffer.from(parsed.signature, "hex");
  if (expectedBuf.length !== actualBuf.length) return false;
  return timingSafeEqual(expectedBuf, actualBuf);
}