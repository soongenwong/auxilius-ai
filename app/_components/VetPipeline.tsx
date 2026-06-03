"use client";

import { useState } from "react";
import {
  Globe,
  Code2,
  Briefcase,
  Video,
  CheckCheck,
  FileSearch,
} from "lucide-react";

type Stage = {
  k: string;
  title: string;
  body: string;
  icon: React.ComponentType<{ size?: number }>;
  meta: string;
};

const STAGES: Stage[] = [
  {
    k: "01",
    title: "Global Sourcing",
    body: "We surface candidates from 180+ countries — from PhD programs to underrepresented engineering hubs that traditional recruiters miss.",
    icon: Globe,
    meta: "468,213 in pipeline",
  },
  {
    k: "02",
    title: "Footprint Scrape",
    body: "We analyze public signals — GitHub commits, ArXiv papers, LinkedIn velocity, Kaggle ranks — to build an objective competence vector.",
    icon: Code2,
    meta: "1,294 signals / candidate",
  },
  {
    k: "03",
    title: "Resume + LinkedIn Parse",
    body: "Our LLM normalizer extracts skills, seniority, and trajectory across 14 languages and infers comparable scope across employers.",
    icon: Briefcase,
    meta: "P95 parse · 1.2s",
  },
  {
    k: "04",
    title: "AI Video Interview",
    body: "Candidates take a 20-minute adaptive interview. Our interviewer asks technical follow-ups based on prior answers — no two interviews are alike.",
    icon: Video,
    meta: "Adaptive · multi-modal",
  },
  {
    k: "05",
    title: "Composite Score",
    body: "Every candidate receives a calibrated score with confidence interval. We benchmark against role-specific outcomes from real placements.",
    icon: FileSearch,
    meta: "0.94 hire-success AUC",
  },
  {
    k: "06",
    title: "Match & Deploy",
    body: "We surface a shortlist within hours. You interview, hire, and onboard via Mercor — payroll, compliance, and IP handled in 100+ countries.",
    icon: CheckCheck,
    meta: "Avg time-to-hire · 36h",
  },
];

export function VetPipeline() {
  const [active, setActive] = useState(0);
  const Stage = STAGES[active];
  const Icon = Stage.icon;

  return (
    <section id="vet" className="border-b border-black bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-black/60">
              The Vetting Pipeline
            </div>
            <h2 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
              Six stages between a name and a hire.
            </h2>
          </div>
          <p className="max-w-md text-sm text-black/70">
            Click any stage to inspect what the engine actually does. No human
            reviewer sees a candidate until the score crosses your threshold.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-black bg-black lg:grid-cols-6">
          {STAGES.map((s, i) => (
            <button
              key={s.k}
              onClick={() => setActive(i)}
              className={`group flex flex-col items-start gap-3 p-5 text-left transition-colors ${
                active === i
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-black hover:text-white"
              }`}
            >
              <span className="font-mono text-xs">{s.k}</span>
              <span className="text-sm font-semibold leading-tight">
                {s.title}
              </span>
              <span
                className={`mt-auto h-1 w-8 ${
                  active === i ? "bg-white" : "bg-black group-hover:bg-white"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-px grid grid-cols-1 gap-px border-x border-b border-black bg-black lg:grid-cols-12">
          <div className="bg-white p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-black bg-black text-white">
                <Icon size={18} />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-black/60">
                Stage {Stage.k} / 06
              </span>
            </div>
            <h3 className="mt-6 text-3xl font-semibold tracking-tight">
              {Stage.title}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-black/70">
              {Stage.body}
            </p>
            <div className="mt-6 inline-flex border border-black px-3 py-1 font-mono text-xs">
              {Stage.meta}
            </div>
          </div>

          <div className="bg-white p-8 lg:col-span-5">
            <div className="border border-black bg-white">
              <div className="flex items-center justify-between border-b border-black px-3 py-2 font-mono text-[11px] uppercase tracking-widest">
                <span>engine.log</span>
                <span>tail · -f</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed">
                {`> stage:${Stage.k} :: ${Stage.title.toLowerCase()}
> status: OK
> p50_latency: 412ms
> p99_latency: 1.4s
> samples: 12,403
> confidence: 0.94 ± 0.02
> rejected: 11.6%
> escalated_to_human: 0.3%`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
