"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Rocket,
  ShieldCheck,
  LineChart,
  Cpu,
  Database,
  Cloud,
  BarChart3,
  Notebook,
  Star,
  Award,
  CalendarDays,
} from "lucide-react";

/** ---------------------------------------------
 *  Single source of truth (edit here, not in JSX)
 * ---------------------------------------------- */
const BRAND = {
  name: "Narasimha Reddy Putta",
  role: "Data Science · ML Engineering · MLOps",
  blurb:
    "I ship production ML — fast experiments, reliable pipelines, and measurable business lift.",
  location: "Chicago, IL · Open to Hybrid/Remote",
  email: "narasimhareddy.putta@proton.me",
  github: "https://github.com/yourhandle", // ← update
  linkedin: "https://www.linkedin.com/in/yourhandle/", // ← update
  resume: "/resume.pdf",
  calendly: "https://calendly.com/your-handle/intro",
};

const highlights = [
  { k: "Churn ↓", v: "6.8%", sub: "QoQ across 2.1M subs" },
  { k: "ARR protected", v: "$4.2M", sub: "Uplift-targeted offers" },
  { k: "Deflection", v: "+31%", sub: "LLM support bot" },
];

// Logos (CDN) — no next.config needed
const clientsOrLogos = [
  {
    name: "AWS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
  },
  {
    name: "GCP",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
  },
  {
    name: "Azure",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  },
  {
    name: "Postgres",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
];

const cases = [
  {
    badge: "Classification · Uplift",
    title: "Churn early-warning + incentive optimization",
    text: "Risk scoring, treatment-effect modeling, drift monitors, and guarded rollout.",
    impact: ["Churn ↓ 6.8%", "ARR +$4.2M", "p95 latency 85ms"],
    stack: ["PyTorch", "XGBoost", "Airflow", "AWS EKS", "MLflow"],
    link: "/work/churn-early-warning",
  },
  {
    badge: "Time Series · Probabilistic",
    title: "Demand forecasting for dark stores",
    text: "Hierarchical quantile forecasts; FastAPI service with auto-backtesting.",
    impact: ["MAPE 12.4% → 7.9%", "Stockouts −18%", "Infra cost −22%"],
    stack: ["LightGBM", "Ray", "dbt", "BigQuery"],
    link: "/work/demand-forecasting",
  },
  {
    badge: "RAG · Evaluation",
    title: "LLM retrieval for support automation",
    text: "Hybrid search, evaluator-driven guardrails; quality & safety dashboards.",
    impact: ["Deflection +31%", "CSAT +0.6", "Hallucinations <0.5%"],
    stack: ["FAISS", "FastAPI", "LangChain", "Postgres"],
    link: "/work/support-rag",
  },
];

const writing = [
  {
    title: "Drift monitors that actually catch issues (without pager fatigue)",
    blurb:
      "Profile/data drift signals, JS/PSI divergence, shadow deploys, rollback playbook.",
    href: "/writing/drift-monitors",
  },
  {
    title: "Uplift modeling in production: from A/B to policy learning",
    blurb: "Designing interventions that move revenue, not just CTR.",
    href: "/writing/uplift-production",
  },
  {
    title: "LLM eval harnesses that correlate with business KPIs",
    blurb: "From offline scores to on-call confidence.",
    href: "/writing/llm-evals",
  },
  {
    title: "Forecasting at scale: hierarchy, seasonality, and cost",
    blurb: "Why p50 is mid and p90 saves ops.",
    href: "/writing/forecasting-scale",
  },
];

const testimonials = [
  {
    quote:
      "Nar was the force-multiplier for our ML roadmap. We went from slideware to shipped value in one quarter.",
    who: "Director of Data, Mid-market SaaS",
  },
  {
    quote: "He treats KPIs like code—versioned, tested, and improved.",
    who: "VP Product, E-commerce",
  },
];

/** Pillars for deep dives (What I do) */
const pillars = [
  {
    key: "growth",
    icon: <LineChart className="w-5 h-5 text-cyan-300" />,
    title: "Growth & Retention",
    blurb:
      "Uplift modeling, offer policy, and lifecycle triggers that actually move revenue.",
    chips: ["Uplift modeling", "Experiment design", "Offer policy"],
    href: "/about/growth-retention",
    accent: "from-cyan-500/20 to-cyan-300/10",
  },
  {
    key: "prodml",
    icon: <Rocket className="w-5 h-5 text-violet-300" />,
    title: "Production ML Systems",
    blurb:
      "Notebook → service with CI/CD, canaries, feature store, shadow deploys & rollbacks.",
    chips: ["SLOs/observability", "Guarded rollout", "Feature Store"],
    href: "/about/production-ml",
    accent: "from-violet-500/20 to-fuchsia-300/10",
  },
  {
    key: "platform",
    icon: <Cpu className="w-5 h-5 text-amber-300" />,
    title: "Data & Platform",
    blurb:
      "Pragmatic data models & pipelines (dbt/Airflow/Spark) that keep costs sane & latency low.",
    chips: ["dbt/Spark/Kafka", "BQ/PG modeling", "Cost & latency tuning"],
    href: "/about/platform",
    accent: "from-amber-500/20 to-orange-300/10",
  },
];

/** --------- Motion helpers --------- */
const appear = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1, transition: { staggerChildren: 0.06 } },
  viewport: { once: true },
};
const item = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

