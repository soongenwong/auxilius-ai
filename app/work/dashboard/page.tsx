"use client";

import { useMemo, useState } from "react";
import {
  TrendingUp,
  Clock,
  Wallet,
  CheckCheck,
  ArrowRight,
  ArrowUpRight,
  Filter,
} from "lucide-react";

const APPLIED = [
  { role: "Frontier RL Researcher", lab: "Lab Andromeda", status: "Interview", date: "2026-05-22" },
  { role: "Distributed Training Eng.", lab: "Lab Helios", status: "Matched", date: "2026-05-18" },
  { role: "RLHF Lead Annotator", lab: "Lab Cygnus", status: "Reviewing", date: "2026-05-12" },
];

const PAYMENTS = [
  { period: "May 1 – May 14", hours: 62, rate: 165, status: "Paid" },
  { period: "Apr 17 – Apr 30", hours: 58, rate: 165, status: "Paid" },
  { period: "Apr 3 – Apr 16", hours: 71, rate: 150, status: "Paid" },
  { period: "Mar 20 – Apr 2", hours: 49, rate: 150, status: "Paid" },
  { period: "Mar 6 – Mar 19", hours: 64, rate: 150, status: "Paid" },
];

const PROJECTS = [
  {
    title: "Synthetic math eval — graduate level",
    lab: "Lab Andromeda",
    rate: "$160/hr",
    flat: null,
    tags: ["Math PhD", "Async"],
    hours: "10-25 / wk",
  },
  {
    title: "Adversarial red-team prompts (Tier-3 safety)",
    lab: "Lab Cygnus",
    rate: "$120/hr",
    flat: null,
    tags: ["Security", "Sensitive"],
    hours: "5-15 / wk",
  },
  {
    title: "Rust system code review — distributed scheduler",
    lab: "Lab Helios",
    rate: "$210/hr",
    flat: null,
    tags: ["Systems", "Senior"],
    hours: "20-30 / wk",
  },
  {
    title: "Clinical reasoning annotation (board-cert MDs only)",
    lab: "Lab Vela",
    rate: null,
    flat: "$2,400 flat",
    tags: ["Clinical", "Verified"],
    hours: "Project · 2 wk",
  },
  {
    title: "Korean ↔ English legal contract eval",
    lab: "Lab Pyxis",
    rate: "$95/hr",
    flat: null,
    tags: ["Legal", "Bilingual"],
    hours: "10 / wk",
  },
];

const BAR_HEIGHTS = [38, 52, 44, 68, 71, 58, 62, 80, 74, 88, 96, 91];

