"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Role = {
  title: string;
  rate: string;
  recentHires: number;
  initials: [string, string, string];
};

const ROLES: Role[] = [
  {
    title: "Litigation Strategy Expert",
    rate: "$150-$220/hr",
    recentHires: 24,
    initials: ["A", "S", "K"],
  },
  {
    title: "Intellectual Property & Patent Counsel",
    rate: "$180-$250/hr",
    recentHires: 15,
    initials: ["M", "R", "P"],
  },
  {
    title: "Corporate Mergers & Acquisitions Specialist",
    rate: "$200-$300/hr",
    recentHires: 9,
    initials: ["L", "F", "V"],
  },
  {
    title: "Antitrust & Competition Advisor",
    rate: "$160-$240/hr",
    recentHires: 41,
    initials: ["T", "B", "K"],
  },
  {
    title: "Tax Law & Structuring Expert",
    rate: "$150-$230/hr",
    recentHires: 48,
    initials: ["R", "K", "E"],
  },
  {
    title: "Employment & Labor Regulations Counsel",
    rate: "$130-$190/hr",
    recentHires: 11,
    initials: ["B", "R", "K"],
  },
  {
    title: "Privacy, Compliance & AI Governance Advisor",
    rate: "$150-$210/hr",
    recentHires: 58,
    initials: ["K", "E", "V"],
  },
  {
    title: "Securities & Financial Regulations Expert",
    rate: "$190-$270/hr",
    recentHires: 23,
    initials: ["V", "N", "H"],
  },
];

function Avatars({ initials }: { initials: [string, string, string] }) {
  return (
    <div className="flex -space-x-2">
      {initials.map((initial, i) => (
        <span
          key={i}
          className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-black text-[11px] font-semibold text-white ring-1 ring-neutral-200"
        >
          {initial}
        </span>
      ))}
    </div>
  );
}

function RoleCard({ role }: { role: Role }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg">
      <div>
        <h3 className="text-base font-semibold leading-snug text-black">
          {role.title}
        </h3>
        <p className="mt-1.5 text-sm text-neutral-500">{role.rate}</p>
      </div>

      <div className="mt-8 flex items-end justify-between">
        <div>
          <Avatars initials={role.initials} />
          <p className="mt-2 text-xs text-neutral-500">
            {role.recentHires} hired recently
          </p>
        </div>
        <button
          type="button"
          className="text-sm font-semibold text-black underline-offset-4 transition-all hover:underline"
        >
          Apply
        </button>
      </div>
    </article>
  );
}

export function LatestRoles() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.9;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight text-black md:text-3xl">
          Latest roles
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous roles"
            onClick={() => scrollBy("left")}
            className="grid h-9 w-9 place-items-center rounded-full border border-neutral-200 bg-white text-black transition-colors hover:bg-neutral-100"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next roles"
            onClick={() => scrollBy("right")}
            className="grid h-9 w-9 place-items-center rounded-full border border-neutral-200 bg-white text-black transition-colors hover:bg-neutral-100"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Roles grid — responsive 4x2, horizontally scrollable on small screens */}
      <div
        ref={scrollerRef}
        className="mt-8 grid auto-cols-[80%] grid-flow-col gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[45%] md:auto-cols-[30%] lg:grid-flow-row lg:grid-cols-4 lg:auto-cols-auto lg:overflow-visible"
      >
        {ROLES.map((role) => (
          <RoleCard key={role.title} role={role} />
        ))}
      </div>
    </section>
  );
}
