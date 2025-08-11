"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  BarChart3,
  LineChart,
  ShieldCheck,
  TrendingUp,
  DollarSign,
  MessageSquare,
  ArrowRight,
  FileText,
  TimerReset,
  Gauge,
} from "lucide-react";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProofClient() {
  const topStats = [
    { icon: TrendingUp, label: "Churn reduction", value: "−6.8% QoQ", sub: "2.1M subs" },
    { icon: DollarSign, label: "ARR protected", value: "$4.2M", sub: "2 quarters" },
    { icon: MessageSquare, label: "LLM deflection", value: "+31%", sub: "CSAT +0.6" },
    { icon: ShieldCheck, label: "Guardrail breaches auto-reverted", value: "100%", sub: "prod rollouts" },
  ];

  const evidence = [
    {
      title: "Churn program",
      kpi: "Churn ↓ 6.8% QoQ",
      bullets: [
        "Early-warning classifier + uplift policy",
        "Eligibility + budget-aware allocation",
        "Guardrails: profit delta & eligibility fairness",
      ],
      accent: "from-cyan-500/15",
      href: "/about/growth-retention",
    },
    {
      title: "ARR protected",
      kpi: "$4.2M in 2 quarters",
      bullets: [
        "Policy learning → incentive optimization",
        "Shadow → canary → graduated rollout",
        "Holdouts + counterfactual validation",
      ],
      accent: "from-emerald-500/15",
      href: "/about/growth-retention",
    },
    {
      title: "LLM support automation",
      kpi: "Deflection +31% (CSAT +0.6)",
      bullets: [
        "Hybrid RAG; faithfulness/coverage evals",
        "Safety checks + red-team tests",
        "Hallucinations <0.5% in prod",
      ],
      accent: "from-violet-500/15",
      href: "/about/production-ml",
    },
  ];

  const instrumentation = [
    { icon: BarChart3, text: "KPI spec + owner/guardrails doc" },
    { icon: Gauge, text: "Latency/throughput SLOs on services" },
    { icon: TimerReset, text: "Auto-rollback on guardrail breach" },
    { icon: FileText, text: "Lessons-learned PRs after GA" },
  ];

  return (
    <main className="section-wrap py-12">
      {/* crumb */}
      <div className="mb-6 text-sm">
        <Link href="/" className="text-zinc-300 hover:underline">← Back to Home</Link>
      </div>

      {/* header */}
      <motion.header
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mb-8"
      >
        <motion.div
          custom={0}
          variants={fadeIn}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-zinc-300"
        >
          <BarChart3 className="h-3.5 w-3.5" />
          Evidence & Dashboards
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeIn}
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight"
        >
          Show, don’t tell.
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeIn}
          className="mt-3 max-w-3xl text-zinc-400"
        >
          Redacted snapshots that back up the homepage claims. Happy to walk you through
          full dashboards privately and connect the dots to your KPIs.
        </motion.p>

        <motion.div custom={3} variants={fadeIn} className="mt-4 flex flex-wrap gap-2">
          {["Holdouts", "Counterfactuals", "Guarded rollouts", "SLOs"].map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </motion.div>
      </motion.header>

      <div className="hr-gradient my-8" />

      {/* KPI tiles */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mb-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {topStats.map((s, i) => (
          <motion.div
            key={s.label}
            custom={i}
            variants={fadeIn}
            whileHover={{ y: -4, scale: 1.01 }}
            className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-3 backdrop-blur hover-elevate"
          >
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide text-zinc-400">
              <s.icon className="h-3.5 w-3.5" />
              {s.label}
            </div>
            <div className="mt-1 text-lg font-semibold text-white">{s.value}</div>
            <div className="text-xs text-zinc-400">{s.sub}</div>
          </motion.div>
        ))}
      </motion.section>

      {/* Evidence cards */}
      <section className="grid md:grid-cols-3 gap-4">
        {evidence.map((e, i) => (
          <motion.div
            key={e.title}
            custom={i}
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
          >
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${e.accent} via-transparent to-transparent`} />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-xs text-zinc-300 border border-zinc-800 bg-zinc-950/70 rounded-full px-2 py-0.5">
                <LineChart className="h-3.5 w-3.5" />
                {e.kpi}
              </div>
              <h3 className="mt-2 font-medium">{e.title}</h3>
              <ul className="mt-2 text-sm text-zinc-400 space-y-1.5">
                {e.bullets.map((b) => <li key={b}>• {b}</li>)}
              </ul>

              <div className="mt-4 flex items-center gap-3">
                <Link
                  href={e.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white px-3 py-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/15 transition"
                >
                  Deep dive <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900 transition"
                >
                  Resume
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Instrumentation / what backs it up */}
      <div className="mt-10 grid lg:grid-cols-[1fr,360px] gap-8">
        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <motion.h2 custom={0} variants={fadeIn} className="text-xl font-medium">
            How we verify impact
          </motion.h2>
          <motion.p custom={1} variants={fadeIn} className="text-zinc-400 max-w-3xl">
            We prefer holdouts and counterfactuals where possible, with evaluator-driven
            guardrails to protect margin, experience, and safety.
          </motion.p>

          <motion.ul custom={2} variants={fadeIn} className="grid sm:grid-cols-2 gap-3">
            {instrumentation.map((i, idx) => (
              <li
                key={i.text}
                className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-3 backdrop-blur"
              >
                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <i.icon className="h-4 w-4" />
                  {i.text}
                </div>
              </li>
            ))}
          </motion.ul>
        </motion.section>

        {/* CTA box */}
        <motion.aside
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45 } }}
          viewport={{ once: true }}
          className="self-start rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
        >
          <h3 className="font-medium">Want to see the full dashboards?</h3>
          <p className="mt-2 text-sm text-zinc-400">
            I can share redacted Looker/Mode screenshots and walk through the pipelines behind them.
          </p>
          <div className="mt-4 flex gap-3">
            <Link href="/about/playbook" className="btn btn-primary">
              Delivery playbook →
            </Link>
            <Link href="/about/growth-retention" className="btn btn-ghost">
              Growth & Retention
            </Link>
          </div>
        </motion.aside>
      </div>
    </main>
  );
}
