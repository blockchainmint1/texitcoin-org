import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { redeemSsoTicket } from "@/lib/sso.functions";
import { clearForceLogin } from "@/components/site/HonestMoneySignIn";

export const Route = createFileRoute("/sso")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>): { token?: string | undefined } => ({
    token: typeof s["token"] === "string" ? s["token"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Signing you in — TEXITcoin" },
      { name: "description", content: "Completing your Honest Money sign-in to TEXITcoin." },
      { property: "og:title", content: "Signing you in — TEXITcoin" },
      { property: "og:description", content: "Completing your Honest Money sign-in to TEXITcoin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SsoReturn,
});

function SsoReturn() {
  const { token } = Route.useSearch();
  const redeem = useServerFn(redeemSsoTicket);
  const [error, setError] = useState<string | null>(null);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    if (!token) { setError("Missing sign-in ticket."); return; }
    (async () => {
      const hm = (window as unknown as { honestMoney?: { ref?: () => string } }).honestMoney;
      const ref = hm?.ref?.() || undefined;
      const r = await redeem({ data: { token, ref } }).catch(() => null);
      if (!r || !r.ok) { setError(r && !r.ok ? r.error : "Sign-in failed. Please try again."); return; }
      const { error: e } = await supabase.auth.verifyOtp({ token_hash: r.tokenHash, type: "magiclink" });
      if (e) { setError("We couldn't finish signing you in. Please try again."); return; }
      clearForceLogin();
      // Popup flow: the session is shared via storage, so steer the opener and close.
      if (window.opener && !window.opener.closed) {
        try { window.opener.location.replace(r.next); window.close(); return; } catch { /* fall through */ }
      }
      window.location.replace(r.next);
    })();
  }, [token, redeem]);

  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-4 py-24 text-foreground">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-8 text-center">
        {error ? (
          <>
            <h1 className="text-xl font-bold text-foreground">Sign-in didn't work</h1>
            <p className="mt-2 text-sm text-destructive">{error}</p>
            <Link to="/auth" className="mt-6 inline-block text-sm font-medium text-primary underline">Try again</Link>
          </>
        ) : (
          <>
            <h1 className="text-xl font-bold text-foreground">Signing you in…</h1>
            <p className="mt-2 text-sm text-muted-foreground">Confirming your Honest Money account.</p>
          </>
        )}
      </div>
    </section>
  );
}
