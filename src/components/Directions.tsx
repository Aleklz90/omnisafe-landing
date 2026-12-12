"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { directions, type Direction } from "@/content/site";
import { Band, TerminalLine } from "./Shell";

/** TODO(asset): per-direction ASCII illustration from Figma goes here. */
function Illustration({ index, className }: { index: number; className: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`}>
      <span
        aria-hidden
        className="absolute top-1/2 left-1/2 h-[45%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-neutral-60 opacity-40 blur-[51px]"
      />
      <p aria-hidden className="type-pixel relative text-accent/60">
        0{index + 1}
      </p>
    </div>
  );
}

function Feature({ children }: { children: string }) {
  return (
    <>
      <span aria-hidden className="text-accent">
        &gt;
      </span>
      <span>{children}</span>
    </>
  );
}

/** Mobile and tablet: directions as an accordion, one open at a time. */
function DirectionsAccordion({
  active,
  setActive,
}: {
  active: number;
  setActive: (i: number) => void;
}) {
  const reduce = useReducedMotion();
  return (
    <ul className="lg:hidden">
      {directions.map((d, i) => {
        const open = i === active;
        return (
          <li key={d.tab} className="border-t border-line">
            <h3>
              <button
                type="button"
                id={`direction-acc-${i}`}
                aria-expanded={open}
                aria-controls={`direction-acc-panel-${i}`}
                onClick={() => setActive(open ? -1 : i)}
                className="flex min-h-[60px] w-full items-center gap-3 px-4 py-4 text-left"
              >
                <span className="type-mono w-[21px] text-accent">0{i + 1}</span>
                <span className={`type-h4 flex-1 ${open ? "text-neutral-0" : "text-neutral-30"}`}>
                  {d.title}
                </span>
                {/* TODO(asset): swap for Figma icons/Plus and icons/Minus */}
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden className="shrink-0">
                  <path d="M3 10h14" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M10 3v14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`origin-center transition-transform duration-200 ${open ? "scale-y-0" : ""}`}
                  />
                </svg>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`direction-acc-panel-${i}`}
                  role="region"
                  aria-labelledby={`direction-acc-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <Illustration index={i} className="h-[288px] border-t border-line" />
                  <div className="flex flex-col gap-6 border-t border-line px-4 py-6">
                    <div className="flex flex-col gap-3">
                      <p className="type-h3 text-neutral-5">{d.title}</p>
                      <p className="type-body text-neutral-20">{d.text}</p>
                    </div>
                    <ul className="type-body border border-line">
                      {d.features.map((f, k) => (
                        <li
                          key={f}
                          className={`flex items-start gap-2 px-4 py-3.5 ${k > 0 ? "border-t border-line" : ""}`}
                        >
                          <Feature>{f}</Feature>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="type-button flex h-11 items-center justify-center border border-neutral-0"
                    >
                      Консультація
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

/** Desktop: six tabs over a two-column panel. */
function DirectionsTabs({
  active,
  setActive,
  dir,
}: {
  active: number;
  setActive: (i: number) => void;
  dir: Direction;
}) {
  const reduce = useReducedMotion();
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
    <div className="hidden lg:block">
      <Band as="div">
        <div
          role="tablist"
          aria-label="Напрямки захисту"
          onKeyDown={onKey}
          className="grid grid-cols-6"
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
                className={`relative flex h-24 flex-col items-end justify-between border-line p-4 text-left transition-colors ${
                  i > 0 ? "border-l" : ""
                } ${selected ? "text-neutral-0" : "text-neutral-30 hover:text-neutral-0"}`}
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
          className="grid grid-cols-[427fr_853fr]"
        >
          <div className="min-h-[648px] p-10">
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

          <div className="flex flex-col border-l border-line">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                {...fade}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Illustration index={active} className="h-[440px]" />
              </motion.div>
            </AnimatePresence>
            <ul className="type-body grid flex-1 grid-cols-3 overflow-hidden border-t border-line">
              {dir.features.map((f) => (
                <li
                  key={f}
                  className="-mt-px -ml-px flex items-start gap-2 border-t border-l border-line px-4 py-6"
                >
                  <Feature>{f}</Feature>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>
    </div>
  );
}

export function Directions() {
  // -1 = everything collapsed (possible in the mobile accordion only)
  const [active, setActive] = useState(0);
  const shown = Math.max(active, 0);
  const dir = directions[shown];

  return (
    <div id="directions" className="bg-neutral-100">
      <DirectionsAccordion active={active} setActive={setActive} />
      <DirectionsTabs active={shown} setActive={setActive} dir={dir} />
      <Band as="div" innerClassName="flex h-14 items-center px-4 md:h-20 md:px-10">
        <TerminalLine>{dir.command}</TerminalLine>
      </Band>
    </div>
  );
}
