"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/#companies", label: "For Companies" },
    { href: "/work", label: "For Talent" },
    { href: "/#vet", label: "Our Vet Process" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-black bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center border border-black bg-black text-white font-bold">
            M
          </span>
          <span className="text-lg font-semibold tracking-tight">Mercor</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-black/80 transition-colors hover:text-black"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/work"
            className="text-sm font-medium underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
          <Link
            href="#hire"
            className="inline-flex items-center border border-black bg-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
          >
            Hire Talent
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="grid h-9 w-9 place-items-center border border-black md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="#hire"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center border border-black bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              Hire Talent
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
