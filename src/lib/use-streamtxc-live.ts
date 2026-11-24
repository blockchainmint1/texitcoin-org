import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPushedLiveState } from "./streamtxc-live.functions";
import type { PushedLiveState } from "./streamtxc-live";

const OFFLINE_STATE: PushedLiveState = {
  isLive: false,
  streamId: null,
  title: null,
  startedAt: null,
  embedUrl: null,
  watchUrl: null,
  lastSeenAt: null,
};

/**
 * Polls our own stored streamTXC push state every 25s.
 * Shows ONLY what streamTXC has pushed (with a 12-minute heartbeat expiry).
 */
export function useStreamTxcLive(): PushedLiveState {
  const fetchState = useServerFn(getPushedLiveState);
  const q = useQuery<PushedLiveState>({
    queryKey: ["streamtxc-live-state"],
    queryFn: () => fetchState(),
    refetchInterval: 25_000,
    refetchIntervalInBackground: false,
    staleTime: 10_000,
  });

  return q.data ?? OFFLINE_STATE;
}