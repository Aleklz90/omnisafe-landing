"use client";

import { useRef } from "react";

/** [row, column, label] for the hex codes scattered over the 80px grid. */
const LABELS: [number, number, string][] = [
  [1, 1, "A7F3C"],
  [1, 9, "D2E91"],
  [1, 12, "B8C4F"],
  [1, 15, "F1A6D"],
  [2, 6, "C9E72"],
  [2, 10, "E4B8A"],
  [2, 14, "A3D5F"],
  [3, 2, "F7C21"],
  [3, 4, "B2A9E"],
  [3, 13, "D6F43"],
  [4, 0, "C1E8B"],
  [4, 16, "A9B72"],
  [5, 1, "E3F6C"],
  [5, 16, "D8A14"],
  [6, 6, "B5C9F"],
  [6, 12, "F2D7A"],
  [7, 4, "C4A83"],
  [7, 8, "A6E1D"],
  [7, 9, "E8B52"],
  [7, 10, "D1F9C"],
  [7, 12, "B7A64"],
  [7, 17, "F5C3E"],
  [8, 2, "C2D8A"],
  [8, 3, "A4F91"],
  [8, 6, "E6C7B"],
  [8, 14, "D9B35"],
];

const CELL = 80;
const lines = (color: string) =>
  `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`;

/**
 * 80px line grid with hex labels. A brighter copy of the grid is revealed in
 * a soft circle around the pointer (the "cursor grid" effect from the design).
 */
export function GridBackground({ labels = true }: { labels?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--glow", "1");
      }}
      onPointerLeave={() => ref.current?.style.setProperty("--glow", "0")}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: lines("var(--color-line)"),
          backgroundSize: `${CELL}px ${CELL}px`,
        }}
      />
      {labels &&
        LABELS.map(([row, col, text]) => (
          <span
            key={text}
            className="absolute grid place-items-center font-code text-[10px] leading-none text-neutral-50 opacity-40"
            style={{ top: row * CELL, left: col * CELL, width: CELL, height: CELL }}
          >
            {text}
          </span>
        ))}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--glow, 0)",
          backgroundImage: lines("var(--color-accent)"),
          backgroundSize: `${CELL}px ${CELL}px`,
          maskImage:
            "radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), black, transparent)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_250px_48px_#0a1111]" />
    </div>
  );
}
