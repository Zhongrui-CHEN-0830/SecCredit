"use client";

import { useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Link from "next/link";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Roadmap", href: "#timeline" },
  { label: "Tech", href: "#techstack" },
  { label: "Research", href: "#research" },
  { label: "Experiments", href: "#experiments" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{ background: "color-mix(in srgb, var(--bg) 80%, transparent)", borderBottom: "1px solid var(--surface-border)" }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg" style={{ color: "var(--text)" }}>
          Secure<span style={{ color: "var(--accent)" }}>Credit</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm transition-colors hover:opacity-80"
              style={{ color: "var(--text-muted)" }}
            >
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="w-9 h-9 flex flex-col items-center justify-center gap-1.5"
          >
            <span
              className="block w-5 h-0.5 transition-transform"
              style={{
                background: "var(--text)",
                transform: open ? "rotate(45deg) translate(2px, 2px)" : "none",
              }}
            />
            <span
              className="block w-5 h-0.5 transition-opacity"
              style={{ background: "var(--text)", opacity: open ? 0 : 1 }}
            />
            <span
              className="block w-5 h-0.5 transition-transform"
              style={{
                background: "var(--text)",
                transform: open ? "rotate(-45deg) translate(2px, -2px)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3" style={{ background: "color-mix(in srgb, var(--bg) 95%, transparent)" }}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-sm py-1"
              style={{ color: "var(--text-muted)" }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
