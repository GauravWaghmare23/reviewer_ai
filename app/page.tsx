import { Suspense, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  GitBranch,
  GitPullRequest,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
  Bug,
  FileCode2,
  Search,
  MessageSquareText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { requireAuth, requireUnAuth } from "@/utils/auth-utils";

const features = [
  {
    icon: GitPullRequest,
    title: "Intelligent PR Reviews",
    description:
      "Automatically analyze pull requests and understand code changes with AI-powered insights.",
  },
  {
    icon: Bug,
    title: "Catch Bugs Earlier",
    description:
      "Identify potential bugs, logical errors, and suspicious code patterns before they reach production.",
  },
  {
    icon: ShieldCheck,
    title: "Improve Code Quality",
    description:
      "Get actionable suggestions for cleaner, more maintainable, and reliable code.",
  },
  {
    icon: FileCode2,
    title: "Understand Code Changes",
    description:
      "Get clear explanations of complex code modifications and their potential impact.",
  },
  {
    icon: Zap,
    title: "Faster Development",
    description:
      "Reduce manual review effort and focus on building features that matter.",
  },
  {
    icon: MessageSquareText,
    title: "Actionable Feedback",
    description:
      "Receive structured review comments that help developers understand and fix issues.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect GitHub",
    description:
      "Authorize Reviewer AI to access the repositories you want to review.",
  },
  {
    number: "02",
    title: "Select a Pull Request",
    description:
      "Choose a repository and pull request for intelligent code analysis.",
  },
  {
    number: "03",
    title: "Get AI Insights",
    description:
      "Receive useful feedback, potential bug reports, and code improvement suggestions.",
  },
];

/* ---------- presentation-only data & helpers ---------- */

// Bento-style spans so the feature cards are not all identical.
const featureSpans = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
];

const diffLines = [
  {
    n: "41",
    t: "ctx",
    c: "export async function refreshSession(token: string) {",
  },
  { n: "42", t: "del", c: "  const res = await fetch(AUTH_URL);" },
  { n: "42", t: "add", c: "  const res = await fetch(AUTH_URL, {" },
  { n: "43", t: "add", c: '    method: "POST", body: token,' },
  { n: "44", t: "add", c: "  });" },
  { n: "45", t: "flag", c: "  return res.json();" },
  { n: "46", t: "ctx", c: "}" },
];

const rowStyle: Record<string, string> = {
  ctx: "text-zinc-500",
  add: "bg-emerald-500/10 text-emerald-200/90",
  del: "bg-red-500/10 text-red-200/80",
  flag: "bg-emerald-500/10 text-emerald-200/90 shadow-[inset_2px_0_0_#a78bfa]",
};

const marker: Record<string, string> = {
  ctx: " ",
  add: "+",
  del: "−",
  flag: "+",
};

