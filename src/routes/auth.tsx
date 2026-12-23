import { createFileRoute } from "@tanstack/react-router";
import { HonestMoneySignIn } from "@/components/site/HonestMoneySignIn";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/auth")({
  head: () => {
    const title = "Sign in — TEXITcoin";
    const description =
      "Staff sign-in for TEXITcoin.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: AuthPage,
});

function AuthPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-md px-6">
          <h1 className="font-display text-4xl font-bold">Sign in</h1>
          <p className="mt-3 text-muted-foreground">
            Staff access. Sign in with your Honest Money account.
          </p>
          <div className="mt-8">
            <HonestMoneySignIn />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
