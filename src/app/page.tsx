import { headers } from "next/headers";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { FlagStripe, Shield } from "@/components/flag-stripe";
import { NairobiSkyline } from "@/components/nairobi-skyline";
import { auth } from "@/lib/auth";

// ─────────────────────────────────────────────────────────────
// Palette — one warm ground, one deep green, one ochre accent
// ink #16130e · paper #f4efe4 · green #0f4d2e · ochre #c8862a · red #a3241c
// ─────────────────────────────────────────────────────────────
const ink = "text-[#16130e]";
const paper = "bg-[#f4efe4]";

// ─────────────────────────────────────────────────────────────
// Button — letterpress offset, no blur
// ─────────────────────────────────────────────────────────────
type ButtonProps = {
  variant?: "ink" | "ochre" | "outline";
  href: string;
  external?: boolean;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "children">;

function Button({
  variant = "ink",
  href,
  external,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center border border-[#16130e] px-6 py-3.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe4] focus-visible:ring-[#0f4d2e]";

  const variants = {
    // solid ink, offset green shadow — the primary action
    ink:
      "bg-[#16130e] text-[#f4efe4] shadow-[4px_4px_0_0_#0f4d2e] hover:shadow-[2px_2px_0_0_#0f4d2e] hover:translate-x-[2px] hover:translate-y-[2px]",
    // ochre fill, offset ink shadow — the secondary / demo action
    ochre:
      "bg-[#c8862a] text-[#16130e] shadow-[4px_4px_0_0_#16130e] hover:shadow-[2px_2px_0_0_#16130e] hover:translate-x-[2px] hover:translate-y-[2px]",
    // hairline outline — tertiary
    outline:
      "bg-transparent text-[#16130e] shadow-[4px_4px_0_0_#16130e] hover:bg-[#16130e] hover:text-[#f4efe4] hover:shadow-[2px_2px_0_0_#16130e] hover:translate-x-[2px] hover:translate-y-[2px]",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────
const specs = [
  { k: "Framework", v: "Next.js 16 · RSC" },
  { k: "Auth", v: "better-auth" },
  { k: "Database", v: "Neon + Drizzle" },
  { k: "Runtime", v: "Node · your VPS" },
  { k: "Sidecar", v: "Go · sub-ms cache" },
  { k: "CI/CD", v: "GitHub Actions · VPS" },
  { k: "TLS", v: "Caddy · auto-HTTPS" },
];

const stats = [
  { value: "1", label: "command to ship" },
  { value: "0s", label: "downtime deploys" },
  { value: "$5", label: "vps a month" },
  { value: "100%", label: "yours" },
];

const features = [
  {
    n: "01",
    title: "Auth, wired not stubbed",
    body: "better-auth with email + password and sessions persisted in Postgres. Sign-up, sessions, sign-out — working on first run.",
    accent: "bg-[#16130e]",
  },
  {
    n: "02",
    title: "Serverless Postgres",
    body: "Neon + Drizzle ORM. A typed schema and one-command migrations with db:push. Real full-stack CRUD out of the box.",
    accent: "bg-[#a3241c]",
  },
  {
    n: "03",
    title: "Deploy to your VPS",
    body: "One committed nextdeploy.yml. Zero-downtime ships that health-check before the traffic flips, instant rollbacks, HTTPS via Caddy.",
    accent: "bg-[#0f4d2e]",
  },
];

const ticker = [
  "Silicon Savannah",
  "Konza Technopolis",
  "iHub",
  "Nairobi CBD",
  "M-Pesa scale",
  "Own your server",
  "No lock-in",
  "No surprise bills",
];

// ─────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────
export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div
      className={`relative min-h-screen ${paper} ${ink} antialiased`}
      style={{
        // subtle paper grain — SVG turbulence, no image request
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.09 0 0 0 0 0.07 0 0 0 0 0.05 0 0 0 0.035 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    >
      <FlagStripe />

      {/* Nav — hairline rule, editorial masthead */}
      <header className="border-b border-[#16130e]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <Shield className="h-8 w-7 transition-transform group-hover:-rotate-6" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg font-semibold tracking-tight">
                NextDeploy
              </span>
              <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-[#16130e]/50">
                Nairobi · est. 2025
              </span>
            </div>
          </Link>
          <nav className="flex items-center gap-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em]">
            <Button
              variant="outline"
              href="https://yatba.org/routes-demo"
              external
              className="hidden sm:inline-flex"
            >
              Demo ↗
            </Button>
            {session ? (
              <Button variant="ink" href="/dashboard">
                Dashboard →
              </Button>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="hidden px-4 py-2 text-[#16130e]/60 transition-colors hover:text-[#16130e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f4d2e] sm:inline-flex"
                >
                  Sign in
                </Link>
                <Button variant="ink" href="/sign-up">
                  Get started
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#16130e]/15">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-12">
          {/* Left — the pitch, set like a poster */}
          <div className="relative border-[#16130e]/15 px-5 py-14 lg:col-span-7 lg:border-r lg:py-24 lg:pl-8 lg:pr-12">
            {/* marginalia: vertical rule + numbering */}
            <div className="absolute left-0 top-24 hidden h-24 w-px bg-[#16130e]/30 lg:block" />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#16130e]/55">
              <span className="font-semibold text-[#a3241c]">01 / Deploy</span>
              <span className="h-px w-6 bg-[#16130e]/30" />
              <span>CI/CD live · Go sidecar</span>
              <span className="h-px w-6 bg-[#16130e]/30" />
              <span>01°17′S · 36°49′E</span>
            </div>

            <h1 className="mt-8 font-serif text-[2.75rem] font-semibold leading-[0.92] tracking-[-0.02em] sm:text-6xl lg:text-[4.75rem]">
              Ship full-stack nextjs
              <br />
              apps to any vps
              <br />
              you{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#0f4d2e]">
                  actually own.
                </span>
                {/* hand-drawn underline, offset */}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 z-0 h-3 w-full bg-[#c8862a]/40"
                />
              </span>
            </h1>

            <p className="mt-8 max-w-md text-lg leading-relaxed text-[#16130e]/70">
              Next.js, auth and Postgres — wired, not stubbed — shipped to your
              own VPS with a single command. No platform in the middle, no
              lock-in, no surprise bill.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="ink" href={session ? "/dashboard" : "/sign-up"}>
                {session ? "Open dashboard →" : "Get started free →"}
              </Button>
              <Button
                variant="ochre"
                href="https://yatba.org/routes-demo"
                external
              >
                Live demo ↗
              </Button>
              <Button
                variant="outline"
                href="https://github.com/aynaash/nextdeploy-template"
                external
              >
                Source code ↗
              </Button>
            </div>
          </div>

          {/* Right — the manifest, as a tipped-in card */}
          <div className="relative flex flex-col justify-between bg-[#0f4d2e] px-5 py-12 text-[#f4efe4] lg:col-span-5 lg:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(200,134,42,0.18),transparent_60%)]" />
            <div className="relative">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#f4efe4]/50">
                {"// the stack"}
              </p>
              <dl className="mt-6 divide-y divide-[#f4efe4]/10 font-mono text-sm">
                {specs.map((s) => (
                  <div
                    key={s.k}
                    className="flex items-center justify-between py-3.5"
                  >
                    <dt className="uppercase tracking-[0.18em] text-[#f4efe4]/50">
                      {s.k}
                    </dt>
                    <dd className="text-right text-[#f4efe4]/90">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <NairobiSkyline className="relative mt-10 h-16 w-full text-[#c8862a]/40" />
          </div>
        </div>
      </section>

      {/* Ticker — ochre bar, serif italic, not a solid red slab */}
      <div className="overflow-hidden border-b border-[#16130e]/15 bg-[#c8862a]">
        <div className="flex w-max animate-marquee py-3">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center font-serif text-sm italic tracking-tight text-[#16130e]"
            >
              {ticker.map((item) => (
                <li key={item} className="flex items-center">
                  <span className="px-6">{item}</span>
                  <span className="text-[#16130e]/40">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Stats — numbers set like pull quotes */}
      <section className="border-b border-[#16130e]/15">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-[#16130e]/15 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`group relative px-5 py-10 lg:px-8 ${i >= 2 ? "border-t border-[#16130e]/15 lg:border-t-0" : ""
                }`}
            >
              <div className="font-serif text-5xl font-semibold tracking-[-0.03em] text-[#0f4d2e] transition-colors group-hover:text-[#a3241c] lg:text-6xl">
                {s.value}
              </div>
              <div className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#16130e]/55">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features — hairline rows, marginalia numbers */}
      <section className="border-b border-[#16130e]/15">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline justify-between px-5 py-6 lg:px-8">
            <h2 className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#16130e]/55">
              {"// what you get"}
            </h2>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#16130e]/35">
              03 · included
            </span>
          </div>
          <ul>
            {features.map((f) => (
              <li
                key={f.n}
                className="group grid items-start gap-4 border-t border-[#16130e]/15 px-5 py-9 transition-colors hover:bg-[#16130e]/[0.03] lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-8"
              >
                <div className="flex items-center gap-4 lg:col-span-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-transform group-hover:scale-150 ${f.accent}`}
                  />
                  <span className="font-mono text-xs text-[#16130e]/40">
                    {f.n}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold tracking-tight lg:col-span-4 lg:text-3xl">
                  {f.title}
                </h3>
                <p className="max-w-xl leading-relaxed text-[#16130e]/70 lg:col-span-6">
                  {f.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Terminal — warm dark, ochre prompt, no glow */}
      <section className="border-b border-[#16130e]/15 bg-[#16130e] text-[#f4efe4]">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#f4efe4]/40">
            {"// the whole deploy"}
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl font-semibold leading-[1.05] tracking-tight lg:text-5xl">
            Three commands. Then it&rsquo;s just{" "}
            <em className="not-italic text-[#c8862a]">nextdeploy ship</em>.
          </h2>

          <div className="mt-10 max-w-3xl border border-[#f4efe4]/15 bg-[#0d0b08] shadow-[6px_6px_0_0_#0f4d2e]">
            <div className="flex items-center gap-2 border-b border-[#f4efe4]/10 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#a3241c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c8862a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#0f4d2e]" />
              <span className="ml-2 font-mono text-xs text-[#f4efe4]/40">
                ubuntu@nairobi — nextdeploy
              </span>
            </div>
            <pre className="overflow-x-auto px-5 py-5 font-mono text-sm leading-relaxed text-[#f4efe4]/80">
              <code>
                <span className="text-[#f4efe4]/35">
                  # provision your VPS — once
                </span>
                {"\n"}
                <span className="text-[#c8862a]">$</span> nextdeploy prepare
                {"\n\n"}
                <span className="text-[#f4efe4]/35"># load your secrets</span>
                {"\n"}
                <span className="text-[#c8862a]">$</span> nextdeploy secrets load
                .env.production{"\n\n"}
                <span className="text-[#f4efe4]/35">
                  # build + ship, zero downtime
                </span>
                {"\n"}
                <span className="text-[#c8862a]">$</span> nextdeploy ship{"   "}
                <span className="text-[#8fbf6a]">✓ live at your domain</span>
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Harambee CTA — deep green, ochre rule, serif headline */}
      <section className="relative overflow-hidden border-b border-[#16130e]/15 bg-[#0f4d2e] text-[#f4efe4]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(200,134,42,0.12),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12 lg:items-end lg:px-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#f4efe4]/50">
              {"// harambee — pull together"}
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-[0.95] tracking-[-0.02em] lg:text-6xl">
              Own your server.
              <br />
              Own your data.
              <br />
              <span className="text-[#c8862a]">Own your deploy.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[#f4efe4]/80">
              Kenya&rsquo;s spirit of pulling together, in your stack. Built in
              the Silicon Savannah — for Nairobi and beyond.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                variant="ochre"
                href={session ? "/dashboard" : "/sign-up"}
              >
                {session ? "Open dashboard →" : "Create an account →"}
              </Button>
              <a
                href="https://yatba.org/routes-demo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-[#f4efe4]/30 px-6 py-3.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#f4efe4] transition-colors hover:border-[#f4efe4] hover:bg-[#f4efe4]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4efe4]"
              >
                Try the demo ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[#16130e]/50 sm:flex-row sm:items-center">
          <span className="flex items-center gap-2.5 text-[#16130e]/75">
            <Shield className="h-5 w-4" />
            NextDeploy · Nairobi 🇰🇪
          </span>
          <div className="flex items-center gap-6">
            <a
              href="https://yatba.org/routes-demo"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition hover:text-[#16130e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f4d2e]"
            >
              Demo ↗
            </a>
            <a
              href="https://hersi.dev/talks/nextdeploy"
              className="underline-offset-4 transition hover:text-[#16130e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f4d2e]"
            >
              About the talk ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
