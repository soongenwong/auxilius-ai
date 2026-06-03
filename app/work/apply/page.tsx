"use client";

import { useEffect, useRef, useState } from "react";
import {
  Upload,
  FileText,
  Code2,
  Briefcase,
  Check,
  Loader2,
  Video,
  Mic,
  CircleDot,
  Square,
  ArrowRight,
  ArrowLeft,
  Camera,
  CheckCheck,
} from "lucide-react";
import Link from "next/link";

const STEPS = ["Profile", "Interview", "Submit"] as const;

export default function ApplyPage() {
  const [step, setStep] = useState(0);
  return (
    <div className="mx-auto max-w-5xl px-6 py-10 md:py-16">
      <Stepper step={step} />

      <div className="mt-8">
        {step === 0 && <ProfileStep onNext={() => setStep(1)} />}
        {step === 1 && (
          <InterviewStep
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}
        {step === 2 && <SubmitStep onBack={() => setStep(1)} />}
      </div>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <div className="grid grid-cols-3 gap-px border border-black bg-black">
      {STEPS.map((s, i) => {
        const active = i === step;
        const done = i < step;
        return (
          <div
            key={s}
            className={`flex items-center gap-3 p-4 ${
              active
                ? "bg-black text-white"
                : done
                  ? "bg-white text-black"
                  : "bg-white text-black/50"
            }`}
          >
            <span
              className={`grid h-7 w-7 place-items-center border ${
                active
                  ? "border-white"
                  : done
                    ? "border-black bg-black text-white"
                    : "border-black"
              } font-mono text-xs`}
            >
              {done ? <Check size={14} /> : String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="text-xs uppercase tracking-widest opacity-70">
                Step {i + 1}
              </div>
              <div className="text-sm font-semibold">{s}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------- Step 1: Profile + Resume parsing -------------------- */

function ProfileStep({ onNext }: { onNext: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parsedAt, setParsedAt] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const handleFile = (f: File) => {
    setFile(f);
    setParsing(true);
    setParsedAt(null);
    setTimeout(() => {
      setParsing(false);
      setParsedAt(Date.now());
    }, 2600);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <Card title="Resume" subtitle="Upload your CV — PDF, DOCX, or TXT.">
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={`group relative flex cursor-pointer flex-col items-center justify-center gap-3 border-2 border-dashed p-12 transition-colors ${
              dragging
                ? "border-black bg-black text-white"
                : "border-black bg-white hover:bg-black hover:text-white"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              className="sr-only"
              accept=".pdf,.doc,.docx,.txt"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
            <Upload size={28} />
            <div className="text-center">
              <div className="text-sm font-semibold">
                Drag & drop your resume
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest opacity-70">
                or click to browse
              </div>
            </div>
          </label>

          {file && (
            <div className="mt-4 flex items-center justify-between border border-black bg-white p-3">
              <div className="flex items-center gap-3">
                <FileText size={18} />
                <div>
                  <div className="text-sm font-semibold">{file.name}</div>
                  <div className="text-[11px] uppercase tracking-widest text-black/60">
                    {(file.size / 1024).toFixed(1)} KB
                  </div>
                </div>
              </div>
              {parsing ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Check size={18} />
              )}
            </div>
          )}
        </Card>

        <div className="mt-6">
          <Card
            title="Public Footprint"
            subtitle="We pull public signals to enrich your application. Nothing private."
          >
            <div className="grid grid-cols-1 gap-px border border-black bg-black md:grid-cols-2">
              <FootprintRow
                icon={Code2}
                label="GitHub"
                value="@soongenwong"
                meta="412 commits · 28 repos"
              />
              <FootprintRow
                icon={Briefcase}
                label="LinkedIn"
                value="/in/soongenwong"
                meta="Connected"
              />
            </div>
          </Card>
        </div>
      </div>

      <div className="lg:col-span-2">
        <Card
          title="AI Parser"
          subtitle="What our engine sees while you wait."
        >
          <ParseConsole parsing={parsing} done={parsedAt !== null} />

          <div className="mt-6 flex items-center justify-end gap-3">
            <Link
              href="/work"
              className="border border-black px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white"
            >
              Cancel
            </Link>
            <button
              onClick={onNext}
              disabled={!parsedAt}
              className="group inline-flex items-center gap-2 border border-black bg-black px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-black disabled:hover:text-white"
            >
              Continue
              <ArrowRight size={16} />
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function FootprintRow({
  icon: I,
  label,
  value,
  meta,
}: {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  value: string;
  meta: string;
}) {
  return (
    <div className="flex items-center justify-between bg-white p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center border border-black">
          <I size={16} />
        </span>
        <div>
          <div className="text-[11px] uppercase tracking-widest text-black/60">
            {label}
          </div>
          <div className="font-mono text-sm">{value}</div>
        </div>
      </div>
      <div className="text-right text-[11px] uppercase tracking-widest text-black/60">
        {meta}
      </div>
    </div>
  );
}

function ParseConsole({ parsing, done }: { parsing: boolean; done: boolean }) {
  const lines = [
    "> reading PDF · 248 KB",
    "> extracting sections [education, experience, skills]",
    "> fetching github.com/soongenwong/* · 28 repos",
    "> normalizing LinkedIn footprint",
    "> embedding · 768-dim vector",
    "> matching 14 active project archetypes",
    "> compiling skill graph · 1,294 nodes",
    "> done. profile ready for review",
  ];

  const [shown, setShown] = useState<number>(0);

  useEffect(() => {
    if (!parsing && !done) {
      setShown(0);
      return;
    }
    if (parsing) {
      let i = 0;
      const t = setInterval(() => {
        i += 1;
        setShown(i);
        if (i >= lines.length - 1) clearInterval(t);
      }, 300);
      return () => clearInterval(t);
    }
    if (done) setShown(lines.length);
  }, [parsing, done, lines.length]);

  return (
    <div className="border border-black bg-white">
      <div className="flex items-center justify-between border-b border-black px-3 py-2 font-mono text-[11px] uppercase tracking-widest">
        <span className="flex items-center gap-2">
          {parsing ? (
            <Loader2 size={12} className="animate-spin" />
          ) : done ? (
            <CheckCheck size={12} />
          ) : (
            <CircleDot size={12} />
          )}
          parser.log
        </span>
        <span>{parsing ? "running" : done ? "complete" : "idle"}</span>
      </div>
      <pre className="min-h-[220px] overflow-x-auto p-4 font-mono text-[11px] leading-relaxed">
        {lines.slice(0, shown).join("\n")}
        {parsing && shown < lines.length && (
          <span className="inline-block w-2 animate-pulse bg-black">&nbsp;</span>
        )}
      </pre>
    </div>
  );
}

/* -------------------- Step 2: AI Video Interview -------------------- */

const QUESTIONS = [
  "Walk me through the most technically complex project you've engineered. What were the key trade-offs?",
  "Describe a time you debugged a problem nobody else on the team could solve. What was the actual root cause?",
  "If you had to design a system to label 10M tokens of preference data with <2% error, how would you start?",
];

function InterviewStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const s = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop());
          return;
        }
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          videoRef.current.play().catch(() => {});
        }
      } catch (e) {
        setCameraError(
          e instanceof Error ? e.message : "Camera unavailable",
        );
      }
    })();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  const toggleRecord = () => {
    if (recording) {
      setRecording(false);
      setCompleted((c) => Array.from(new Set([...c, qIdx])));
    } else {
      setElapsed(0);
      setRecording(true);
    }
  };

  const nextQuestion = () => {
    setRecording(false);
    if (qIdx < QUESTIONS.length - 1) {
      setQIdx((i) => i + 1);
      setElapsed(0);
    } else {
      onNext();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Camera feed */}
      <div className="lg:col-span-3">
        <div className="border border-black bg-black">
          <div className="flex items-center justify-between border-b border-black bg-white px-4 py-2 text-[11px] uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <Camera size={12} />
              Camera feed
            </span>
            <span className="flex items-center gap-2 font-mono">
              {recording && (
                <span className="h-2 w-2 animate-pulse bg-black" />
              )}
              {formatTime(elapsed)}
            </span>
          </div>

          <div className="relative aspect-video w-full bg-black">
            {stream ? (
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className="absolute inset-0 h-full w-full object-cover [transform:scaleX(-1)]"
              />
            ) : (
              <MockWaveform error={cameraError} />
            )}
            {recording && (
              <div className="absolute left-3 top-3 inline-flex items-center gap-2 border border-white bg-black px-2 py-1 text-[10px] font-mono uppercase tracking-widest text-white">
                <span className="h-1.5 w-1.5 animate-pulse bg-white" /> Rec
              </div>
            )}
            <div className="absolute right-3 top-3 inline-flex items-center gap-2 border border-white bg-black px-2 py-1 text-[10px] font-mono uppercase tracking-widest text-white">
              <Mic size={10} /> 48 kHz
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-black bg-white p-4">
            <button
              onClick={toggleRecord}
              className={`inline-flex items-center gap-2 border border-black px-5 py-2 text-sm font-semibold transition-colors ${
                recording
                  ? "bg-white text-black hover:bg-black hover:text-white"
                  : "bg-black text-white hover:bg-white hover:text-black"
              }`}
            >
              {recording ? (
                <>
                  <Square size={14} /> Stop
                </>
              ) : (
                <>
                  <CircleDot size={14} /> Record answer
                </>
              )}
            </button>
            <button
              onClick={nextQuestion}
              disabled={!completed.includes(qIdx)}
              className="group inline-flex items-center gap-2 border border-black bg-white px-5 py-2 text-sm font-semibold transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black"
            >
              {qIdx === QUESTIONS.length - 1 ? "Finish" : "Next question"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest hover:underline"
          >
            <ArrowLeft size={14} /> Back to profile
          </button>
          <div className="text-[11px] uppercase tracking-widest text-black/60">
            Question {qIdx + 1} of {QUESTIONS.length}
          </div>
        </div>
      </div>

      {/* AI Interviewer */}
      <div className="lg:col-span-2">
        <div className="border border-black bg-white">
          <div className="flex items-center justify-between border-b border-black px-4 py-2 text-[11px] uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <Video size={12} />
              AI Interviewer
            </span>
            <span className="flex items-center gap-1 font-mono">
              <span className="h-1.5 w-1.5 animate-pulse bg-black" /> Listening
            </span>
          </div>
          <div className="space-y-4 p-5">
            <div className="border border-black bg-black p-4 text-white">
              <div className="text-[10px] uppercase tracking-widest text-white/70">
                Mercor · Q{qIdx + 1}
              </div>
              <p className="mt-2 text-base leading-relaxed">
                {QUESTIONS[qIdx]}
              </p>
            </div>

            <div className="border border-black bg-white p-4">
              <div className="text-[10px] uppercase tracking-widest text-black/60">
                Tips
              </div>
              <ul className="mt-2 space-y-1 text-xs text-black/80">
                <li>· 2-4 minute answers work best</li>
                <li>· Be specific. Quantify outcomes where you can</li>
                <li>· Trade-offs and failures are scored, not penalized</li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {QUESTIONS.map((_, i) => (
                <span
                  key={i}
                  className={`grid h-7 w-7 place-items-center border border-black text-[11px] font-mono ${
                    completed.includes(i)
                      ? "bg-black text-white"
                      : i === qIdx
                        ? "bg-white"
                        : "bg-white text-black/40"
                  }`}
                >
                  {completed.includes(i) ? <Check size={12} /> : i + 1}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockWaveform({ error }: { error: string | null }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black text-white">
      <div className="flex h-20 items-end gap-1">
        {Array.from({ length: 32 }).map((_, i) => (
          <span
            key={i}
            className="w-1.5 origin-bottom bg-white animate-pulse-bar"
            style={{
              height: "100%",
              animationDelay: `${(i * 80) % 1200}ms`,
            }}
          />
        ))}
      </div>
      <div className="text-center">
        <div className="text-xs uppercase tracking-widest text-white/60">
          Camera not connected
        </div>
        <div className="mt-1 max-w-sm px-6 text-sm">
          {error ?? "Audio-only fallback active. We're capturing your voice."}
        </div>
      </div>
    </div>
  );
}

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

/* -------------------- Step 3: Submit -------------------- */

function SubmitStep({ onBack }: { onBack: () => void }) {
  return (
    <Card
      title="Application submitted"
      subtitle="We're reviewing your interview and scoring your profile."
    >
      <div className="grid grid-cols-1 gap-px border border-black bg-black md:grid-cols-3">
        {[
          ["Profile", "Parsed"],
          ["Interview", "Recorded"],
          ["Match queue", "Active"],
        ].map(([l, v]) => (
          <div key={l} className="bg-white p-4">
            <div className="text-[11px] uppercase tracking-widest text-black/60">
              {l}
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm font-semibold">
              <Check size={14} /> {v}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-xl text-sm text-black/70">
        You'll receive an email within 24-48 hours with your score and any
        matched roles. In the meantime, you can preview your dashboard below.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 border border-black bg-white px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white"
        >
          <ArrowLeft size={14} /> Back
        </button>
        <Link
          href="/work/dashboard"
          className="group inline-flex items-center gap-2 border border-black bg-black px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
        >
          Open dashboard
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </Card>
  );
}

/* -------------------- shared -------------------- */

function Card({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-black bg-white p-6 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {subtitle && (
            <p className="mt-1 text-sm text-black/60">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}
