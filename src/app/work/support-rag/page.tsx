import Link from "next/link";
import {
  MessageSquare,
  Shield,
  Sparkles,
  ArrowRight,
  Cpu,
  Workflow,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
  BookOpen,
  Clock,
  Gauge,
  ShieldCheck,
} from "lucide-react";

export const metadata = {
  title: "LLM Retrieval for Support Automation — Case Study",
  description:
    "Hybrid retrieval, evaluator-driven guardrails, and safety dashboards that drove deflection gains.",
};

const stack = [
  "FAISS",
  "FastAPI",
  "LangChain",
  "Postgres",
  "Eval harness",
  "Airflow",
  "OpenTelemetry",
];
const impacts = ["Deflection +31%", "CSAT +0.6", "Hallucinations <0.5%"];
const badges = ["RAG", "Evaluation", "Safety"];
const logos = [
  {
    name: "Postgres",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "LangChain",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/langchain/langchain-original.svg",
  },
  {
    name: "OpenTelemetry",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opentelemetry/opentelemetry-original.svg",
  },
  {
    name: "Python",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  },
];

export default function Page() {
  return (
    <main className="px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Back */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-zinc-300 hover:underline">
            ← Back to Home
          </Link>
        </div>

        {/* Header card */}
        <header className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-6">
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/15 via-transparent to-cyan-500/10" />
          <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs text-zinc-200 bg-white/10 border border-white/20 rounded-full px-2 py-1">
                <BookOpen className="w-4 h-4" /> Case Study
              </div>
              <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
                LLM Retrieval for Support Automation
              </h1>
              <p className="mt-3 text-zinc-300 max-w-2xl">
                Hybrid retrieval and an evaluation harness tied to KPI movement. Safety guardrails
                enabled confident rollout without hallucinations or policy violations.
              </p>
            </div>
            <div className="hidden md:flex flex-wrap gap-2">
              {badges.map((b) => (
                <span
                  key={b}
                  className="text-[11px] px-2 py-1 rounded-md border border-white/20 bg-white/10 text-zinc-200"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

        {/* KPI chips */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {impacts.map((m) => (
              <div
                key={m}
                className="rounded-xl border border-white/20 bg-white/5 px-3 py-2 hover:bg-white/10 transition"
              >
                <div className="text-sm text-zinc-200">{m}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/about/proof" className="btn btn-primary">
              View KPI evidence <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/about/playbook" className="btn btn-ghost">
              Delivery playbook
            </Link>
          </div>
        </header>

        {/* Logos */}
        <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
          <p className="text-xs text-zinc-400 mb-3">Shipped with</p>
          <div className="flex flex-wrap items-center gap-6 opacity-90">
            {logos.map((l) => (
              <img
                key={l.name}
                src={l.src}
                alt={l.name}
                width={96}
                height={24}
                className="h-6 w-24 object-contain"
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
            <div className="flex items-center gap-2 text-zinc-200">
              <MessageSquare className="w-4 h-4 text-fuchsia-300" />
              <h3 className="font-medium">Impact</h3>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
              {impacts.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 md:col-span-2 hover-elevate">
            <div className="flex items-center gap-2 text-zinc-200">
              <Cpu className="w-4 h-4 text-amber-300" />
              <h3 className="font-medium">Stack</h3>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Objectives + Architecture */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h2 className="text-lg font-medium flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" /> Objectives
            </h2>
            <ul className="mt-2 text-sm text-zinc-300 space-y-2 list-disc pl-5">
              <li>Increase self-serve deflection without harming CSAT.</li>
              <li>Prevent hallucinations & policy violations via evaluators.</li>
              <li>Instrument coverage/faithfulness to business KPIs.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h2 className="text-lg font-medium flex items-center gap-2">
              <Workflow className="w-4 h-4 text-amber-300" /> Architecture (high-level)
            </h2>
            <pre className="mt-2 text-xs leading-6 text-zinc-300 bg-black/30 rounded-lg p-3 overflow-auto">
{`Docs/KB ► Chunking ► Embeddings ► FAISS
    │            │
    ├──► Hybrid search (keyword + dense)
    │            │
   LLM ► Draft ► Evaluators (faithfulness, safety, PII, policy)
                   │
             Guardrail Router (allow/fallback/deny)
                   │
            Telemetry ► Dashboards (coverage, deflection, CSAT)`}
            </pre>
          </section>
        </div>

        {/* KPI table + Timeline */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-300" /> KPIs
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
                  <tr>
                    <td className="py-2 pr-4">Deflection</td>
                    <td className="pr-4">+20% or higher</td>
                    <td>+31%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">CSAT Δ</td>
                    <td className="pr-4">≥ 0</td>
                    <td>+0.6</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Hallucinations</td>
                    <td className="pr-4">&lt; 1.0%</td>
                    <td>&lt; 0.5%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Policy/Safety violations</td>
                    <td className="pr-4">Zero in production</td>
                    <td>Zero</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <Clock className="w-4 h-4 text-violet-300" /> Timeline (6 weeks)
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>W1: Data/KB audit, chunking & embedding baselines.</li>
              <li>W2–3: Hybrid retrieval + evaluator harness; golden set.</li>
              <li>W4: Shadow deploy; faithfulness/coverage dashboards.</li>
              <li>W5: Canary rollout with guardrail router.</li>
              <li>W6: Gradual scale-up; post-hoc analysis and playbook.</li>
            </ul>
          </section>
        </div>

        {/* Eval Harness + Safety Dashboards */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <Gauge className="w-4 h-4 text-cyan-300" /> Evaluation harness
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2 list-disc pl-5">
              <li>Faithfulness & attribution checks with reference spans.</li>
              <li>Coverage & difficulty tags by intent/category.</li>
              <li>Regression gates: block deploy on KPI risk or eval drift.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Safety dashboards
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2 list-disc pl-5">
              <li>PII redaction & policy filter hit-rates by route.</li>
              <li>Low-confidence fallbacks and human handoff rate.</li>
              <li>Segment parity for CSAT and containment.</li>
            </ul>
          </section>
        </div>

        {/* Risks + Outcomes/Next */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Risks & Mitigations
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>Stale KB → freshness jobs + low-confidence fallbacks.</li>
              <li>Evaluator drift → golden set + regression gating.</li>
              <li>Privacy → PII scrubbing + deny-list enforcement.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Outcomes & Next
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>Deflection/CSAT targets sustained post-rollout.</li>
              <li>Guardrails prevented regressions during model upgrades.</li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-fuchsia-300" /> Intent-aware tool routing, answer memory,
                and cost-aware model mix next.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
