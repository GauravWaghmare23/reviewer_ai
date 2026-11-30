"use client";

import { useState, type CSSProperties } from "react";
import { signIn } from "@/lib/auth-client";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Button } from "@/components/ui/button";
import { Code2, GitPullRequest, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

const css = `
@property --rg-a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }

.rg-grid {
  background-image:
    linear-gradient(to right, rgba(255,255,255,.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.04) 1px, transparent 1px);
  background-size: 48px 48px;
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 30% 30%, #000 20%, transparent 75%);
  mask-image: radial-gradient(ellipse 80% 70% at 30% 30%, #000 20%, transparent 75%);
}

@keyframes rg-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes rg-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes rg-spin { to { transform: rotate(360deg); } }
@keyframes rg-angle { to { --rg-a: 360deg; } }
@keyframes rg-pulse { 0% { box-shadow: 0 0 0 0 rgba(167,139,250,.6); } 70%, 100% { box-shadow: 0 0 0 7px rgba(167,139,250,0); } }
@keyframes rg-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }

.rg-in { opacity: 0; animation: rg-rise .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
.rg-float { animation: rg-float 7s ease-in-out infinite; }
.rg-spinner { animation: rg-spin .8s linear infinite; }
.rg-live { animation: rg-pulse 2.2s ease-out infinite; }
.rg-bar { transform-origin: left; animation: rg-fill 1.4s cubic-bezier(.3,.7,.2,1) .9s both; }
.rg-ring {
  background:
    conic-gradient(from var(--rg-a), transparent 0 70%, rgba(167,139,250,.8) 86%, transparent 100%),
    rgba(255,255,255,.09);
  animation: rg-angle 9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .rg-in, .rg-float, .rg-live, .rg-bar, .rg-ring { animation: none !important; opacity: 1 !important; transform: none !important; }
  .rg-spinner { animation-duration: 2s; }
}
`;

const stages = [
  { label: "Understand", state: "done" },
  { label: "Review", state: "done" },
  { label: "Improve", state: "active" },
  { label: "Merge", state: "todo" },
];

const LoginUI = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGithubLogin = async () => {
    setIsLoading(true);

    try {
      await signIn.social({
        provider: "github",
        callbackURL: "/",
      });
    } catch (error) {
      console.error("Login error:", error);
      setIsLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-[#09090b] text-white selection:bg-violet-500/30 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr]">
      <style>{css}</style>

      {/* Left Section */}
      <section className="relative hidden flex-col justify-between overflow-hidden border-r border-white/8 bg-[#0c0c10] p-10 md:flex lg:p-14">
        <div
          aria-hidden
          className="rg-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-violet-600/12 blur-[120px]"
        />

        <Link
          href="/"
          className="group relative flex w-fit items-center gap-2.5 rounded-lg text-2xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_8px_20px_-6px_rgba(124,58,237,.7)] transition-transform duration-300 group-hover:-rotate-6">
            <Code2 size={21} />
          </span>
          <span className="tracking-tight">
            Reviewer<span className="text-violet-500">AI</span>
          </span>
        </Link>

        <div className="relative max-w-lg py-12">
          <div
            className="rg-in mb-6 flex items-center gap-2 text-sm text-violet-400"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            <Sparkles size={18} />
            Intelligent code reviews
          </div>

          <h1
            className="rg-in text-5xl font-bold leading-[1.08] tracking-tight xl:text-6xl"
            style={{ "--d": "100ms" } as CSSProperties}
          >
            Understand.
            <br />
            Review.
            <br />
            <span className="text-violet-500">Improve.</span>
            <br />
            Merge.
          </h1>

          <p
            className="rg-in mt-6 max-w-md text-lg leading-relaxed text-zinc-400"
            style={{ "--d": "200ms" } as CSSProperties}
          >
            Your AI-powered code review assistant. Analyze pull requests,
            discover potential bugs, and improve your development workflow.
          </p>

          <div
            className="rg-in mt-10 space-y-5"
            style={{ "--d": "300ms" } as CSSProperties}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10">
                <GitPullRequest className="text-violet-400" size={20} />
              </div>
              <div>
                <h3 className="font-semibold">Smart PR Reviews</h3>
                <p className="text-sm text-zinc-500">
                  Get intelligent feedback on your pull requests.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10">
                <ShieldCheck className="text-violet-400" size={20} />
              </div>
              <div>
                <h3 className="font-semibold">Find Potential Issues</h3>
                <p className="text-sm text-zinc-500">
                  Identify bugs and code quality problems.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Review-in-progress visual (large screens) */}
        <div className="relative hidden lg:block">
          <div
            className="rg-in rg-ring rounded-xl p-px shadow-2xl shadow-black/50"
            style={{ "--d": "450ms" } as CSSProperties}
          >
            <div className="rg-float overflow-hidden rounded-[11px] bg-[#111116]">
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                <span className="flex items-center gap-2 text-sm font-medium text-zinc-200">
                  <GitPullRequest size={15} className="text-violet-400" />
                  Pull Request #128
                </span>
                <span className="flex items-center gap-2 text-xs text-violet-300">
                  <span className="rg-live h-1.5 w-1.5 rounded-full bg-violet-400" />
                  Reviewing
                </span>
              </div>

              <div className="py-2 font-mono text-[11.5px] leading-6">
                <div className="flex text-zinc-500">
                  <span className="w-10 select-none pr-2 text-right text-zinc-600">
                    41
                  </span>
                  <span className="w-4 text-center"> </span>
                  <span className="whitespace-pre">
                    {"export async function refreshSession() {"}
                  </span>
                </div>
                <div className="flex bg-emerald-500/10 text-emerald-200/90 shadow-[inset_2px_0_0_#a78bfa]">
                  <span className="w-10 select-none pr-2 text-right text-zinc-600">
                    42
                  </span>
                  <span className="w-4 text-center opacity-70">+</span>
                  <span className="whitespace-pre">
                    {"  return res.json();"}
                  </span>
                </div>
                <div className="mx-3 my-1.5 flex items-start gap-2 rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-2 font-sans text-xs leading-5 text-violet-100">
                  <Sparkles
                    size={13}
                    className="mt-1 shrink-0 text-violet-300"
                  />
                  Check the response status before parsing.
                </div>
              </div>

              <div className="border-t border-white/8 px-4 py-3">
                <div className="grid grid-cols-4 gap-1.5">
                  {stages.map((s) => (
                    <div key={s.label}>
                      <div className="h-1 overflow-hidden rounded-full bg-white/8">
                        {s.state !== "todo" && (
                          <div
                            className={`rg-bar h-full w-full rounded-full ${
                              s.state === "done"
                                ? "bg-violet-500"
                                : "bg-violet-400/60"
                            }`}
                            style={
                              s.state === "active"
                                ? { width: "55%" }
                                : undefined
                            }
                          />
                        )}
                      </div>
                      <p
                        className={`mt-2 text-[11px] ${
                          s.state === "todo" ? "text-zinc-600" : "text-zinc-300"
                        }`}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="relative mt-10 text-sm text-zinc-600 lg:mt-8">
          Understand. Review. Improve. Merge.
        </p>
      </section>

      {/* Right Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-12">
        {/* Soft glow: visible mainly on mobile where the branding panel is hidden */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-96 max-w-full -translate-x-1/2 rounded-full bg-violet-600/10 blur-[110px] md:hidden"
        />

        <div className="relative w-full max-w-md">
          <div className="mb-10 text-center md:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-2xl font-bold"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_8px_20px_-6px_rgba(124,58,237,.7)]">
                <Code2 size={21} />
              </span>
              <span className="tracking-tight">
                Reviewer<span className="text-violet-500">AI</span>
              </span>
            </Link>
          </div>

          <div
            className="rg-in mb-8"
            style={{ "--d": "50ms" } as CSSProperties}
          >
            <h2 className="text-3xl font-bold tracking-tight">
              Welcome to Reviewer AI
            </h2>

            <p className="mt-3 text-zinc-400">
              Sign in with your GitHub account to get started.
            </p>
          </div>

          <div
            className="rg-in relative overflow-hidden rounded-2xl border border-white/10 bg-[#15151D]/70 p-6 shadow-2xl shadow-black/40"
            style={{ "--d": "150ms" } as CSSProperties}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-400/50 to-transparent"
            />

            <Button
              onClick={handleGithubLogin}
              disabled={isLoading}
              aria-busy={isLoading}
              className="h-12 w-full bg-white text-black shadow-[0_8px_24px_-10px_rgba(255,255,255,.35)] transition duration-200 hover:bg-zinc-200 focus-visible:ring-2 focus-visible:ring-violet-400/70 active:scale-[.985] disabled:cursor-wait disabled:opacity-80"
            >
              <SiGithub size={20} />
              {isLoading ? "Connecting to GitHub..." : "Continue with GitHub"}
              {isLoading && (
                <span
                  aria-hidden
                  className="rg-spinner ml-1 inline-block h-4 w-4 rounded-full border-2 border-black/20 border-t-black"
                />
              )}
            </Button>

            <p className="mt-6 text-center text-xs leading-relaxed text-zinc-500">
              By continuing, you agree to use Reviewer AI responsibly and
              authorize the requested GitHub access.
            </p>
          </div>

          <p
            className="rg-in mt-8 text-center text-sm text-zinc-500"
            style={{ "--d": "250ms" } as CSSProperties}
          >
            New to Reviewer AI?{" "}
            <Link
              href="/"
              className="text-violet-400 underline-offset-4 transition hover:text-violet-300 hover:underline"
            >
              Learn more
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default LoginUI;
