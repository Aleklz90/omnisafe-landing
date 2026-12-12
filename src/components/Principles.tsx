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
  const go = (step: number) => setActive((a) => (a + step + principles.length) % principles.length);

  // TODO(asset): the nav buttons stand in for Figma "Secondary Button"
  // (44×44 on mobile, 80×160 on desktop); the slide background image is not
  // exported yet.
  const navButton =
    "grid size-11 place-items-center border border-line bg-neutral-100 text-neutral-0 transition-colors hover:bg-neutral-0 hover:text-neutral-100 md:absolute md:top-1/2 md:z-10 md:h-40 md:w-20 md:-translate-y-1/2";

  return (
    <Band as="div">
      {/* Mobile: number over title, text, then the two buttons centred below.
          md+: buttons pinned to the left and right edges. */}
      <div
        className="relative flex min-h-[344px] flex-col items-center justify-between gap-6 overflow-hidden px-4 py-10 md:min-h-[480px] md:justify-center md:px-28 md:py-16"
        aria-roledescription="carousel"
        aria-label="Наші принципи"
      >
        <GridBackground labels={false} />
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 h-[289px] w-[77%] -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-neutral-60 opacity-40 blur-[51px]"
        />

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
            <h3 className="flex flex-col items-center gap-2 text-accent md:flex-row md:items-start md:gap-4">
              <span className="type-mono">0{active + 1}</span>
              <span className="type-h3">{item.title}</span>
            </h3>
            <p className="type-h4 text-neutral-20">{item.text}</p>
          </motion.div>
        </AnimatePresence>

        <div className="relative flex gap-6 md:static">
          <button
            type="button"
            className={`${navButton} md:left-0 md:border-l-0`}
            onClick={() => go(-1)}
            aria-label="Попередній принцип"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            className={`${navButton} md:right-0 md:border-r-0`}
            onClick={() => go(1)}
            aria-label="Наступний принцип"
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>
    </Band>
  );
}
