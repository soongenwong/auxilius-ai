import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function CTASection() {
  return (
    <section id="hire" className="border-b border-black bg-black text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Start hiring
          </div>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight md:text-6xl">
            Your next ten hires
            <br />
            are already vetted.
          </h2>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <p className="max-w-lg text-base text-white/70 md:text-lg">
            Tell us what you're building. We surface a shortlist in hours, not
            weeks — and handle payroll, IP, and compliance in 100+ countries.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#"
              className="group inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
            >
              Hire Talent
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 border border-white bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
            >
              Apply as Talent
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