/** --------- Reusable atoms --------- */
const IconLink = ({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer noopener"
    aria-label={label}
    className="p-2 rounded-xl border border-transparent hover:border-zinc-800 hover:bg-zinc-900/60 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-700"
  >
    {children}
  </a>
);

const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    variants={item}
    className={`rounded-2xl border border-zinc-800/90 bg-zinc-950/60 backdrop-blur-md p-6 shadow-[0_6px_30px_-12px_rgba(0,0,0,.6)] hover:shadow-[0_20px_44px_-24px_rgba(0,0,0,.85)] transition-all ${className}`}
    whileHover={{ y: -2 }}
  >
    {children}
  </motion.div>
);

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="px-2 py-1 rounded-full border border-zinc-800 bg-zinc-950/70 text-xs text-zinc-300">
    {children}
  </span>
);

function Header({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
        {icon}
      </div>
      <div>
        <h2 className="text-xl md:text-2xl font-semibold">{title}</h2>
        {subtitle ? <p className="text-sm text-zinc-400">{subtitle}</p> : null}
      </div>
    </div>
  );
}

/** --------- Page --------- */
export default function Home() {
  return (
    <div className="w-full text-foreground">
      {/* NAV */}
      <nav className="sticky top-0 z-30 full-bleed bg-black/55 backdrop-blur border-b border-white/10 supports-[backdrop-filter]:backdrop-blur">
        <div className="w-full px-6 py-3 flex items-center justify-between">
          <a
            href="/"
            className="font-semibold tracking-tight hover:opacity-90"
            aria-label="Go to homepage"
          >
            {BRAND.name}
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#writing" className="hover:text-white">Writing</a>
            <a href="#contact" className="hover:text-white">Contact</a>
            <a
              href={BRAND.resume}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 hover:bg-zinc-900/60"
            >
              Resume
            </a>
          </div>
          <div className="flex md:hidden items-center gap-2 text-zinc-300">
            <IconLink href={BRAND.github} label="GitHub"><Github className="w-5 h-5" /></IconLink>
            <IconLink href={BRAND.linkedin} label="LinkedIn"><Linkedin className="w-5 h-5" /></IconLink>
            <IconLink href={`mailto:${BRAND.email}`} label="Email"><Mail className="w-5 h-5" /></IconLink>
          </div>
        </div>
      </nav>

      {/* HERO — UNCHANGED */}
      <section className="full-bleed relative h-[78vh] min-h-[560px] overflow-hidden">
        <Image
          src="/banner.jpg"
          alt="Abstract ML systems banner"
          priority
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 h-full flex items-center justify-end"
        >
          <div className="px-6 sm:px-10 lg:px-16 max-w-[760px] text-right">
            <h1 className="text-4xl md:text-6xl font-bold text-white">{BRAND.name}</h1>
            <p className="mt-4 text-lg md:text-xl text-zinc-200">
              {BRAND.role} — Building production ML that ships.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 text-left">
              {highlights.map((h) => (
                <div key={h.k} className="rounded-xl border border-white/20 bg-white/5 px-3 py-2">
                  <div className="text-[11px] uppercase tracking-wide text-zinc-300">{h.k}</div>
                  <div className="text-xl font-semibold text-white">{h.v}</div>
                  <div className="text-xs text-zinc-300/80">{h.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <a href="#work" className="px-6 py-3 rounded-lg bg-white text-black font-medium hover:opacity-90 transition">
                View Work
              </a>
              <a
                href={BRAND.calendly}
                target="_blank"
                rel="noreferrer noopener"
                className="px-6 py-3 rounded-lg border border-white/80 text-white font-medium hover:bg-white/10 transition inline-flex items-center gap-2"
              >
                <CalendarDays className="w-4 h-4" /> Intro Call
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TRUST BAR (logos) */}
      <section className="px-6 pt-6">
        <div className="max-w-6xl mx-auto rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
          <p className="text-xs text-zinc-400 mb-3">Tools & platforms I ship on</p>
          <div className="flex flex-wrap items-center gap-6 opacity-80">
            {clientsOrLogos.map((l) => (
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
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement;
                  if (l.name === "AWS") el.src = "https://cdn.simpleicons.org/amazonaws";
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / VALUE — upgraded */}
      <section id="about" className="px-6 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          {/* Narrative + proof */}
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-2">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">What I do</h2>

              <p className="mt-3 text-zinc-300 leading-relaxed">
                I turn data into shipped product. My edge: <span className="text-white font-medium">impact first</span>,
                prod-ready pipelines, and a ruthless focus on measurable ROI. I’m T-shaped — deep ML plus
                just-enough data engineering and backend to deliver the last mile.
              </p>

              <ul className="mt-5 space-y-2 text-sm text-zinc-300">
                <li className="flex gap-2">
                  <ShieldCheck className="w-4 h-4 mt-0.5 text-emerald-400" />
                  <span>Strategy → experiments → <span className="text-zinc-100">services in weeks</span>, not quarters.</span>
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="w-4 h-4 mt-0.5 text-emerald-400" />
                  <span><span className="text-zinc-100">Sane observability</span>, shadow deploys & rollback playbooks — on-call without chaos.</span>
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="w-4 h-4 mt-0.5 text-emerald-400" />
                  <span>KPI ownership: every model has a <span className="text-zinc-100">business owner</span> and a <span className="text-zinc-100">metric owner</span>.</span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/about/playbook"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-medium hover:opacity-90 transition"
                >
                  See my playbook
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/about/proof"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900 transition"
                >
                  Evidence & dashboards
                </a>
              </div>
            </div>

            {/* Proof block */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5">
              <h3 className="font-medium">Quick highlights</h3>
              <div className="mt-3 space-y-2">
                <div className="flex items-start gap-3">
                  <LineChart className="w-4 h-4 text-cyan-300 mt-0.5" />
                  <div className="text-sm text-zinc-300">
                    <span className="text-zinc-100 font-medium">Churn ↓ 6.8%</span> QoQ across 2.1M subs
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-amber-300 mt-0.5" />
                  <div className="text-sm text-zinc-300">
                    <span className="text-zinc-100 font-medium">$4.2M ARR protected</span> via uplift targeting
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Star className="w-4 h-4 text-violet-300 mt-0.5" />
                  <div className="text-sm text-zinc-300">
                    <span className="text-zinc-100 font-medium">+31% deflection</span> from LLM support bot with eval guardrails
                  </div>
                </div>
              </div>

              <a
                href="/about/proof"
                className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-200 hover:underline"
              >
                See metrics <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pillars grid */}
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <motion.div
                key={p.key}
                variants={item}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-5"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.accent}`} />
                <div className="relative">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">
                      {p.icon}
                    </div>
                    <div>
                      <h3 className="font-medium">{p.title}</h3>
                      <p className="mt-1 text-sm text-zinc-400">{p.blurb}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.chips.map((c) => (
                      <span key={c} className="text-[11px] px-2 py-1 rounded-md border border-zinc-800 text-zinc-300">
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4">
                    <a
                      href={p.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white px-3 py-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/15 transition"
                    >
                      Deep dive <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW I WORK */}
      <section className="px-6 pb-12" id="how">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4">
          <Card className="card-accent accent--teal p-5">
            <div className="flex items-start gap-3">
              <LineChart className="w-5 h-5 text-cyan-300" />
              <div>
                <h3 className="font-medium">Impact over vanity</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Ship KPI movement: revenue lift, cost down, risk reduced.
                </p>
              </div>
            </div>
          </Card>
          <Card className="card-accent accent--violet p-5">
            <div className="flex items-start gap-3">
              <Rocket className="w-5 h-5 text-violet-300" />
              <div>
                <h3 className="font-medium">Prod-first ML</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  CI/CD for models, canaries, rollbacks, observability & SLOs.
                </p>
              </div>
            </div>
          </Card>
          <Card className="card-accent accent--amber p-5">
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 text-amber-300" />
              <div>
                <h3 className="font-medium">T-shaped builder</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Deep ML with data eng + backend to deliver the last mile.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* WORK — Rebuilt section */}
      <section id="work" className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <Header
            icon={<BarChart3 className="w-5 h-5" />}
            title="Selected Work"
            subtitle="Flagship case studies with measurable outcomes"
          />

          {/* interactive grid */}
          <motion.ul
            variants={appear}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-4"
          >
            {cases.map((c, i) => {
              const Icon =
                i === 0 ? LineChart : i === 1 ? BarChart3 : Rocket;

              return (
                <motion.li
                  key={c.title}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/60"
                >
                  {/* subtle gradient rail */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        "radial-gradient(1200px 200px at 80% -10%, rgba(120,120,255,.25), transparent 70%)",
                    }}
                  />
                  <a href={c.link} className="block p-5">
                    {/* badge / icon row */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-[11px] leading-none px-2 py-1 rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-300">
                        {c.badge}
                      </span>
                      <span className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-200">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="mt-3 font-semibold tracking-tight text-zinc-50">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400">{c.text}</p>

                    {/* stack chips */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {c.stack.slice(0, 5).map((s) => (
                        <span
                          key={s}
                          className="text-[11px] px-2 py-1 rounded-md border border-zinc-800 bg-zinc-950/70 text-zinc-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* impact row with animated arrow */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {c.impact.slice(0, 2).map((m) => (
                          <span
                            key={m}
                            className="text-[11px] px-2 py-1 rounded-md border border-zinc-800 text-zinc-300"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm text-zinc-200">
                        View details
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>

                  {/* bottom accent line that animates on hover */}
                  <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-400 via-cyan-300 to-amber-300 transition-[width] duration-500 group-hover:w-full" />
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <Header icon={<Cpu className="w-5 h-5" />} title="Skills Matrix" subtitle="ML depth · data & platform delivery" />
          <div className="grid md:grid-cols-3 gap-4">
            <div className="card-accent accent--violet p-5">
              <h3 className="font-medium flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-violet-300" /> Core ML / DS
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Python","Pandas","NumPy","scikit-learn","XGBoost","LightGBM",
                  "PyTorch","TensorFlow","AB Testing","Time Series","NLP","Vector Search",
                ].map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>

            <div className="card-accent accent--teal p-5">
              <h3 className="font-medium flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-300" /> Data Engineering
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["SQL (PG/BQ)","dbt","Airflow","Spark","Kafka","Modeling","Delta/Iceberg/Parquet"]
                  .map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>

            <div className="card-accent accent--amber p-5">
              <h3 className="font-medium flex items-center gap-2">
                <Cloud className="w-4 h-4 text-amber-300" /> MLOps / Cloud
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Docker","Kubernetes","Ray","MLflow","W&B","SageMaker/Vertex","Feature Store","CI/CD"]
                  .map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <Header icon={<Star className="w-5 h-5" />} title="What people say" />
          <div className="grid md:grid-cols-2 gap-4">
            {testimonials.map((t, i) => (
              <Card key={i}>
                <p className="text-zinc-200">“{t.quote}”</p>
                <p className="text-sm text-zinc-400 mt-2">{t.who}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WRITING */}
      <section id="writing" className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <Header icon={<Notebook className="w-5 h-5" />} title="Writing & Talks" subtitle="Short deep-dives that show senior judgment" />
          <motion.div className="grid md:grid-cols-2 gap-4" variants={appear} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            {writing.map((w) => (
              <Card key={w.title}>
                <h3 className="font-medium">{w.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{w.blurb}</p>
                <a href={w.href} className="inline-flex items-center gap-2 mt-3 text-sm text-zinc-200 hover:underline">
                  Read note <ArrowRight className="w-4 h-4" />
                </a>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <Header icon={<Mail className="w-5 h-5" />} title="Let’s build something that moves the needle" />
        </div>
        <div className="max-w-6xl mx-auto">
          <Card>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm text-zinc-300">
                  Happy to share full case studies, notebooks, and code samples.
                </p>
                <p className="text-sm text-zinc-400 mt-1">{BRAND.email}</p>
              </div>
              <div className="flex gap-3">
                <a className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/50" href={`mailto:${BRAND.email}`}>
                  Email me
                </a>
                <a className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-700" href={BRAND.linkedin} target="_blank" rel="noreferrer noopener">
                  LinkedIn
                </a>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-10 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {BRAND.name}. Built with Next.js & Tailwind.
      </footer>
    </div>
  );
}
