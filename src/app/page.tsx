"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, ArrowRight, Rocket, ShieldCheck, LineChart,
  Cpu, Database, Cloud, BarChart3, Notebook
} from "lucide-react";

/** --------- Brand --------- */
const BRAND = {
  name: "Narasimha Reddy Putta",
  role: "Data Science · ML Engineering · MLOps",
  blurb:
    "I ship production ML — fast experiments, reliable pipelines, and measurable business lift.",
  location: "Chicago, IL · Open to Hybrid/Remote",
  email: "narasimhareddy.putta@proton.me",
  github: "https://github.com/yourhandle",
  linkedin: "https://www.linkedin.com/in/yourhandle/",
};

/** --------- Data --------- */
const metrics = [
  { label: "Churn ↓", value: "6.8%", hint: "QoQ across 2.1M subs" },
  { label: "ARR protected", value: "$4.2M", hint: "Uplift-targeted offers" },
  { label: "Deflection", value: "+31%", hint: "LLM support bot" },
];

const cases = [
  {
    badge: "Classification · Uplift",
    title: "Churn early-warning + incentive optimization",
    text: "Risk scoring, treatment effect modeling, drift monitors, and guarded rollout.",
    stack: ["PyTorch","XGBoost","Airflow","AWS EKS","MLflow"],
  },
  {
    badge: "Time Series · Probabilistic",
    title: "Demand forecasting for dark stores",
    text: "Hierarchical quantile forecasts; FastAPI service with auto-backtesting.",
    stack: ["LightGBM","Ray","dbt","BigQuery"],
  },
  {
    badge: "RAG · Evaluation",
    title: "LLM retrieval for support automation",
    text: "Hybrid search, evaluator-driven guardrails; quality & safety dashboards.",
    stack: ["FAISS","FastAPI","LangChain","Postgres"],
  },
];

