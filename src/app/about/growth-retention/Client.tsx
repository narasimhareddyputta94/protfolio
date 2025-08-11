"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  LineChart,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Layers,
  Gauge,
  BarChart3,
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

export default function GrowthRetentionClient() {
  const logos = [
    {
      alt: "AWS",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
    },
    {
      alt: "GCP",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
    },
    {
      alt: "dbt",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dbt/dbt-original.svg",
    },
    {
      alt: "Airflow",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apacheairflow/apacheairflow-original.svg",
    },
    {
      alt: "Spark",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachespark/apachespark-original.svg",
    },
    {
      alt: "Postgres",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    },
  ];

  return (
    <main className="section-wrap py-12">
      {/* crumb */}
      <div className="mb-6 text-sm">
        <Link href="/" className="text-zinc-300 hover:underline">
          ← Back to Home
        </Link>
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
          <Sparkles className="h-3.5 w-3.5" />
          Top-line impact · Low noise · Fast iteration
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeIn}
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight"
        >
          Growth & Retention
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeIn}
          className="mt-3 max-w-3xl text-zinc-400"
        >
          Design interventions that drive <span className="text-zinc-100 font-medium">profit</span>,
          not just clicks. Production uplift modeling, policy learning, and
          budget-aware allocation — with fairness guardrails and on-call-friendly ops.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeIn}
          className="mt-4 flex flex-wrap gap-2"
        >
          {[
            "Uplift modeling",
            "Policy learning",
            "Budget allocation",
            "Fairness guardrails",
            "Shadow → canary → rollout",
          ].map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </motion.div>
      </motion.header>

      <div className="hr-gradient my-8" />

      {/* content grid */}
      <div className="grid lg:grid-cols-[1fr,340px] gap-8">
        {/* LEFT */}
        <div>
          {/* KPI tiles */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-6 grid sm:grid-cols-3 gap-3"
          >
            {[
              {
                label: "Churn ↓",
                value: "6.8% QoQ",
                sub: "2.1M subs program",
                icon: LineChart,
              },
              {
                label: "ARR protected",
                value: "$4.2M",
                sub: "Uplift-targeted incentives",
                icon: Gauge,
              },
              {
                label: "Deflection",
                value: "+31%",
                sub: "LLM support bot",
                icon: TrendingUp,
              },
            ].map((k, i) => (
              <motion.div
                key={k.label}
                custom={i}
                variants={fadeIn}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-3 backdrop-blur hover-elevate"
              >
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide text-zinc-400">
                  <k.icon className="h-3.5 w-3.5" />
                  {k.label}
                </div>
                <div className="mt-1 text-lg font-semibold text-white">
                  {k.value}
                </div>
                <div className="text-xs text-zinc-400">{k.sub}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Sections */}
          <motion.section
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8 text-zinc-300"
          >
            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <BarChart3 className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Uplift modeling in production</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      DR/T-learner with calibration; offline <em>policy value</em> estimates;
                      shadow → canary → rollout. Contracts, versioned features, and holdout validation.
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Offline/online parity; counterfactual eval dashboards</li>
                  <li>• Segment error bars; profit & churn guardrails</li>
                  <li>• Auto-revert on guardrail breach</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <Layers className="w-5 h-5 text-violet-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Offer policy & optimization</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Eligibility rules, budget-aware allocation, diminishing-returns modeling,
                      fairness constraints. Move from “best offer” to <em>best policy</em>.
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Knapsack / RL-lite policy with spend caps</li>
                  <li>• Per-segment fairness constraints & audit logs</li>
                  <li>• Gradual exploration for continuous learning</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <Rocket className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Lifecycle orchestration</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Real-time triggers with rate limits and channel mix. Message fatigue,
                      suppression, and SLA-safe retries keep ops boring (in the best way).
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Trigger graph with backoff & de-dupe</li>
                  <li>• Channel arbitration (email / push / in-app)</li>
                  <li>• SLA & cost observability on the pipeline</li>
                </ul>
              </div>
            </motion.div>
          </motion.section>

          {/* CTAs */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="pt-4 flex flex-wrap gap-3"
          >
            <motion.div variants={fadeIn}>
              <Link href="/about/proof" className="btn btn-primary">
                See the numbers →
              </Link>
            </motion.div>
            <motion.div variants={fadeIn}>
              <Link href="/about/playbook" className="btn btn-ghost">
                Delivery playbook
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <aside className="lg:sticky lg:top-20 self-start space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45 } }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
          >
            <h3 className="font-medium">Why this works</h3>
            <p className="mt-2 text-sm text-zinc-400">
              We treat KPIs like code: versioned, tested, and guarded.
            </p>

            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">
                  Churn ↓
                </div>
                <div className="text-zinc-100 font-medium">6.8% QoQ</div>
                <div className="text-zinc-400">2.1M subs program</div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">
                  ARR protected
                </div>
                <div className="text-zinc-100 font-medium">$4.2M</div>
                <div className="text-zinc-400">Uplift-targeted incentives</div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">
                  Deflection
                </div>
                <div className="text-zinc-100 font-medium">+31%</div>
                <div className="text-zinc-400">LLM support bot</div>
              </div>
            </div>

            <div className="mt-5">
              <Link
                href="/about/proof"
                className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:underline"
              >
                Evidence & dashboards <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.05 } }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4"
          >
            <div className="text-xs text-zinc-400 mb-3">Stack (typical)</div>
            <div className="flex flex-wrap items-center gap-4 opacity-90">
              {logos.map((l) => (
                <img
                  key={l.alt}
                  src={l.src}
                  alt={l.alt}
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement;
                    if (l.alt === "AWS") el.src = "https://cdn.simpleicons.org/amazonaws";
                  }}
                />
              ))}
            </div>
          </motion.div>
        </aside>
      </div>
    </main>
  );
}
