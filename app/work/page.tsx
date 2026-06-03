import Link from "next/link";
import { ArrowRight, Banknote, Globe2, Clock, Award } from "lucide-react";

export default function WorkLanding() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-black">
        <div className="absolute inset-0 bg-grid opacity-50" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-black bg-white px-3 py-1 text-xs font-medium uppercase tracking-widest">
              <span className="h-1.5 w-1.5 bg-black" />
              Now accepting applications
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
              Apply once.
              <br />
              Work on the most
              <br />
              important AI projects.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-black/70 md:text-xl">
              One application unlocks every frontier lab on Mercor. Remote,
              flexible, and paid in your currency — at rates that respect the
              depth of your expertise.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/work/apply"
                className="group inline-flex items-center gap-2 border border-black bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
              >
                Apply Now
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/work/dashboard"
                className="inline-flex items-center gap-2 border border-black bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
              >
                View Dashboard
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-px border border-black bg-black">
              {[
                { I: Banknote, n: "Up to $500/hr", l: "Top-band rates" },
                { I: Globe2, n: "Remote", l: "Work from anywhere" },
                { I: Clock, n: "Flexible", l: "Set your own hours" },
                { I: Award, n: "Top labs", l: "OpenAI, Anthropic, +20" },
              ].map(({ I, n, l }) => (
                <div key={n} className="bg-white p-6">
                  <I size={20} />
                  <div className="mt-4 text-2xl font-semibold tracking-tight">
                    {n}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-black/60">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px border border-black bg-black md:grid-cols-3">
          {[
            {
              k: "01",
              t: "Apply",
              b: "Upload your resume. We parse your GitHub, LinkedIn, and public papers automatically.",
            },
            {
              k: "02",
              t: "Interview",
              b: "Take a 20-minute adaptive AI interview. No scheduling, no take-home.",
            },
            {
              k: "03",
              t: "Get matched",
              b: "We surface roles that fit your score. Instant Apply with one click.",
            },
          ].map((s) => (
            <div key={s.k} className="bg-white p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-black/60">
                Step {s.k}
              </div>
              <div className="mt-3 text-2xl font-semibold tracking-tight">
                {s.t}
              </div>
              <p className="mt-3 text-sm text-black/70">{s.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-black bg-black text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Your work deserves a fair rate. Start the application.
          </h2>
          <Link
            href="/work/apply"
            className="group inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
          >
            Begin Application
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
