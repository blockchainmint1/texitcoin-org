CREATE TABLE public.streamtxc_live_state (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  is_live boolean NOT NULL DEFAULT false,
  stream_id text,
  title text,
  started_at timestamptz,
  embed_url text,
  watch_url text,
  last_seen_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.streamtxc_live_state TO anon, authenticated;
GRANT ALL ON public.streamtxc_live_state TO service_role;

ALTER TABLE public.streamtxc_live_state ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read live state"
  ON public.streamtxc_live_state
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE public.streamtxc_live_nonces (
  nonce text PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.streamtxc_live_nonces TO service_role;

ALTER TABLE public.streamtxc_live_nonces ENABLE ROW LEVEL SECURITY;