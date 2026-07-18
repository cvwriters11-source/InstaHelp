"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { IconClose, IconMenu } from "@/components/Icons";
import { navLinks } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wide transition ${
                  active
                    ? "text-brand-red"
                    : "text-white/80 hover:text-brand-red"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/pricing"
            className="rounded-md bg-brand-red px-4 py-2 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#c92f3a]"
          >
            Download
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-md p-2 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-black px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wide ${
                  pathname === link.href ? "text-brand-red" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/pricing"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-brand-red px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white"
            >
              Download
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
