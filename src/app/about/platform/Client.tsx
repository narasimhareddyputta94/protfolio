"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  Database,
  Network,
  Cog,
  Gauge,
  Cloud,
  Layers,
  Workflow,
  ArrowRight,
  LineChart,
  ServerCog,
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

export default function PlatformClient() {
  const logos = [
    { alt: "dbt",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dbt/dbt-plain.svg" },
    { alt: "Airflow",  src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apacheairflow/apacheairflow-original.svg" },
    { alt: "Spark",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachespark/apachespark-original.svg" },
    { alt: "Kafka",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg" },
    { alt: "BigQuery", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
    { alt: "Postgres", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    { alt: "S3",       src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" },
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
          Contracts · SLAs · Cost-aware pipelines
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeIn}
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight"
        >
          Data & Platform
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeIn}
          className="mt-3 max-w-3xl text-zinc-400"
        >
          Pragmatic models and pipelines with <span className="text-zinc-100 font-medium">clear ownership</span>,
          freshness SLAs, and storage/compute choices that don’t torch your cloud bill.
          dbt/Airflow/Spark + BigQuery/Postgres—built for reliability and latency.
        </motion.p>

        <motion.div custom={3} variants={fadeIn} className="mt-4 flex flex-wrap gap-2">
          {["Data contracts", "Freshness SLAs", "Cost & latency tuning", "Backfills & idempotency"].map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </motion.div>
      </motion.header>

      <div className="hr-gradient my-8" />

      {/* layout */}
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
              { label: "Daily freshness", value: "99.9%", sub: "SLAs met last 90d", icon: Gauge },
              { label: "Cost ↓",         value: "22%",   sub: "storage + compute", icon: LineChart },
              { label: "Backfill speed",  value: "3.1×",  sub: "optimized Spark",   icon: Workflow },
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
            {/* Modeling */}
            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <Layers className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Modeling</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Dimensional + semantic layers, incremental models, Iceberg/Parquet layouts,
                      column-level lineage, and data contracts at the edges.
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Source → staging → marts with tests & ownership</li>
                  <li>• Contract checks on schemas and distributions</li>
                  <li>• Late-arriving data & change-data-capture strategies</li>
                </ul>
              </div>
            </motion.div>

            {/* Pipelines */}
            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <Workflow className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Pipelines</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      dbt + Airflow + Spark/Kafka with idempotent tasks, retries, and observability.
                      Backfills that won’t melt prod.
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• Task SLAs, lineage-aware reruns, safe backfills</li>
                  <li>• Data quality gates (tests + anomaly detection)</li>
                  <li>• Blue/green DAG deploys and versioned configs</li>
                </ul>
              </div>
            </motion.div>

            {/* Throughput & cost */}
            <motion.div
              variants={fadeIn}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-500/15 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                    <Cloud className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="font-medium">Throughput & cost</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Batch vs streaming, storage tiering, partitioning & clustering, and autoscale
                      rules for predictable spend and low latency.
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>• BigQuery partition/cluster hygiene & pruning</li>
                  <li>• Spark job right-sizing; adaptive shuffle</li>
                  <li>• Kafka retention & compaction patterns</li>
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
                Show the impact →
              </Link>
            </motion.div>
            <motion.div variants={fadeIn}>
              <Link href="/about/playbook" className="btn btn-ghost">
                Read my playbook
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
            <h3 className="font-medium">Typical stack</h3>
            <div className="mt-4 flex flex-wrap items-center gap-4 opacity-90">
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
                    if (l.alt === "S3") el.src = "https://cdn.simpleicons.org/amazonaws";
                  }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.05 } }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
          >
            <h3 className="font-medium">Operational snapshots</h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">Freshness SLA</div>
                <div className="text-zinc-100 font-medium">99.9% daily</div>
                <div className="text-zinc-400">dbt tests + monitors</div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">Cost trend</div>
                <div className="text-zinc-100 font-medium">−22% QoQ</div>
                <div className="text-zinc-400">partitioning + autoscale</div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-white/5 px-3 py-2">
                <div className="text-[11px] uppercase tracking-wide text-zinc-400">Latency</div>
                <div className="text-zinc-100 font-medium">p95 2.1m</div>
                <div className="text-zinc-400">hourly marts</div>
              </div>
            </div>

            <div className="mt-5">
              <Link href="/about/proof" className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:underline">
                Evidence & dashboards <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </aside>
      </div>
    </main>
  );
}
