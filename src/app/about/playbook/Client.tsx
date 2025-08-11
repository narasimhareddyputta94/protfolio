"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  ClipboardCheck,
  FlaskConical,
  Rocket,
  ShieldCheck,
  AlarmClock,
  GitBranch,
  RefreshCcw,
  BarChart3,
  ArrowRight,
  Activity,
} from "lucide-react";

/** motion helpers */
const fadeIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function PlaybookClient() {
  const steps = [
    {
      key: "kpi",
      title: "Frame the KPI",
      icon: ClipboardCheck,
      accent: "from-emerald-500/15 via-transparent to-transparent",
      bullets: [
        "Name a business owner + metric owner",
        "Define success/guardrails/failure states",
        "Write rollback criteria up front",
      ],
      chips: ["Ownered KPIs", "Guardrails", "Rollback PRD"],
    },
    {
      key: "experiment",
      title: "Design the experiment",
      icon: FlaskConical,
      accent: "from-cyan-500/15 via-transparent to-transparent",
      bullets: [
        "Uplift or A/B based on identifiability",
        "Power analysis & sample windows",
        "Eligibility rules + fairness constraints",
      ],
      chips: ["Uplift / A/B", "Power analysis", "Eligibility"],
    },
    {
      key: "ship",
      title: "Ship prod-first",
      icon: Rocket,
      accent: "from-violet-500/15 via-transparent to-transparent",
      bullets: [
        "Feature store + offline/online parity tests",
        "CI/CD, canaries, shadow deploys",
        "Observability with SLOs & noisy-alert control",
      ],
      chips: ["Feature store", "Canaries", "SLOs"],
    },
    {
      key: "loop",
      title: "Close the loop",
      icon: RefreshCcw,
      accent: "from-amber-500/15 via-transparent to-transparent",
      bullets: [
        "Weekly KPI review with owners",
        "Auto-revert on guardrail breach",
        "Lessons-learned PR to compound org memory",
      ],
      chips: ["KPI cadence", "Auto-revert", "Postmortems"],
    },
  ];

  const quickWins = [
    { label: "Time to first value", value: "≤ 4 weeks", icon: AlarmClock },
    { label: "Guardrail breaches auto-reverted", value: "100%", icon: ShieldCheck },
    { label: "Experiment → GA", value: "3 steps", icon: GitBranch },
    { label: "Pager fatigue", value: "−40%", icon: Activity },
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
          Strategy → experiments → production
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeIn}
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight"
        >
          My Delivery Playbook
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeIn}
          className="mt-3 max-w-3xl text-zinc-400"
        >
          Boring-in-a-good-way execution. KPI-first plans, evaluator-driven guardrails,
          and rollbacks that actually fire. Notebook → service without drama.
        </motion.p>

        <motion.div custom={3} variants={fadeIn} className="mt-4 flex flex-wrap gap-2">
          {["Ownered KPIs", "Guarded rollouts", "Feature parity tests", "SLOs"].map((t) => (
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
        {quickWins.map((q, i) => (
          <motion.div
            key={q.label}
            custom={i}
            variants={fadeIn}
            whileHover={{ y: -4, scale: 1.01 }}
            className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-3 backdrop-blur hover-elevate"
          >
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide text-zinc-400">
              <q.icon className="h-3.5 w-3.5" />
              {q.label}
            </div>
            <div className="mt-1 text-lg font-semibold text-white">{q.value}</div>
          </motion.div>
        ))}
      </motion.section>

      {/* timeline grid */}
      <div className="grid lg:grid-cols-[1fr,340px] gap-8">
        {/* LEFT: steps with vertical rail */}
        <section className="space-y-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.key}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
              >
                {/* soft gradient accent */}
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${s.accent}`} />

                {/* timeline rail + dot */}
                <div className="absolute left-0 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-zinc-800 to-transparent" />
                <div className="absolute -left-1.5 top-6 h-3 w-3 rounded-full bg-white/80 shadow" />

                <div className="relative">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="font-medium">{s.title}</h2>
                      <ul className="mt-2 space-y-1.5 text-sm text-zinc-300">
                        {s.bullets.map((b) => (
                          <li key={b}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.chips.map((c) => (
                      <span key={c} className="text-[11px] px-2 py-1 rounded-md border border-zinc-800 text-zinc-300">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* RIGHT: resources / links */}
        <aside className="lg:sticky lg:top-20 self-start space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45 } }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
          >
            <h3 className="font-medium">Deep dives</h3>
            <div className="mt-3 grid gap-2">
              <Link href="/about/growth-retention" className="btn btn-ghost">Growth & Retention <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/about/production-ml" className="btn btn-ghost">Production ML Systems <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/about/platform" className="btn btn-ghost">Data & Platform <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.05 } }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
          >
            <h3 className="font-medium">Artifacts you’ll see</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
              <li>• KPI spec & rollback criteria</li>
              <li>• Experiment design & power calc sheet</li>
              <li>• Runbook: deploy, monitor, revert</li>
              <li>• Lessons-learned PR template</li>
            </ul>

            <div className="mt-5 flex gap-3">
              <Link href="/about/proof" className="btn btn-primary">
                See metrics →
              </Link>
              <a
                href="/resume.pdf"
                className="btn btn-ghost"
                target="_blank"
                rel="noreferrer noopener"
              >
                Resume
              </a>
            </div>
          </motion.div>
        </aside>
      </div>
    </main>
  );
}
