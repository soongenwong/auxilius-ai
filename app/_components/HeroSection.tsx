import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Stat = {
  label: string;
  value: string;
};

const STATS: Stat[] = [
  { label: "Average expert rate", value: "$165/hr" },
  { label: "Active expert lawyers", value: "14.2k" },
  { label: "Daily data points curated", value: "1.2M+" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/70 to-white"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center md:py-32">
        {/* Stats pill badge */}
        <div className="inline-flex flex-col divide-y divide-neutral-200 rounded-full border border-neutral-200 bg-white text-sm shadow-sm sm:flex-row sm:divide-x sm:divide-y-0">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-center gap-1.5 px-5 py-2.5"
            >
              <span className="text-neutral-500">{stat.label}:</span>
              <span className="font-semibold text-black">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Main heading */}
        <h1 className="mt-8 max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-black md:text-6xl">
          Power the frontier of AI with Expert Legal Data
        </h1>

        {/* Sub-heading */}
        <p className="mt-6 max-w-xl text-balance text-lg text-neutral-500">
          Auxilius AI is organizing specialized legal intelligence to power the
          AI economy.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="#apply"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 sm:w-auto"
          >
            Apply to Join
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <Link
            href="#learn"
            className="inline-flex w-full items-center justify-center rounded-lg bg-neutral-100 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 sm:w-auto"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
