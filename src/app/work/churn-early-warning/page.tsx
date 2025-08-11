import Link from "next/link";
import {
  LineChart, Award, ShieldCheck, ArrowRight, Cpu, Database,
  Workflow, AlertTriangle, BarChart3, Clock, Users, CheckCircle2, Sparkles
} from "lucide-react";

export const metadata = {
  title: "Churn Early-Warning + Incentive Optimization — Case Study",
  description:
    "Risk scoring + uplift policy with guarded rollout, leading to churn reduction and ARR protection.",
};

const stack = ["PyTorch", "XGBoost", "Airflow", "AWS EKS", "MLflow", "Feature Store", "dbt"];
const impacts = ["Churn ↓ 6.8% QoQ (2.1M subs)", "ARR protected: $4.2M", "p95 latency 85ms"];
const badges = ["Classification", "Uplift modeling", "Guarded rollout"];
const logos = [
  { name: "AWS",        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" },
  { name: "dbt",        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dbt/dbt-original.svg" },
  { name: "Postgres",   src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Kubernetes", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg" },
];

export default function Page() {
  return (
    <main className="px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Back */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-zinc-300 hover:text-white transition-colors">← Back to Home</Link>
        </div>

        {/* Header card */}
        <header className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-6 hover-elevate">
          <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_100%_0%,rgba(168,85,247,.14),transparent_60%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs text-zinc-200 bg-white/10 border border-white/20 rounded-full px-2 py-1">
                <ShieldCheck className="w-4 h-4 text-emerald-300" /> Case Study
              </div>
              <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
                Churn Early-Warning + Incentive Optimization
              </h1>
              <p className="mt-3 text-zinc-300 max-w-2xl">
                Risk scoring + causal uplift to offer incentives only where they change outcomes.
                Rolled out via <span className="text-zinc-100">shadow → canary → graduated</span> with auto-rollback on guardrail breach.
              </p>
            </div>

            <div className="hidden md:flex flex-wrap gap-2">
              {badges.map((b) => (
                <span
                  key={b}
                  className="text-[11px] px-2 py-1 rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/15 transition-colors"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* KPI chips */}
          <div className="relative mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {impacts.map((m) => (
              <div
                key={m}
                className="rounded-xl border border-white/15 bg-white/[.06] px-3 py-2 hover:bg-white/[.1] transition-colors"
              >
                <div className="text-sm text-zinc-100">{m}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="relative mt-6 flex flex-wrap gap-3">
            <Link href="/about/proof" className="btn btn-primary">
              Evidence & dashboards <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/about/playbook" className="btn btn-ghost">
              Delivery playbook
            </Link>
          </div>
        </header>

        {/* Logos (no onError handlers in a Server Component) */}
        <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
          <p className="text-xs text-zinc-400 mb-3">Shipped with</p>
          <div className="flex flex-wrap items-center gap-6">
            {logos.map((l) => (
              <img
                key={l.name}
                src={l.src}
                alt={l.name}
                width={96}
                height={24}
                className="h-6 w-24 object-contain opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
        </div>

        {/* Impact + Stack */}
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <div className="flex items-center gap-2 text-cyan-300">
              <LineChart className="w-4 h-4" />
              <h3 className="font-medium text-zinc-100">Impact</h3>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
              {impacts.map((m) => <li key={m}>• {m}</li>)}
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 md:col-span-2 hover-elevate">
            <div className="flex items-center gap-2 text-violet-300">
              <Cpu className="w-4 h-4" />
              <h3 className="font-medium text-zinc-100">Stack</h3>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Objectives + Architecture */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h2 className="text-lg font-medium flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Objectives
            </h2>
            <ul className="mt-2 text-sm text-zinc-300 space-y-2 list-disc pl-5">
              <li>Predict churn risk with calibrated probabilities at daily cadence.</li>
              <li>Learn uplift (treatment effect) to target incentives profitably.</li>
              <li>Ship with <span className="text-zinc-100">guardrails</span> (profit, fairness, latency) & auto-rollback.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h2 className="text-lg font-medium flex items-center gap-2">
              <Workflow className="w-4 h-4 text-amber-300" /> Architecture (high-level)
            </h2>
            <pre className="mt-2 text-xs leading-6 text-zinc-300 bg-black/30 rounded-lg p-3 overflow-auto">
{`Events/DB ──► dbt models ──► Feature Store
                      │
                      ├─► Risk Model (XGB) ─► Score table
                      └─► Uplift Model (T-learner)
                                      │
                             Policy Service (FastAPI)
                                      │
                  Offer Engine ◄──────┴──────► Guardrails (profit/fairness/SLO)
                                      │
                                Gradual Rollout (shadow → canary → 100%)`}
            </pre>
          </section>
        </div>

        {/* KPIs + Timeline */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-300" /> KPIs & Guardrails
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-zinc-400">
                  <tr>
                    <th className="text-left py-2 pr-4">Metric</th>
                    <th className="text-left py-2 pr-4">Target</th>
                    <th className="text-left py-2">Observed</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-300">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-2 pr-4">Churn (QoQ)</td><td className="pr-4">≤ −5%</td><td>−6.8%</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-2 pr-4">Profit Δ vs control</td><td className="pr-4">&gt; 0</td><td>Positive</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-2 pr-4">Latency p95</td><td className="pr-4">&lt; 120ms</td><td>85ms</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-2 pr-4">Eligibility fairness</td><td className="pr-4">No red flags</td><td>Pass</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <Clock className="w-4 h-4 text-violet-300" /> Timeline (8 weeks)
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>W1–2: Data audit, KPI spec, baseline model.</li>
              <li>W3–4: Uplift learner + offline policy evals.</li>
              <li>W5: Shadow deploy; parity/latency checks.</li>
              <li>W6: Canary (5%); guardrail automation.</li>
              <li>W7–8: Graduated rollout; post-hoc analysis.</li>
            </ul>
          </section>
        </div>

        {/* Risks + Roles + Outcomes */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Risks & Mitigations
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>Leakage → strict time split + feature contracts.</li>
              <li>Offer abuse → eligibility caps + velocity rules.</li>
              <li>Bias → demographic parity checks + overrides.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-300" /> Roles
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>Lead: ML (me) — modeling, policy, rollout.</li>
              <li>Data Eng — dbt/feature store/feeds.</li>
              <li>PM/Finance — guardrails, profit calc.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Outcomes & Next
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>Hit churn & ARR targets in first quarter.</li>
              <li>Next: bandits for policy; geo-expansion.</li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-fuchsia-300" /> Launch KPI owner review cadence.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
