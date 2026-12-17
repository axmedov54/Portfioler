"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** The real number is in the HTML from the start. The animation only replays it once when seen. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.1, ease: "easeOut",
      onUpdate: (latest) => { node.textContent = String(Math.round(latest)); },
    });
    return () => {
      controls.stop();
      node.textContent = String(value);
    };
  }, [inView, reduced, value]);

  return <span ref={ref}>{value}</span>;
}
