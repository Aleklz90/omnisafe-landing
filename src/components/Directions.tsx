"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { directions } from "@/content/site";
import { Band, TerminalLine } from "./Shell";

export function Directions() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const dir = directions[active];
  const fade = reduce ? {} : { initial: { opacity: 0, y: 8 }, exit: { opacity: 0, y: -8 } };

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + directions.length) % directions.length;
    setActive(next);
    document.getElementById(`direction-tab-${next}`)?.focus();
  };

  return (
    <div id="directions" className="bg-neutral-100">
      <Band as="div" innerClassName="overflow-x-auto">
        <div
          role="tablist"
          aria-label="Напрямки захисту"
          onKeyDown={onKey}
          className="flex min-w-max md:grid md:min-w-0 md:grid-cols-3 xl:grid-cols-6"
        >
          {directions.map((d, i) => {
            const selected = i === active;
            return (
              <button
                key={d.tab}
                id={`direction-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="direction-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative flex h-24 w-[200px] flex-col items-end justify-between border-line p-4 text-left transition-colors md:w-auto ${
                  i > 0 ? "border-l" : ""
                } ${i > 2 ? "md:border-t xl:border-t-0" : ""} ${i === 3 ? "md:border-l-0 xl:border-l" : ""} ${
                  selected ? "text-neutral-0" : "text-neutral-30 hover:text-neutral-0"
                }`}
              >
                <span className="type-mono text-accent">0{i + 1}</span>
                <span className="type-button w-full">{d.tab}</span>
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-1 origin-left bg-accent-bright transition-transform duration-300 ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </Band>

      <Band as="div">
        <div
          id="direction-panel"
          role="tabpanel"
          aria-labelledby={`direction-tab-${active}`}
          className="grid lg:grid-cols-[427fr_853fr]"
        >
          <div className="p-4 py-8 md:p-10 lg:min-h-[648px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                {...fade}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-6"
              >
                <h3 className="type-h3 text-neutral-5">{dir.title}</h3>
                <p className="type-body text-neutral-20">{dir.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col border-t border-line lg:border-t-0 lg:border-l">
            <div className="relative grid h-[280px] place-items-center overflow-hidden md:h-[440px]">
              <span
                aria-hidden
                className="absolute top-1/2 left-1/2 h-[235px] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-neutral-60 opacity-40 blur-[51px]"
              />
              {/* TODO(asset): per-tab ASCII illustration (Figma "devault-ascii-…",
                  389×337, mix-blend-lighten) goes here. */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active}
                  {...fade}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="type-pixel relative text-accent/60"
                  aria-hidden
                >
                  0{active + 1}
                </motion.p>
              </AnimatePresence>
            </div>
            <ul className="type-body grid flex-1 border-t border-line sm:grid-cols-2 md:grid-cols-3">
              {dir.features.map((f) => (
                <li
                  key={f}
                  className="-mt-px -ml-px flex items-start gap-2 border-t border-l border-line px-4 py-6"
                >
                  <span aria-hidden className="text-accent">
                    &gt;
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band as="div" innerClassName="flex h-14 items-center px-4 md:h-20 md:px-10">
        <TerminalLine>{dir.command}</TerminalLine>
      </Band>
    </div>
  );
}