export default function DashboardPage() {
  const [filter, setFilter] = useState<string>("All");
  const tags = useMemo(() => {
    const t = new Set<string>(["All"]);
    PROJECTS.forEach((p) => p.tags.forEach((x) => t.add(x)));
    return Array.from(t);
  }, []);
  const filtered = PROJECTS.filter(
    (p) => filter === "All" || p.tags.includes(filter),
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <header className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-black/60">
            Welcome back
          </div>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight md:text-5xl">
            Soong Wong
          </h1>
        </div>
        <div className="flex items-center gap-2 border border-black bg-white px-3 py-1.5 text-xs uppercase tracking-widest">
          <span className="h-1.5 w-1.5 bg-black" />
          Status · Active
        </div>
      </header>

      {/* Overview stats */}
      <section className="mt-8 grid grid-cols-2 gap-px border border-black bg-black md:grid-cols-4">
        <Stat
          icon={CheckCheck}
          label="Interview Score"
          value="92"
          hint="Top 3% · ML track"
        />
        <Stat
          icon={Clock}
          label="Hours · 30d"
          value="248"
          hint="+12% vs last month"
        />
        <Stat
          icon={Wallet}
          label="Earned · YTD"
          value="$42,180"
          hint="Net of fees"
        />
        <Stat
          icon={TrendingUp}
          label="Active Matches"
          value="3"
          hint="2 new this week"
        />
      </section>

      {/* Applications & Earnings chart */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Panel
          className="lg:col-span-2"
          title="Applications"
          subtitle="Most recent · 3 of 14"
        >
          <ul className="divide-y divide-black border border-black">
            {APPLIED.map((a) => (
              <li key={a.role} className="flex items-start justify-between p-4">
                <div>
                  <div className="text-sm font-semibold">{a.role}</div>
                  <div className="text-[11px] uppercase tracking-widest text-black/60">
                    {a.lab} · {a.date}
                  </div>
                </div>
                <span
                  className={`inline-flex items-center border border-black px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest ${
                    a.status === "Matched"
                      ? "bg-black text-white"
                      : "bg-white"
                  }`}
                >
                  {a.status}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          className="lg:col-span-3"
          title="Earnings · last 12 cycles"
          subtitle="Bi-weekly · USD"
          action={
            <a
              href="#"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest hover:underline"
            >
              Export <ArrowUpRight size={12} />
            </a>
          }
        >
          <div className="border border-black bg-white p-4">
            <div className="flex items-end gap-2 h-40">
              {BAR_HEIGHTS.map((h, i) => (
                <div
                  key={i}
                  className="flex flex-1 flex-col items-center justify-end gap-1"
                >
                  <div
                    className="w-full border border-black bg-black transition-all hover:bg-white"
                    style={{ height: `${h}%` }}
                    title={`Cycle ${i + 1}`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-widest text-black/60">
              <span>C-12</span>
              <span>C-01</span>
            </div>
          </div>
        </Panel>
      </div>

      {/* Earnings table */}
      <Panel
        className="mt-10"
        title="Payouts"
        subtitle="Bi-weekly settlement · last 5 cycles"
      >
        <div className="overflow-x-auto border border-black">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-black bg-white text-[11px] uppercase tracking-widest">
              <tr>
                <Th>Period</Th>
                <Th>Hours</Th>
                <Th>Rate</Th>
                <Th>Gross</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {PAYMENTS.map((p, i) => (
                <tr
                  key={p.period}
                  className={`${i % 2 ? "bg-white" : "bg-[color:var(--muted)]"} border-t border-black`}
                >
                  <Td>{p.period}</Td>
                  <Td className="font-mono">{p.hours}</Td>
                  <Td className="font-mono">${p.rate}/hr</Td>
                  <Td className="font-mono">
                    ${(p.hours * p.rate).toLocaleString()}
                  </Td>
                  <Td>
                    <span className="inline-flex items-center gap-1 border border-black bg-black px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-white">
                      <CheckCheck size={10} /> {p.status}
                    </span>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Available projects */}
      <Panel
        className="mt-10"
        title="Available Projects"
        subtitle="Curated from active labs · instant-apply"
        action={
          <div className="flex items-center gap-2">
            <Filter size={12} />
            <div className="flex flex-wrap gap-1">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`border border-black px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest transition-colors ${
                    filter === t
                      ? "bg-black text-white"
                      : "bg-white hover:bg-black hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-px border border-black bg-black md:grid-cols-2">
          {filtered.map((p) => (
            <div
              key={p.title}
              className="group flex flex-col gap-3 bg-white p-5 transition-colors hover:bg-black hover:text-white"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-widest opacity-60">
                    {p.lab}
                  </div>
                  <h3 className="mt-1 text-base font-semibold leading-tight">
                    {p.title}
                  </h3>
                </div>
                <span className="shrink-0 border border-current px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest">
                  {p.rate ?? p.flat}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-current px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest opacity-80"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-current pt-3 text-xs">
                <span className="opacity-70">{p.hours}</span>
                <button className="inline-flex items-center gap-1 font-semibold uppercase tracking-widest underline-offset-4 hover:underline">
                  Instant Apply <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Stat({
  icon: I,
  label,
  value,
  hint,
}: {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-widest text-black/60">
          {label}
        </span>
        <I size={16} />
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-widest text-black/60">
        {hint}
      </div>
    </div>
  );
}

function Panel({
  title,
  subtitle,
  action,
  className,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={className}>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {subtitle && (
            <p className="text-[11px] uppercase tracking-widest text-black/60">
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-2 font-semibold">{children}</th>;
}
function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}
