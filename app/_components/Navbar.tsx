"use client";

import Link from "next/link";
import { useState } from "react";
import { Scale, ChevronDown, Menu, X } from "lucide-react";

const NAV_LINKS: { label: string; href: string; hasChevron?: boolean }[] = [
  { label: "Solutions", href: "#solutions", hasChevron: true },
  { label: "Legal Research", href: "#research" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "Legal Experts", href: "#experts" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-black text-white">
            <Scale size={18} strokeWidth={2.25} />
          </span>
          <span className="text-lg font-semibold tracking-tight text-black">
            Auxilius AI
          </span>
        </Link>

        {/* Center menu links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group inline-flex items-center gap-1 text-sm font-medium text-black transition-colors hover:text-neutral-500"
            >
              {link.label}
              {link.hasChevron && (
                <ChevronDown
                  size={15}
                  className="text-neutral-400 transition-colors group-hover:text-neutral-500"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Right: Log In */}
        <div className="hidden md:block">
          <Link
            href="#login"
            className="inline-flex items-center rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
          >
            Log In
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-lg border border-neutral-200 text-black transition-colors hover:bg-neutral-100 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-neutral-200 bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-black transition-colors hover:text-neutral-500"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#login"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-neutral-100 px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
            >
              Log In
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
