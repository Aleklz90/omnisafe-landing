"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="flex items-center justify-between px-4 py-4 md:px-10 md:py-6">
        <Logo />

        <nav
          aria-label="Основна навігація"
          className="type-button hidden items-center gap-6 bg-white/[0.08] px-6 py-4 text-neutral-5 backdrop-blur-[3px] lg:flex"
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="type-button hidden h-11 items-center bg-accent px-4 text-neutral-100 transition-colors hover:bg-accent-bright lg:flex"
        >
          Консультація
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center bg-white/[0.08] backdrop-blur-[3px] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрити меню" : "Відкрити меню"}
          onClick={() => setOpen((v) => !v)}
        >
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

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[76px] bottom-0 flex flex-col border-t border-line bg-neutral-100 lg:hidden"
        >
          <nav aria-label="Мобільна навігація" className="flex flex-col">
            {nav.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 border-b border-line px-4 py-5"
              >
                <span className="type-mono text-accent">0{i + 1}</span>
                <span className="type-h4">{item.label}</span>
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="type-button m-4 mt-auto flex h-11 items-center justify-center bg-accent text-neutral-100"
          >
            Консультація
          </a>
        </div>
      )}
    </header>
  );
}
