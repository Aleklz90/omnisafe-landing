"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 2200;

/**
 * Types each phrase, holds, erases, moves on. Reports the active index so the
 * caller can show the "01…06" counter. Static first phrase for reduced motion.
 */
export function TypedPhrase({
  phrases,
  onIndex,
}: {
  phrases: readonly string[];
  onIndex?: (index: number) => void;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(phrases[0].length);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const phrase = phrases[index];
    let delay = erasing ? ERASE_MS : TYPE_MS;
    if (!erasing && count === phrase.length) delay = HOLD_MS;

    const id = setTimeout(() => {
      if (!erasing && count === phrase.length) return setErasing(true);
      if (erasing && count === 0) {
        const next = (index + 1) % phrases.length;
        setErasing(false);
        setIndex(next);
        onIndex?.(next);
        return;
      }
      setCount((c) => c + (erasing ? -1 : 1));
    }, delay);
    return () => clearTimeout(id);
  }, [count, erasing, index, phrases, reduce, onIndex]);

  const phrase = phrases[index];
  return (
    <>
      <span className="sr-only">{phrase}</span>
      <span aria-hidden>
        {phrase.slice(0, count)}
        {/* keeps the chip from collapsing while empty */}
        {count === 0 && " "}
      </span>
    </>
  );
}
