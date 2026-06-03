"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const ROLES = [
  "Frontier AI",
  "RLHF",
  "Software",
  "Math PhD",
  "Med",
  "Legal",
  "Security",
  "Finance",
  "Linguistics",
  "Robotics",
  "Bio",
  "Physics",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-black">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-black bg-white px-3 py-1 text-xs font-medium uppercase tracking-widest">
            <span className="h-1.5 w-1.5 bg-black" />
            Series B · Backed by Benchmark
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl"
          >
            Organizing human
            <br />
            intelligence to power
            <br />
            <span className="relative inline-block">
              the AI economy.
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-black" />
            </span>
          </motion.h1>

          <p className="mt-6 max-w-xl text-lg text-black/70 md:text-xl">
            Mercor sources, vets, and matches the world's top engineers and
            domain experts to the frontier labs that need them — at the speed
            of an API call.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="#hire"
              className="group inline-flex items-center gap-2 border border-black bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
            >
              Hire Talent
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 border border-black bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
            >
              Apply as Talent
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-black border border-black">
            {[
              ["468K+", "Vetted talent"],
              ["1.4M", "Hours worked"],
              ["$92M", "Paid to talent"],
            ].map(([n, l]) => (
              <div key={l} className="p-5">
                <dt className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {n}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-black/60">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual grid: talent matching */}
        <div className="lg:col-span-5">
          <div className="relative border border-black bg-white">
            <div className="flex items-center justify-between border-b border-black px-4 py-2 text-xs uppercase tracking-widest">
              <span>Live · Matching engine</span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-pulse bg-black" /> stream
              </span>
            </div>
            <div className="grid grid-cols-4 gap-px bg-black p-px">
              {Array.from({ length: 24 }).map((_, i) => {
                const filled = [1, 4, 7, 10, 12, 15, 18, 21, 22].includes(i);
                return (
                  <div
                    key={i}
                    className={`flex aspect-square items-center justify-center text-[10px] font-mono ${
                      filled ? "bg-black text-white" : "bg-white text-black/40"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                );
              })}
            </div>
            <div className="border-t border-black p-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest">
                <span>Candidate match</span>
                <span className="font-mono">98.4%</span>
              </div>
              <div className="mt-3 h-2 w-full border border-black">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "98.4%" }}
                  transition={{ duration: 1.4, delay: 0.4 }}
                  className="h-full bg-black"
                />
              </div>
              <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-black/60">
                <span>SHA · 0x9f4ab2</span>
                <span>t+0.42s</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative border-t border-black bg-white">
        <div className="flex items-center gap-12 overflow-hidden whitespace-nowrap py-4">
          <div className="flex animate-marquee items-center gap-12">
            {[...ROLES, ...ROLES].map((r, i) => (
              <span
                key={i}
                className="text-sm font-medium uppercase tracking-widest text-black/60"
              >
                {r} · talent
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
