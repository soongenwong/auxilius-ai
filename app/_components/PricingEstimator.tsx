"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

const DOMAINS = [
  { k: "se", label: "Software Engineering", base: 95 },
  { k: "ml", label: "ML / Frontier AI", base: 180 },
  { k: "rlhf", label: "RLHF Annotation", base: 45 },
  { k: "phd", label: "PhD Domain Labels", base: 140 },
  { k: "med", label: "Medical / Legal", base: 220 },
] as const;

const SENIORITY = [
  { k: "mid", label: "Mid", mult: 1 },
  { k: "sr", label: "Senior", mult: 1.4 },
  { k: "staff", label: "Staff+", mult: 1.9 },
] as const;

export function PricingEstimator() {
  const [domain, setDomain] = useState<(typeof DOMAINS)[number]["k"]>("ml");
  const [seniority, setSeniority] =
    useState<(typeof SENIORITY)[number]["k"]>("sr");
  const [team, setTeam] = useState(5);
  const [hours, setHours] = useState(30);

  const { rate, weekly, etaDays } = useMemo(() => {
    const d = DOMAINS.find((x) => x.k === domain)!;
    const s = SENIORITY.find((x) => x.k === seniority)!;
    const rate = Math.round(d.base * s.mult);
    const weekly = rate * hours * team;
    const etaDays = Math.max(2, Math.round(8 - Math.log2(team) - s.mult));
    return { rate, weekly, etaDays };
  }, [domain, seniority, team, hours]);

  return (
    <section id="pricing" className="border-b border-black bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-black/60">
              Pricing · Estimator
            </div>
            <h2 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
              Pay only for vetted hours.
            </h2>
          </div>
          <p className="max-w-md text-sm text-black/70">
            Toggle the inputs to estimate your weekly burn and time-to-first
            hire. We bill on hours logged, with zero placement fees.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-black bg-black lg:grid-cols-2">
          {/* Inputs */}
          <div className="space-y-8 bg-white p-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest">
                Domain
              </div>
              <div className="mt-3 grid grid-cols-2 gap-px border border-black bg-black md:grid-cols-3">
                {DOMAINS.map((d) => (
                  <button
                    key={d.k}
                    onClick={() => setDomain(d.k)}
                    className={`p-3 text-left text-sm transition-colors ${
                      domain === d.k
                        ? "bg-black text-white"
                        : "bg-white text-black hover:bg-black hover:text-white"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-widest">
                Seniority
              </div>
              <div className="mt-3 grid grid-cols-3 gap-px border border-black bg-black">
                {SENIORITY.map((s) => (
                  <button
                    key={s.k}
                    onClick={() => setSeniority(s.k)}
                    className={`p-3 text-sm transition-colors ${
                      seniority === s.k
                        ? "bg-black text-white"
                        : "bg-white text-black hover:bg-black hover:text-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <Stepper
              label="Team size"
              value={team}
              onChange={setTeam}
              min={1}
              max={50}
              suffix="people"
            />
            <Stepper
              label="Hours per week"
              value={hours}
              onChange={setHours}
              min={5}
              max={40}
              step={5}
              suffix="hrs"
            />
          </div>

          {/* Output */}
          <div className="flex flex-col justify-between bg-white p-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60">
                Estimate
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-6xl font-semibold tracking-tight md:text-7xl">
                  ${rate}
                </span>
                <span className="text-base text-black/60">/ hour · talent</span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-px border border-black bg-black">
                <Cell
                  label="Weekly burn"
                  value={`$${weekly.toLocaleString()}`}
                />
                <Cell
                  label="Monthly"
                  value={`$${(weekly * 4).toLocaleString()}`}
                />
                <Cell label="Team" value={`${team} hires`} />
                <Cell label="Time-to-first-hire" value={`${etaDays} days`} />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href="#"
                className="group inline-flex items-center justify-between border border-black bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
              >
                Talk to sales
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <p className="text-xs text-black/60">
                Estimates are indicative. Final rates are confirmed after a
                15-minute scoping call.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stepper({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <div className="text-xs font-semibold uppercase tracking-widest">
          {label}
        </div>
        <div className="font-mono text-sm">
          {value} {suffix}
        </div>
      </div>
      <div className="mt-3 flex items-stretch border border-black">
        <button
          onClick={() => onChange(Math.max(min, value - step))}
          className="grid w-12 place-items-center border-r border-black bg-white transition-colors hover:bg-black hover:text-white"
          aria-label="decrement"
        >
          <Minus size={16} />
        </button>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 accent-black"
        />
        <button
          onClick={() => onChange(Math.min(max, value + step))}
          className="grid w-12 place-items-center border-l border-black bg-white transition-colors hover:bg-black hover:text-white"
          aria-label="increment"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white p-4">
      <div className="text-[10px] uppercase tracking-widest text-black/60">
        {label}
      </div>
      <div className="mt-1 text-xl font-semibold tracking-tight">{value}</div>
    </div>
  );
}
