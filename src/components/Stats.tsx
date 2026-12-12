"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { stats, type Stat } from "@/content/site";
import { Band, TerminalLine } from "./Shell";

function format(value: number, decimals = 0) {
  return value.toFixed(decimals).replace(".", ",");
}

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, stat.value, {
      duration: reduce ? 0 : 1.6,
      ease: "easeOut",
      onUpdate: setShown,
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  const final = `${stat.prefix ?? ""}${format(stat.value, stat.decimals)}${stat.suffix ?? ""}`;
  return (
    <span ref={ref}>
      <span className="sr-only">{final}</span>
      <span aria-hidden>
        {stat.prefix}
        {format(shown, stat.decimals)}
        {stat.suffix}
      </span>
    </span>
  );
}

export function Stats() {
  return (
    // Mobile: 280px cards in a horizontal snap scroller. md+: three columns.
    <Band
      as="div"
      innerClassName="no-scrollbar grid snap-x snap-mandatory auto-cols-[280px] grid-flow-col overflow-x-auto md:auto-cols-auto md:grid-flow-row md:grid-cols-3 md:overflow-visible"
    >
      {stats.map((stat, i) => (
        <article
          key={stat.caption}
          className={`row-span-3 grid snap-start grid-rows-subgrid border-line ${i > 0 ? "border-l" : ""}`}
        >
          <div className="relative flex h-[152px] items-start gap-2 overflow-hidden p-4 md:h-[280px] md:px-10 md:pt-6 md:pb-8">
            {/* TODO(asset): add the noise overlay image from Figma over this glow */}
            <span
              aria-hidden
              className="absolute bottom-6 left-1/2 h-[35px] w-[80%] -translate-x-1/2 rounded-[10px] bg-[#393a41] blur-[40px] md:top-1/2 md:bottom-auto md:h-[65px] md:w-[62%] md:-translate-y-1/2 md:blur-[51px]"
            />
            <p className="type-pixel relative flex-1 text-accent">
              <CountUp stat={stat} />
            </p>
            {stat.delta && <p className="type-mono relative text-accent">{stat.delta}</p>}
          </div>
          <p className="type-h4 border-t border-line p-4 md:px-10 md:py-6">{stat.caption}</p>
          <div className="flex h-[52px] items-center border-t border-line px-4 md:h-20 md:px-10">
            <TerminalLine className="[&>span:last-child]:hidden md:[&>span:last-child]:inline-block">
              {stat.source}
            </TerminalLine>
          </div>
        </article>
      ))}
    </Band>
  );
}
