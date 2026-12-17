"use client";

import { motion, useReducedMotion } from "framer-motion";
import { khatam, toPath } from "@/lib/star";

/** Construction of a Khiva tile: two squares, the star between them, then smaller stars inside. */
const square = (turn: number) =>
  toPath(Array.from({ length: 4 }, (_, i) => {
    const a = (i * Math.PI) / 2 + turn;
    return [200 + 180 * Math.cos(a), 200 + 180 * Math.sin(a)];
  }));

const lines = [
  { d: square(0), color: "var(--line)" },
  { d: square(Math.PI / 4), color: "var(--line)" },
  { d: toPath(khatam(180, 200, 200)), color: "var(--blue)" },
  { d: toPath(khatam(137.8, 200, 200)), color: "var(--line)" },
  { d: toPath(khatam(105.4, 200, 200)), color: "var(--blue)" },
  { d: toPath(khatam(60, 200, 200)), color: "var(--green)" },
];

export function StarDrawing({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className} initial={reduced ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
      {lines.map(({ d, color }, i) => (
        <motion.path
          key={i} d={d} stroke={color} strokeWidth={i === 0 || i === 1 ? 1 : 1.75} strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1, transition: { duration: 1.2, delay: i * 0.22, ease: "easeInOut" } } }}
        />
      ))}
    </motion.svg>
  );
}
