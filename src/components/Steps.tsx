"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { steps } from "@/content/site";
import { Band, TerminalLine } from "./Shell";

/** Seconds the progress line spends on each step. */
const STEP_S = 1.2;

/**
 * Four steps. When scrolled into view a green line runs along the number row
 * and each number switches from grey to green as the line reaches it.
 */
export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const run = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });

  return (
    <Band as="div">
      {/* Mobile: 240px cards in a horizontal snap scroller. lg+: four columns. */}
      <div
        ref={ref}
        className="relative no-scrollbar grid snap-x snap-mandatory auto-cols-[240px] grid-flow-col overflow-x-auto md:auto-cols-[minmax(240px,1fr)] lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-4 lg:overflow-visible"
      >
        {steps.map((step, i) => (
          <article
            key={step.title}
            className={`row-span-3 grid snap-start grid-rows-subgrid border-line ${i > 0 ? "border-l" : ""}`}
          >
            <p
              className="px-4 pt-4 pb-8 type-pixel text-[80px]! leading-none! transition-colors duration-300 md:px-10 md:py-6"
              style={{
                color: run ? "var(--color-accent)" : "var(--color-neutral-50)",
                transitionDelay: `${i * STEP_S}s`,
              }}
            >
              0{i + 1}
            </p>
            <div className="flex flex-col gap-2.5 px-4 pb-4 md:px-10 md:pb-6 lg:border-t lg:border-line lg:pt-6">
              <h3 className="type-h4">{step.title}</h3>
              <p className="type-body text-neutral-40">{step.text}</p>
            </div>
            <div className="flex h-[52px] items-center border-t border-line px-4 md:h-20 md:px-10">
              <TerminalLine cursor={false}>{step.command}</TerminalLine>
            </div>
          </article>
        ))}
        {/* progress line under the number row (desktop, single-row layout only) */}
        <span
          aria-hidden
          className="absolute top-[127px] left-0 hidden h-0.5 w-full origin-left bg-accent transition-transform ease-linear lg:block"
          style={{
            transform: run ? "scaleX(1)" : "scaleX(0)",
            transitionDuration: `${steps.length * STEP_S}s`,
          }}
        />
      </div>
    </Band>
  );
}
