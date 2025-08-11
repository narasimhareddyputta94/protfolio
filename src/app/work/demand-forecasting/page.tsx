import Link from "next/link";
import {
  BarChart3,
  Clock,
  Gauge,
  ArrowRight,
  Cpu,
  Workflow,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Server,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Demand Forecasting for Dark Stores — Case Study",
  description:
    "Hierarchical quantile forecasts, automated backtesting, and cost-aware serving.",
};

const stack = [
  "LightGBM (quantiles)",
  "Ray",
  "dbt",
  "BigQuery",
  "FastAPI",
  "Airflow",
  "Redis cache",
];
const impacts = ["MAPE 12.4% → 7.9%", "Stockouts −18%", "Infra cost −22%"];
const badges = ["Time series", "Probabilistic", "Service-ized"];
const logos = [
  {
    name: "GCP",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
  },
  {
    name: "Ray",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ray/ray-original.svg",
  },
  {
    name: "dbt",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dbt/dbt-original.svg",
  },
  {
    name: "BigQuery",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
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
          {/* soft gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 via-transparent to-amber-500/12" />
          <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs text-zinc-200 bg-white/10 border border-white/20 rounded-full px-2 py-1">
                <Server className="w-4 h-4" /> Case Study
              </div>
              <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
                Demand Forecasting for Dark Stores
              </h1>
              <p className="mt-3 text-zinc-300 max-w-2xl">
                SKU×store hierarchical <span className="text-zinc-100">quantile</span> forecasts; rolling-origin
                backtests & champion/challenger. Served p50/p90 via FastAPI with Ray workers and
                caching.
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
              See validation <ArrowRight className="w-4 h-4" />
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
              <BarChart3 className="w-4 h-4 text-cyan-300" />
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
              <Cpu className="w-4 h-4 text-violet-300" />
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
              <Layers className="w-4 h-4 text-emerald-400" /> Objectives
            </h2>
            <ul className="mt-2 text-sm text-zinc-300 space-y-2 list-disc pl-5">
              <li>Improve accuracy & stability across the hierarchy.</li>
              <li>Expose p50/p90 forecasts with low latency & autoscaling.</li>
              <li>Cut infra cost via caching and right-sized workers.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h2 className="text-lg font-medium flex items-center gap-2">
              <Workflow className="w-4 h-4 text-amber-300" /> Architecture (high-level)
            </h2>
            <pre className="mt-2 text-xs leading-6 text-zinc-300 bg-black/30 rounded-lg p-3 overflow-auto">
{`BQ ► dbt feature regs ─► Train (Ray) ─► Model Registry
                 │                   │
                 │                   └─► Backtests (rolling origin)
                 │
   FastAPI ◄─────┴─────► Ray workers (p50/p90)
       │                     │
       └──► Redis cache ◄────┘   + Autoscaling + Cost KPIs`}
            </pre>
          </section>
        </div>

        {/* KPIs + Timeline */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <Gauge className="w-4 h-4 text-cyan-300" /> KPIs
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
                    <td className="py-2 pr-4">MAPE</td>
                    <td className="pr-4">≤ 10%</td>
                    <td>7.9%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Stockouts</td>
                    <td className="pr-4">−10%+</td>
                    <td>−18%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Infra cost</td>
                    <td className="pr-4">−15%+</td>
                    <td>−22%</td>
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
              <li>W1–2: Feature registry & baseline; hierarchy strategy.</li>
              <li>W3–4: Quantile models + backtests; champion/challenger.</li>
              <li>W5: FastAPI + Ray; caching & SLAs.</li>
              <li>W6: Cost tuning, dashboards, roll-out.</li>
            </ul>
          </section>
        </div>

        {/* Risks + Outcomes */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Risks & Mitigations
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>Promotion leakage → event flags, holdout modeling.</li>
              <li>Cold SKUs → hierarchical borrowing, shrinkage priors.</li>
              <li>Latency spikes → cache warmers, autoscale thresholds.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover-elevate">
            <h3 className="font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Outcomes & Next
            </h3>
            <ul className="mt-3 text-sm text-zinc-300 space-y-2">
              <li>Accuracy & cost targets exceeded.</li>
              <li>Next: price-elasticity integration; multi-objective service.</li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-fuchsia-300" /> Auto-refresh champions with backtest gates.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
