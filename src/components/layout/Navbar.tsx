"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/frze-data";
import { useTheme } from "@/components/ui/ThemeProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Primitives";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const links = [...NAV_LINKS, { href: "/contact", label: "Contact" }];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Frze home" className="flex shrink-0 items-center">
          <BrandLogo className="h-9 w-auto text-[var(--text)]" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active ? "text-[var(--text)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
                {active && <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)]" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Button href="/download" variant="primary" size="sm" className="hidden sm:inline-flex">
            Get the app
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--text)] hover:bg-[var(--surface-elevated)] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="fade-in border-t border-[var(--border)] bg-[var(--bg)] lg:hidden">
          <div className="wrap flex flex-col py-3">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-[var(--border)] py-3.5 font-[family-name:var(--font-display)] text-2xl text-[var(--text)] last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <Button href="/download" variant="primary" size="md" className="mt-4 w-full">
              Get the app
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
