-- One-time numbers from Honest Money sign-in tickets, so a ticket cannot be used twice.
CREATE TABLE IF NOT EXISTS public.sso_nonces (
  nonce text PRIMARY KEY,
  member_id text,
  used_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.sso_nonces TO service_role;
ALTER TABLE public.sso_nonces ENABLE ROW LEVEL SECURITY;
