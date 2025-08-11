"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  Rocket,
  ServerCog,
  Activity,
  Gauge,
  TimerReset,
  Workflow,
  ShieldAlert,
  Box,
  GitBranch,
  ArrowRight,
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

export default function ProductionMlClient() {
  const logos = [
    { alt: "Kubernetes", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg" },
    { alt: "Docker",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { alt: "Ray",        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ray/ray-original.svg" },
    { alt: "MLflow",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mlflow/mlflow-original.svg" },
    { alt: "Postgres",   src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    { alt: "Redis",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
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
          <ServerCog className="h-3.5 w-3.5" />
          Prod-first · Guarded rollouts · Boring on-call
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeIn}
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight"
        >
          Production ML Systems
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeIn}
          className="mt-3 max-w-3xl text-zinc-400"
        >
          Shipping reliable ML is 80% platform: feature stores, CI/CD, observability, and recovery
          plans. I take notebooks to <span className="text-zinc-100 font-medium">services</span> with
          canaries, SLOs, shadow deploys, and auto-rollbacks.
        </motion.p>

        <motion.div custom={3} variants={fadeIn} className="mt-4 flex flex-wrap gap-2">
          {["Feature store", "CI/CD", "Shadow → Canary → Rollout", "Observability", "Guardrails"].map((t) => (
            <span key={t} className="tag">{t}</span>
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
              { label: "p95 latency", value: "85ms",   sub: "online scoring",      icon: Gauge },
              { label: "Uptime",      value: "99.95%", sub: "last 90 days",        icon: Activity },
              { label: "MTTR",        value: "<5 min", sub: "auto-rollback path",  icon: TimerReset },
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
                <div className="mt-1 text-lg font-semibold text-white">{k.value}</div>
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
            {/* Deploy patterns */}
            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <GitBranch className="w-5 h-5 text-violet-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Deploy patterns</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Blue/green & canary, shadow deploys with offline/online parity checks,
                      deterministic versioning (data + model + code).
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Model registry + feature contracts</li>
                  <li>• Canary gates by segment & traffic weight</li>
                  <li>• Auto-revert on guardrail breach</li>
                </ul>
              </div>
            </motion.div>

            {/* Observability & SLOs */}
            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <ShieldAlert className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Observability & SLOs</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Feature/data drift, p95/p99 latency, throughput, and error budgets.
                      Pager policy that’s informative—not noisy.
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Shadow dashboards for parity & bias checks</li>
                  <li>• SLO burn alerts with runbooks</li>
                  <li>• Red-team tests on safety & robustness</li>
                </ul>
              </div>
            </motion.div>

            {/* Cost & performance */}
            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <Box className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Cost & performance</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Batch vs streaming, autoscaling, caching, vector DB sizing, and
                      compute right-sizing for steady cost curves.
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Async scoring & queue backpressure</li>
                  <li>• Embedding reuse; ANN index hygiene</li>
                  <li>• Cold-start / warm pool strategies</li>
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
              <Link href="/about/playbook" className="btn btn-primary">
                Delivery playbook →
              </Link>
            </motion.div>
            <motion.div variants={fadeIn}>
              <Link href="/about/proof" className="btn btn-ghost">
                Evidence & dashboards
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
            <h3 className="font-medium">Runtime snapshots</h3>

            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">Throughput</div>
                <div className="text-zinc-100 font-medium">2.4k rps</div>
                <div className="text-zinc-400">Autoscaled Ray cluster</div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">p95 latency</div>
                <div className="text-zinc-100 font-medium">85 ms</div>
                <div className="text-zinc-400">Feature cache + warm pool</div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">SLO</div>
                <div className="text-zinc-100 font-medium">99.95% uptime</div>
                <div className="text-zinc-400">12-week rolling</div>
              </div>
            </div>

            <div className="mt-5">
              <Link href="/about/proof" className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:underline">
                See impact <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.05 } }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4"
          >
            <div className="text-xs text-zinc-400 mb-3">Typical stack</div>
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
