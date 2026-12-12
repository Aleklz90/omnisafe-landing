"use client";

import { useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 p-4 lg:px-10 lg:py-6">
      {/* Mobile: one floating bar that expands to show the links */}
      <div className="bg-white/[0.08] px-4 py-3 backdrop-blur-[3px] lg:hidden">
        <div className="flex h-8 items-center justify-between">
          <Logo />
          <button
            type="button"
            className="-m-3 grid size-11 place-items-center"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Закрити меню" : "Відкрити меню"}
            onClick={() => setOpen((v) => !v)}
          >
            {/* TODO(asset): swap for Figma icons/Menu */}
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-full bg-neutral-5 transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full bg-neutral-5 transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
        <nav
          id="mobile-menu"
          aria-label="Основна навігація"
          hidden={!open}
          className="flex flex-col items-center gap-4 pt-6 pb-3 type-button text-neutral-5 [&[hidden]]:hidden"
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Desktop */}
      <div className="hidden items-center justify-between lg:flex">
        <Logo />
        <nav
          aria-label="Основна навігація"
          className="flex items-center gap-6 bg-white/[0.08] px-6 py-4 type-button text-neutral-5 backdrop-blur-[3px]"
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="flex h-11 items-center bg-accent px-4 type-button text-neutral-100 transition-colors hover:bg-accent-bright"
        >
          Консультація
        </a>
      </div>
    </header>
  );
}
