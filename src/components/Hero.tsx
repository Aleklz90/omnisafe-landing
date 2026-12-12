"use client";

import { useState } from "react";
import { hero } from "@/content/site";
import { GridBackground } from "./GridBackground";
import { TypedPhrase } from "./TypedPhrase";

export function Hero() {
  const [index, setIndex] = useState(0);

  return (
    <section
      id="top"
      className="relative flex min-h-[720px] flex-col overflow-hidden bg-neutral-100 px-4 pt-24 pb-6 md:min-h-[800px] md:px-[120px] md:py-20"
    >
      {/* TODO(asset): replace this gradient with the blurred "solution-01" image
          and the "New Project (1)" noise overlay exported from Figma. */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(40% 55% at 28% 45%, #6b7078 0%, transparent 70%), radial-gradient(38% 50% at 72% 55%, #50555c 0%, transparent 70%)",
          filter: "blur(68px)",
        }}
      />
      <GridBackground />

      <div className="pointer-events-none relative flex flex-1 flex-col items-center justify-center">
        <h1 className="flex flex-col items-center gap-2 md:gap-4">
          <span className="type-h1 bg-neutral-20 px-2 text-neutral-80 backdrop-blur-[2px]">
            {hero.brand}
          </span>
          <span className="flex items-start gap-2 bg-neutral-0 px-2 md:gap-3">
            <span className="type-mono text-neutral-100">0{index + 1}</span>
            <span className="type-h1 text-center text-neutral-80 md:whitespace-nowrap">
              <TypedPhrase phrases={hero.phrases} onIndex={setIndex} />
            </span>
          </span>
        </h1>
      </div>

      <div className="relative flex justify-center px-2 md:px-0">
        <a
          href={hero.cta.href}
          className="type-button flex h-[60px] w-full items-center justify-center border border-neutral-0 px-4 text-neutral-0 transition-colors hover:bg-neutral-0 hover:text-neutral-100 md:h-11 md:w-auto"
        >
          {hero.cta.label}
        </a>
      </div>
    </section>
  );
}