/** Logos for the “Toolbelt” wall (CDN SVGs, no extra npm packages) */
const skillLogos = [
  { name: "Python",  logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", href: "https://www.python.org" },
  { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg", href: "https://pytorch.org" },
  { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg", href: "https://www.tensorflow.org" },
  { name: "scikit-learn", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg", href: "https://scikit-learn.org" },
  { name: "XGBoost", logo: "https://avatars.githubusercontent.com/u/21003710?s=200&v=4", href: "https://xgboost.ai" },
  { name: "LightGBM", logo: "https://avatars.githubusercontent.com/u/42425626?s=200&v=4", href: "https://lightgbm.readthedocs.io" },
  { name: "Pandas", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", href: "https://pandas.pydata.org" },
  { name: "NumPy", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", href: "https://numpy.org" },

  { name: "dbt", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dbt/dbt-original.svg", href: "https://www.getdbt.com" },
  { name: "Airflow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apacheairflow/apacheairflow-original.svg", href: "https://airflow.apache.org" },
  { name: "Spark", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachespark/apachespark-original.svg", href: "https://spark.apache.org" },
  { name: "Kafka", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg", href: "https://kafka.apache.org" },
  { name: "Postgres", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", href: "https://www.postgresql.org" },
  { name: "BigQuery", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", href: "https://cloud.google.com/bigquery" },

  { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", href: "https://www.docker.com" },
  { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg", href: "https://kubernetes.io" },
  { name: "Ray", logo: "https://avatars.githubusercontent.com/u/19429998?s=200&v=4", href: "https://www.ray.io" },
  { name: "MLflow", logo: "https://avatars.githubusercontent.com/u/45109972?s=200&v=4", href: "https://mlflow.org" },
  { name: "Weights & Biases", logo: "https://avatars.githubusercontent.com/u/365630?s=200&v=4", href: "https://wandb.ai" },
  { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg", href: "https://aws.amazon.com" },
  { name: "GCP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", href: "https://cloud.google.com" },
  { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", href: "https://azure.microsoft.com" },

  { name: "FastAPI", logo: "https://avatars.githubusercontent.com/u/59577204?s=200&v=4", href: "https://fastapi.tiangolo.com" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", href: "https://nodejs.org" },
];

/** --------- Motion helpers --------- */
const fade = (d = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: d, ease: [0.22,1,0.36,1] } },
});
const appear = { initial: { opacity: 0 }, whileInView: { opacity: 1, transition: { staggerChildren: 0.06 } }, viewport: { once: true } };
const item = { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

/** --------- Atoms --------- */
const IconLink = ({ href, label, children }:{href:string;label:string;children:React.ReactNode}) => (
  <a
    href={href} target="_blank" rel="noreferrer" aria-label={label}
    className="p-2 rounded-xl border border-transparent hover:border-zinc-800 hover:bg-zinc-900/60 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-700"
  >
    {children}
  </a>
);

const Card = ({ children, className="" }:{children:React.ReactNode; className?:string}) => (
  <motion.div
    variants={item}
    className={`rounded-2xl border border-zinc-800/90 bg-zinc-950/60 backdrop-blur-md p-6 shadow-[0_6px_30px_-12px_rgba(0,0,0,.6)] hover:shadow-[0_20px_44px_-24px_rgba(0,0,0,.85)] transition-all ${className}`}
    whileHover={{ y: -2 }}
  >{children}</motion.div>
);

const Tag = ({ children }:{children:React.ReactNode}) => (
  <span className="px-2 py-1 rounded-full border border-zinc-800 bg-zinc-950/70 text-xs text-zinc-300">{children}</span>
);

/** --------- Page --------- */
export default function Home() {
  return (
    <div className="w-full text-foreground">

      {/* NAV — professional */}
      <nav className="sticky top-0 z-30 full-bleed bg-black/55 backdrop-blur border-b border-white/10">
        <div className="w-full px-6 py-3 flex items-center justify-between">
          <a href="/" className="font-semibold tracking-tight hover:opacity-90">
            {BRAND.name}
          </a>

          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#writing" className="hover:text-white">Writing</a>
            <a href="#contact" className="hover:text-white">Contact</a>
            <a
              href="/resume.pdf"
              className="px-3 py-1.5 rounded-lg border border-zinc-700 hover:bg-zinc-900/60"
            >
              Resume
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2 text-zinc-300">
            <IconLink href={BRAND.github} label="GitHub"><Github className="w-5 h-5"/></IconLink>
            <IconLink href={BRAND.linkedin} label="LinkedIn"><Linkedin className="w-5 h-5"/></IconLink>
            <IconLink href={`mailto:${BRAND.email}`} label="Email"><Mail className="w-5 h-5"/></IconLink>
          </div>
        </div>
      </nav>

      {/* BANNER — full-bleed, right-aligned content */}
      <section className="full-bleed relative h-[78vh] min-h-[560px] overflow-hidden">
        <img src="/banner.jpg" alt="Banner" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
          className="relative z-10 h-full flex items-center justify-end"
        >
          <div className="px-6 sm:px-10 lg:px-16 max-w-[720px] text-right">
            <h1 className="text-4xl md:text-6xl font-bold text-white">Narasimha Reddy Putta</h1>
            <p className="mt-4 text-lg md:text-xl text-zinc-200">
              Data Science · ML Engineering · MLOps — Building production ML that ships.
            </p>
            <div className="mt-8 flex justify-end gap-4">
              <a href="#work" className="px-6 py-3 rounded-lg bg-white text-black font-medium hover:opacity-90 transition">View Work</a>
              <a href="#contact" className="px-6 py-3 rounded-lg border border-white/80 text-white font-medium hover:bg-white/10 transition">Contact Me</a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* METRICS */}
      <section className="px-6 pt-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-3">
          {metrics.map((m, i) => (
            <div key={m.label} className={`card-accent p-5 ${i===0?'accent--teal':i===1?'accent--amber':'accent--violet'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-zinc-400">{m.label}</div>
                  <div className="text-2xl font-semibold">{m.value}</div>
                </div>
                <div className="text-xs text-zinc-500">{m.hint}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT / VALUE */}
      <section id="about" className="px-6 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold">What I do</h2>
            <p className="mt-3 text-zinc-300">
              I turn data into shipped product. Senior signals: impact first, prod-ready pipelines,
              measurable ROI. I’m T-shaped — deep ML with enough data engineering and backend to
              deliver the last mile.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
            <h3 className="font-medium">Quick highlights</h3>
            <ul className="mt-2 text-sm text-zinc-300 space-y-1.5">
              <li>• Churn ↓ 6.8% QoQ (2.1M subs)</li>
              <li>• ARR protected: $4.2M via uplift targeting</li>
              <li>• LLM deflection +31% with eval guardrails</li>
            </ul>
          </div>
        </div>
      </section>

      {/* HOW I WORK — colored cards */}
      <section className="px-6 pb-12" id="how">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4">
          <motion.div variants={item} className="card-accent accent--teal p-5">
            <div className="flex items-start gap-3">
              <LineChart className="w-5 h-5 text-cyan-300" />
              <div>
                <h3 className="font-medium">Impact over vanity</h3>

                <p className="mt-1 text-sm text-zinc-400">
                  Ship KPI movement: revenue lift, cost down, risk reduced.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={item} className="card-accent accent--violet p-5">
            <div className="flex items-start gap-3">
              <Rocket className="w-5 h-5 text-violet-300" />
              <div>
                <h3 className="font-medium">Prod-first ML</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  CI/CD for models, canaries, rollbacks, observability & SLOs.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={item} className="card-accent accent--amber p-5">
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 text-amber-300" />
              <div>
                <h3 className="font-medium">T-shaped builder</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Deep ML with data eng + backend to deliver the last mile.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold">How I can help</h2>
          <div className="mt-5 grid md:grid-cols-3 gap-4">
            {[
              {t:"Production ML",d:"From notebook → service. CI/CD, canaries, rollbacks, observability."},
              {t:"Forecasting & Causal",d:"Probabilistic forecasts, uplift modeling, experiment design."},
              {t:"RAG & NLP",d:"Retrieval, eval harnesses, faithfulness guardrails, dashboards."},
            ].map(x=>(
              <div key={x.t} className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
                <h3 className="font-medium">{x.t}</h3>
                <p className="mt-1 text-sm text-zinc-400">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS — category cards + logo wall */}
      <section id="skills" className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <Header
            icon={<Cpu className="w-5 h-5" />}
            title="Skills Matrix"
            subtitle="ML depth · data & platform delivery"
          />

          {/* Category cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="card-accent accent--violet p-5">
              <h3 className="font-medium flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-violet-300" /> Core ML / DS
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Python","Pandas","NumPy","scikit-learn","XGBoost","LightGBM",
                  "PyTorch","TensorFlow","AB Testing","Time Series","NLP","Vector Search"
                ].map(s => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>

            <div className="card-accent accent--teal p-5">
              <h3 className="font-medium flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-300" /> Data Engineering
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["SQL (PG/BQ)","dbt","Airflow","Spark","Kafka","Modeling","Delta/Iceberg/Parquet"]
                  .map(s => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>

            <div className="card-accent accent--amber p-5">
              <h3 className="font-medium flex items-center gap-2">
                <Cloud className="w-4 h-4 text-amber-300" /> MLOps / Cloud
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Docker","Kubernetes","Ray","MLflow","W&B","SageMaker/Vertex","Feature Store","CI/CD"]
                  .map(s => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>
          </div>

          {/* Logo wall */}
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
            <p className="text-sm text-zinc-400">Toolbelt</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {skillLogos.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noreferrer" className="logo-chip hover:opacity-90">
                  <img src={l.logo} alt={l.name} />
                  {l.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="px-6 pb-16">
        <Header icon={<BarChart3 className="w-5 h-5" />} title="Selected Work" subtitle="Flagship case studies with measurable outcomes" />
        <motion.div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4" variants={appear} initial="initial" whileInView="whileInView" viewport={{ once:true }}>
          {cases.map((c) => (
            <Card key={c.title}>
              <div className="inline-flex items-center gap-2 text-xs text-zinc-300 border border-zinc-800 bg-zinc-950/70 rounded-full px-2 py-0.5">{c.badge}</div>
              <h3 className="mt-2 font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{c.text}</p>
              <div className="mt-3 flex flex-wrap gap-2">{c.stack.map(s => <Tag key={s}>{s}</Tag>)}</div>
            </Card>
          ))}
        </motion.div>
      </section>

      {/* WRITING */}
      <section id="writing" className="px-6 pb-20">
        <Header icon={<Notebook className="w-5 h-5" />} title="Writing & Talks" subtitle="Short deep-dives that show senior judgment" />
        <motion.div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-4" variants={appear} initial="initial" whileInView="whileInView" viewport={{ once:true }}>
          {[1,2,3,4].map(i => (
            <Card key={i}>
              <h3 className="font-medium">Drift monitors that actually catch issues (without pager fatigue)</h3>
              <p className="mt-1 text-sm text-zinc-400">Profile/data drift signals, JS/PSI divergence, shadow deploys, rollback playbook.</p>
              <a href="#" className="inline-flex items-center gap-2 mt-3 text-sm text-zinc-200 hover:underline">
                Read note <ArrowRight className="w-4 h-4"/>
              </a>
            </Card>
          ))}
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 pb-24">
        <Header icon={<Mail className="w-5 h-5" />} title="Let’s build something that moves the needle" />
        <Card>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm text-zinc-300">Happy to share full case studies, notebooks, and code samples.</p>
              <p className="text-sm text-zinc-400 mt-1">{BRAND.email}</p>
            </div>
            <div className="flex gap-3">
              <a className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/50" href={`mailto:${BRAND.email}`}>Email me</a>
              <a className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-700" href={BRAND.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-10 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {BRAND.name}. Built with Next.js & Tailwind.
      </footer>
    </div>
  );
}

/** header */
function Header({icon, title, subtitle}:{icon:React.ReactNode; title:string; subtitle?:string}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="p-2 rounded-xl bg-zinc-900/70 border border-zinc-800 shadow-inner">{icon}</div>
      <div>
        <h2 className="text-xl md:text-2xl font-semibold">{title}</h2>
        {subtitle ? <p className="text-sm text-zinc-400">{subtitle}</p> : null}
      </div>
    </div>
  );
}
