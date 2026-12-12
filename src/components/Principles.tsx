"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { principles } from "@/content/site";
import { GridBackground } from "./GridBackground";
import { Band } from "./Shell";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className={dir === "left" ? "rotate-180" : undefined}
    >
      <path d="M6 16h20m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Principles() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const item = principles[active];
  const go = (step: number) =>
    setActive((a) => (a + step + principles.length) % principles.length);

  // TODO(asset): the nav buttons stand in for Figma "Secondary Button" (80×160);
  // the slide background image ("image 34") is not exported yet.
  const navButton =
    "absolute top-1/2 z-10 grid h-20 w-12 -translate-y-1/2 place-items-center border border-line bg-neutral-100 text-neutral-0 transition-colors hover:bg-neutral-0 hover:text-neutral-100 md:h-40 md:w-20";

  return (
    <Band as="div">
      <div
        className="relative flex min-h-[480px] items-center justify-center overflow-hidden px-14 py-16 md:px-28"
        aria-roledescription="carousel"
        aria-label="Наші принципи"
      >
        <GridBackground labels={false} />
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 h-[289px] w-[77%] -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-neutral-60 opacity-40 blur-[51px]"
        />

        <button type="button" className={`${navButton} left-0 border-l-0`} onClick={() => go(-1)} aria-label="Попередній принцип">
          <Arrow dir="left" />
        </button>
        <button type="button" className={`${navButton} right-0 border-r-0`} onClick={() => go(1)} aria-label="Наступний принцип">
          <Arrow dir="right" />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none relative flex max-w-[678px] flex-col items-center gap-6 text-center"
            aria-live="polite"
          >
            <h3 className="flex items-start gap-4 text-accent">
              <span className="type-mono">0{active + 1}</span>
              <span className="type-h3">{item.title}</span>
            </h3>
            <p className="type-h4 text-neutral-20">{item.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Band>
  );
}
