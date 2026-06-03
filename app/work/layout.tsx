import Link from "next/link";
import { WorkNav } from "./_components/WorkNav";

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-white">
      <header className="sticky top-0 z-50 border-b border-black bg-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
          <Link href="/work" className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center border border-black bg-black text-white font-bold">
              M
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Mercor <span className="text-black/40">/ Work</span>
            </span>
          </Link>
          <WorkNav />
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden text-xs font-medium uppercase tracking-widest hover:underline md:inline"
            >
              ← mercor.com
            </Link>
            <div className="grid h-8 w-8 place-items-center border border-black bg-white text-xs font-semibold">
              SW
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-black bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 text-xs text-black/60">
          <span>© {new Date().getFullYear()} Mercor Work</span>
          <span className="uppercase tracking-widest">
            Apply once · Get matched
          </span>
        </div>
      </footer>
    </div>
  );
}