function FeatureArt({ index }: { index: number }) {
  if (index === 0) {
    const rows = [
      [
        "auth/session.ts",
        "2 issues",
        "text-amber-300 border-amber-400/20 bg-amber-400/10",
      ],
      [
        "api/token.ts",
        "clean",
        "text-emerald-300 border-emerald-400/20 bg-emerald-400/10",
      ],
      [
        "lib/validate.ts",
        "1 suggestion",
        "text-violet-300 border-violet-400/20 bg-violet-400/10",
      ],
    ];
    return (
      <div className="mt-8 divide-y divide-white/6 overflow-hidden rounded-xl border border-white/8 bg-black/30 font-mono text-xs">
        {rows.map(([file, label, tone]) => (
          <div
            key={file}
            className="flex items-center justify-between gap-3 px-4 py-2.5"
          >
            <span className="flex items-center gap-2 truncate text-zinc-400">
              <FileCode2 size={13} className="shrink-0 text-zinc-600" />
              {file}
            </span>
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] ${tone}`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="mt-8 rounded-xl border border-white/8 bg-black/30 p-4 font-mono text-xs">
        <div className="mb-3 flex items-center justify-between text-zinc-500">
          <span>Change impact</span>
          <span>
            <span className="text-emerald-400">+128</span>{" "}
            <span className="text-red-400">−34</span>
          </span>
        </div>
        <div className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
          <span className="w-[78%] rounded-full bg-emerald-400/70" />
          <span className="w-[22%] rounded-full bg-red-400/70" />
        </div>
      </div>
    );
  }

  return null;
}

function ReviewPreview() {
  return (
    <div className="relative mx-auto w-full max-w-2xl lg:mx-0 lg:max-w-none">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 rounded-full bg-violet-600/10 blur-3xl"
      />

      {/* Animated hairline border */}
      <div
        className="rl-ring rl-in relative rounded-2xl p-px shadow-2xl shadow-black/60"
        style={{ "--d": "300ms" } as CSSProperties}
      >
        <div className="relative overflow-hidden rounded-[15px] bg-[#111116]">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                <GitPullRequest size={19} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  Pull Request #128
                </p>
                <p className="truncate text-xs text-zinc-500">
                  reviewer-ai / backend-api
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden items-center gap-1.5 rounded-md border border-white/8 bg-white/3 px-2 py-1 font-mono text-[11px] text-zinc-400 sm:flex">
                <GitBranch size={12} className="text-zinc-500" />
                feat/auth-refactor
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <span className="rl-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Open
              </span>
            </div>
          </div>

          <div className="space-y-5 p-4 sm:p-5">
            {/* Summary */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-zinc-200">
                  AI Review Summary
                </p>
                <span className="flex items-center gap-1 text-xs text-violet-400">
                  <Sparkles size={13} /> AI Generated
                </span>
              </div>

              <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
                <p className="text-sm leading-6 text-zinc-300">
                  The pull request introduces changes to the authentication
                  module. The overall implementation looks structured, but a few
                  areas may need attention before merging.
                </p>
              </div>
            </div>

            {/* Diff panel */}
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0c0c10]">
              <div className="flex items-center justify-between border-b border-white/8 px-3.5 py-2 font-mono text-[11px]">
                <span className="flex items-center gap-2 text-zinc-300">
                  <FileCode2 size={13} className="text-zinc-500" />
                  src/auth/session.ts
                </span>
                <span>
                  <span className="text-emerald-400">+4</span>{" "}
                  <span className="text-red-400">−1</span>
                </span>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-104 py-1 font-mono text-[11.5px] leading-6">
                  {diffLines.map((l, i) => (
                    <div key={i}>
                      <div className={`flex ${rowStyle[l.t]}`}>
                        <span className="w-9 shrink-0 select-none pr-2 text-right text-zinc-600">
                          {l.n}
                        </span>
                        <span className="w-4 shrink-0 select-none text-center opacity-70">
                          {marker[l.t]}
                        </span>
                        <span className="whitespace-pre pr-3">{l.c}</span>
                      </div>

                      {l.t === "flag" && (
                        <div className="mx-3 my-1.5 flex items-start gap-2 rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-2 font-sans text-xs leading-5 text-violet-100">
                          <Sparkles
                            size={13}
                            className="mt-1 shrink-0 text-violet-300"
                          />
                          <span>
                            Check{" "}
                            <code className="rounded bg-white/10 px-1 font-mono text-[11px]">
                              res.ok
                            </code>{" "}
                            before parsing the response.
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/2 p-3">
                <p className="text-2xl font-bold text-white">02</p>
                <p className="mt-1 text-xs text-zinc-500">Potential bugs</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/2 p-3">
                <p className="text-2xl font-bold text-white">04</p>
                <p className="mt-1 text-xs text-zinc-500">Suggestions</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/2 p-3">
                <p className="text-2xl font-bold text-white">01</p>
                <p className="mt-1 text-xs text-zinc-500">Security concern</p>
              </div>
            </div>

            {/* Comments */}
            <div>
              <p className="mb-3 text-sm font-semibold text-zinc-200">
                Review Comments
              </p>

              <div className="space-y-3">
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3">
                  <div className="mb-2 flex items-center gap-2">
                    <Bug size={14} className="text-red-400" />
                    <span className="text-xs font-semibold text-red-400">
                      Potential issue
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300">
                    Missing error handling may cause unexpected behavior when
                    the authentication request fails.
                  </p>
                </div>

                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                  <div className="mb-2 flex items-center gap-2">
                    <ShieldCheck size={14} className="text-amber-400" />
                    <span className="text-xs font-semibold text-amber-400">
                      Improvement
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300">
                    Consider validating the input before processing the request.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xs text-zinc-500">
                Example interface preview
              </span>
              <span className="flex items-center gap-1 text-xs text-emerald-400">
                <CheckCircle2 size={13} /> Review complete
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating quality chip (large screens only) */}
      <div
        className="rl-in absolute -bottom-7 -left-10 hidden lg:block"
        style={{ "--d": "700ms" } as CSSProperties}
      >
        <div className="rl-float flex items-center gap-3 rounded-xl border border-white/10 bg-[#15151D]/95 px-4 py-3 shadow-xl shadow-black/50 backdrop-blur">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="rgba(255,255,255,.08)"
              strokeWidth="4"
            />
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="77.2 94.2"
              transform="rotate(-90 20 20)"
            />
          </svg>
          <div>
            <p className="text-sm font-semibold text-white">Code quality</p>
            <p className="text-xs text-zinc-500">Good · 82 / 100</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const css = `
@property --rl-a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }

.rl-grid {
  background-image:
    linear-gradient(to right, rgba(255,255,255,.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #000 25%, transparent 75%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #000 25%, transparent 75%);
}

@keyframes rl-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes rl-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes rl-pulse { 0% { box-shadow: 0 0 0 0 rgba(52,211,153,.55); } 70%, 100% { box-shadow: 0 0 0 7px rgba(52,211,153,0); } }
@keyframes rl-spin { to { --rl-a: 360deg; } }
@keyframes rl-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* Hero entrance: one orchestrated sequence */
.rl-in { opacity: 0; animation: rl-rise .85s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
.rl-float { animation: rl-float 7s ease-in-out infinite; }
.rl-dot { animation: rl-pulse 2.4s ease-out infinite; }
.rl-ring {
  background:
    conic-gradient(from var(--rl-a), transparent 0 72%, rgba(167,139,250,.85) 86%, transparent 100%),
    rgba(255,255,255,.09);
  animation: rl-spin 9s linear infinite;
}

/* Scroll-driven reveals (progressive enhancement, no JS) */
@supports (animation-timeline: view()) {
  .rl-reveal { opacity: 0; animation: rl-rise linear both; animation-timeline: view(); animation-range: entry 5% entry 40%; }
  .rl-line { transform-origin: left; animation: rl-grow linear both; animation-timeline: view(); animation-range: entry 20% cover 45%; }
}

@media (hover: none) { .rl-learn { opacity: 1 !important; } }

@media (prefers-reduced-motion: reduce) {
  .rl-in, .rl-reveal, .rl-float, .rl-dot, .rl-ring, .rl-line {
    animation: none !important; opacity: 1 !important; transform: none !important;
  }
  * { scroll-behavior: auto !important; }
}
`;

const eyebrow = "mb-4 text-sm font-medium text-violet-400";

async function HomeContent(){
  await requireUnAuth()
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] text-white selection:bg-violet-500/30 scroll-smooth">
      <style>{css}</style>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/6 bg-[#09090b]/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 lg:px-8">
          <Link
            href="/landing"
            className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_8px_20px_-6px_rgba(124,58,237,.7)] transition-transform duration-300 group-hover:-rotate-6">
              <Code2 size={21} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Reviewer<span className="text-violet-500">AI</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            {[
              ["#features", "Features"],
              ["#workflow", "How it works"],
              ["#about", "About"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="relative py-1 transition hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-violet-400 after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden text-sm text-zinc-300 transition hover:text-white sm:block"
            >
              Sign in
            </Link>

            <Link href="/login">
              <Button className="bg-violet-600 shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_8px_24px_-10px_rgba(139,92,246,.8)] transition duration-200 hover:bg-violet-500 active:scale-[.97]">
                Get started <ArrowUpRight className="ml-1" size={16} />
              </Button>
            </Link>
          </div>
        </nav>

        {/* Mobile navigation: always-visible link row, no JS required */}
        <div className="flex gap-2 overflow-x-auto border-t border-white/6 px-6 py-2 text-sm text-zinc-400 scrollbar-none md:hidden">
          {[
            ["#features", "Features"],
            ["#workflow", "How it works"],
            ["#about", "About"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="shrink-0 rounded-full border border-white/8 bg-white/3 px-3.5 py-1.5 transition active:scale-95 active:bg-white/10"
            >
              {label}
            </Link>
          ))}
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-16 lg:px-8 lg:pb-36 lg:pt-28">
        <div
          aria-hidden
          className="rl-grid pointer-events-none absolute inset-x-0 top-0 h-152"
        />
        <div className="pointer-events-none absolute left-1/2 top-0 h-125 w-200 max-w-full -translate-x-1/2 rounded-full bg-violet-600/9 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-14">
          <div>
            <div
              className="rl-in mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/8 px-4 py-2 text-sm text-violet-300 transition hover:border-violet-400/40"
              style={{ "--d": "0ms" } as CSSProperties}
            >
              <Sparkles size={15} />
              AI-powered code review assistant
              <ChevronRight size={15} />
            </div>

            <h1
              className="rl-in max-w-2xl text-[2.9rem] font-bold leading-[1.06] tracking-tight sm:text-6xl xl:text-[4.1rem]"
              style={{ "--d": "100ms" } as CSSProperties}
            >
              Ship better code.
              <br />
              <span className="bg-linear-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Review smarter.
              </span>
            </h1>

            <p
              className="rl-in mt-8 max-w-xl text-lg leading-8 text-zinc-400"
              style={{ "--d": "200ms" } as CSSProperties}
            >
              Your intelligent AI code reviewer for GitHub. Analyze pull
              requests, discover potential bugs, understand code changes, and
              improve code quality before every merge.
            </p>

            <div
              className="rl-in mt-10 flex flex-wrap gap-4"
              style={{ "--d": "300ms" } as CSSProperties}
            >
              <Link href="/login" className="group">
                <Button
                  size="lg"
                  className="h-12 bg-violet-600 px-7 text-base shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_12px_32px_-10px_rgba(139,92,246,.8)] transition duration-200 hover:bg-violet-500 active:scale-[.97]"
                >
                  Start reviewing{" "}
                  <ArrowRight
                    className="ml-2 transition-transform duration-200 group-hover:translate-x-1"
                    size={18}
                  />
                </Button>
              </Link>

              <Link href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/10 bg-white/3 px-7 text-base text-white transition duration-200 hover:border-white/20 hover:bg-white/10 hover:text-white active:scale-[.97]"
                >
                  Explore features
                </Button>
              </Link>
            </div>

            <div
              className="rl-in mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-500"
              style={{ "--d": "400ms" } as CSSProperties}
            >
              <span className="flex items-center gap-2">
                <Check size={15} className="text-violet-400" />
                GitHub integration
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-violet-400" />
                AI-powered insights
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-violet-400" />
                Developer focused
              </span>
            </div>
          </div>

          <ReviewPreview />
        </div>
      </section>

      {/* Technology strip */}
      <section className="border-y border-white/6 bg-white/1.5 px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-5 text-sm text-zinc-500">
          <span className="font-medium tracking-wide">
            Built for modern development
          </span>
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <span className="flex items-center gap-2 text-zinc-300 transition hover:text-white">
            <SiGithub size={18} /> GitHub
          </span>
          <span className="flex items-center gap-2 text-zinc-300 transition hover:text-white">
            <GitBranch size={18} /> Pull Requests
          </span>
          <span className="flex items-center gap-2 text-zinc-300 transition hover:text-white">
            <Terminal size={18} /> Developer Workflow
          </span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-28 px-6 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rl-reveal max-w-2xl">
            <p className={eyebrow}>Features</p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Everything your code review needs.
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Spend less time searching for problems and more time building
              reliable software.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#12121a]/70 p-7 transition duration-300 hover:-translate-y-0.5 hover:border-violet-500/30 hover:bg-violet-500/4 ${featureSpans[index]}`}
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-400/60 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-400 transition duration-300 group-hover:scale-105 group-hover:bg-violet-500/20">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-lg font-semibold">{feature.title}</h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-zinc-400">
                    {feature.description}
                  </p>

                  <FeatureArt index={index} />

                  <div className="rl-learn mt-auto flex translate-y-1 items-center gap-2 pt-6 text-sm font-medium text-violet-400 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Learn more <ArrowRight size={15} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section
        id="workflow"
        className="scroll-mt-28 border-y border-white/6 bg-[#0d0d11] px-6 py-28 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="rl-reveal max-w-2xl">
            <p className={eyebrow}>How it works</p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Three steps to smarter reviews.
            </h2>

            <p className="mt-6 text-lg text-zinc-400">
              A simple workflow that fits naturally into your existing GitHub
              development process.
            </p>
          </div>

          <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {/* Connector (desktop) */}
            <div
              aria-hidden
              className="rl-line absolute top-7 hidden h-px bg-linear-to-r from-violet-500/70 via-violet-400/30 to-violet-500/70 md:left-7 md:right-[calc(33.333%-1.75rem)] md:block"
            />

            {steps.map((step, i) => (
              <div key={step.number} className="rl-reveal relative">
                {/* Connector (mobile) */}
                {i < steps.length - 1 && (
                  <div
                    aria-hidden
                    className="absolute left-7 top-14 -bottom-10 w-px bg-linear-to-b from-violet-500/50 to-violet-500/10 md:hidden"
                  />
                )}

                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-violet-500/30 bg-[#0d0d11] font-mono text-sm font-semibold text-violet-300 shadow-[0_0_0_6px_#0d0d11,0_0_24px_-4px_rgba(139,92,246,.45)]">
                  {step.number}
                </div>

                <div className="group mt-6 rounded-2xl border border-white/8 bg-white/2 p-7 transition duration-300 hover:border-violet-500/25 hover:bg-violet-500/3">
                  <h3 className="text-xl font-semibold">{step.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="scroll-mt-28 px-6 py-28 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-500/20 bg-linear-to-br from-violet-950/60 via-[#151020] to-[#0d0d11] px-8 py-16 text-center sm:px-16">
          <div
            aria-hidden
            className="rl-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 max-w-full -translate-x-1/2 rounded-full bg-violet-500/15 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
              <Sparkles size={27} />
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Make every review count.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              Bring intelligent code reviews into your GitHub workflow. Catch
              issues earlier and build with confidence.
            </p>

            <Link href="/login" className="group mt-9 inline-block">
              <Button
                size="lg"
                className="h-12 bg-violet-600 px-8 text-base shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_12px_32px_-10px_rgba(139,92,246,.8)] transition duration-200 hover:bg-violet-500 active:scale-[.97]"
              >
                Get started with GitHub
                <ArrowUpRight
                  className="ml-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  size={18}
                />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link href="/landing" className="text-lg font-bold">
            Reviewer<span className="text-violet-500">AI</span>
          </Link>

          <p className="text-center text-sm text-zinc-500">
            Intelligent code reviews. Better software.
          </p>

          <Link
            href="/login"
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            Sign in <ArrowUpRight size={15} />
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600">
          © 2026 Reviewer AI. All rights reserved.
        </p>
      </footer>
    </main>
  )
}

export default async function Home() {
  return (
    <Suspense fallback={<p>Loading landing page...</p>}>
      <HomeContent />
    </Suspense>
  );
}
