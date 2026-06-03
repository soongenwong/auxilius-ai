"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/work", label: "Overview" },
  { href: "/work/apply", label: "Apply" },
  { href: "/work/dashboard", label: "Dashboard" },
];

export function WorkNav() {
  const pathname = usePathname();
  return (
    <nav className="hidden items-center gap-1 border border-black md:flex">
      {TABS.map((t) => {
        const active =
          t.href === "/work" ? pathname === "/work" : pathname.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
              active
                ? "bg-black text-white"
                : "bg-white text-black hover:bg-black hover:text-white"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
