import {
  Brain,
  Code2,
  Sparkles,
  GraduationCap,
  ShieldCheck,
  Scale,
  Stethoscope,
  Calculator,
} from "lucide-react";

const VERTICALS = [
  {
    icon: Brain,
    title: "Frontier AI Researchers",
    body: "Top-decile ML PhDs and senior research engineers from labs and academia. Trained on transformer internals, RL, and post-training.",
    stat: "12,400+",
    label: "Active researchers",
  },
  {
    icon: Code2,
    title: "Software Engineers",
    body: "Full-stack, distributed systems, and infra engineers vetted against production-grade async problems — not LeetCode.",
    stat: "84,200+",
    label: "Vetted engineers",
  },
  {
    icon: Sparkles,
    title: "RLHF Specialists",
    body: "Domain experts who write preference data, calibrate reward models, and red-team frontier systems at scale.",
    stat: "31,900+",
    label: "Trained annotators",
  },
  {
    icon: GraduationCap,
    title: "Expert Domain Labels",
    body: "PhDs in math, physics, chemistry, and biology producing graduate-level evals and synthetic data.",
    stat: "9,200+",
    label: "PhD-holders",
  },
  {
    icon: Stethoscope,
    title: "Medical & Clinical",
    body: "Board-certified physicians and nurses for medical reasoning, clinical eval, and HIPAA-aware annotation.",
    stat: "5,100+",
    label: "Licensed clinicians",
  },
  {
    icon: Scale,
    title: "Legal & Compliance",
    body: "Bar-admitted attorneys across 40+ jurisdictions for contract eval, regulatory reasoning, and legal RAG.",
    stat: "3,400+",
    label: "Practicing lawyers",
  },
  {
    icon: ShieldCheck,
    title: "Security & Red Team",
    body: "Offensive security engineers and CTF top-finishers for jailbreak research and agentic safety eval.",
    stat: "1,800+",
    label: "Red-teamers",
  },
  {
    icon: Calculator,
    title: "Quant & Finance",
    body: "Quant researchers and CFAs for financial reasoning, derivatives modeling, and risk eval.",
    stat: "2,700+",
    label: "Quant analysts",
  },
];

export function Verticals() {
  return (
    <section id="companies" className="border-b border-black bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-black/60">
              Talent Verticals
            </div>
            <h2 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
              Every kind of human a frontier lab needs.
            </h2>
          </div>
          <p className="max-w-md text-sm text-black/70">
            We organize talent into deeply-vetted verticals — each calibrated
            against the actual work labs ship today.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-black bg-black sm:grid-cols-2 lg:grid-cols-4">
          {VERTICALS.map((v) => {
            const I = v.icon;
            return (
              <div
                key={v.title}
                className="group relative flex flex-col gap-4 bg-white p-6 transition-colors hover:bg-black hover:text-white"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center border border-current">
                    <I size={18} />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest opacity-60">
                    {v.stat}
                  </span>
                </div>
                <h3 className="text-lg font-semibold leading-tight">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-80">{v.body}</p>
                <div className="mt-auto pt-2 text-[11px] uppercase tracking-widest opacity-60">
                  {v.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
