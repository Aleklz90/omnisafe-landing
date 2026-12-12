"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { faq } from "@/content/site";
import { Band } from "./Shell";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <Band as="div">
      <ul>
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <li key={item.q} className={i > 0 ? "border-t border-line" : undefined}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-16 w-full items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-neutral-90 md:min-h-[68px] md:px-10"
                >
                  <span className="type-mono w-6 text-accent">0{i + 1}</span>
                  <span className="type-h4 flex-1">{item.q}</span>
                  {/* TODO(asset): swap for Figma icons/Plus and icons/Minus */}
                  <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden className="shrink-0">
                    <path d="M6 16h20" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M16 6v20"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`origin-center transition-transform duration-200 ${isOpen ? "scale-y-0" : ""}`}
                    />
                  </svg>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="type-body max-w-[720px] px-4 pb-6 text-neutral-20 md:px-10 md:pb-10">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
