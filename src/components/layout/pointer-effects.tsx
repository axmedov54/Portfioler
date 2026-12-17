"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Pointer feedback for mouse users: a ring that trails the cursor and opens over
 * anything clickable, plus the card light ([data-spot]) and tilt ([data-tilt]).
 * The system cursor stays visible, so precision never depends on the effect.
 */
export function PointerEffects() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const scale = useMotionValue(1);
  const opacity = useMotionValue(0);
  const spring = { stiffness: 480, damping: 36, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const ss = useSpring(scale, { stiffness: 320, damping: 24 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tilted: HTMLElement | null = null;

    const untilt = () => {
      if (tilted) tilted.style.transform = "";
      tilted = null;
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target : null;

      const spot = target?.closest<HTMLElement>("[data-spot]");
      if (spot) {
        const box = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${event.clientX - box.left}px`);
        spot.style.setProperty("--my", `${event.clientY - box.top}px`);
      }
      if (reduced.matches) return;

      const tilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tilt !== tilted) untilt();
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        const dx = (event.clientX - box.left) / box.width - 0.5;
        const dy = (event.clientY - box.top) / box.height - 0.5;
        tilt.style.transform = `perspective(600px) rotateX(${-dy * 9}deg) rotateY(${dx * 9}deg)`;
        tilted = tilt;
      }

      if (opacity.get() === 0) {
        sx.jump(event.clientX);
        sy.jump(event.clientY);
      }
      x.set(event.clientX);
      y.set(event.clientY);
      const typing = target?.closest("input, textarea");
      opacity.set(typing ? 0 : 1);
      scale.set(target?.closest("a, button:not(:disabled)") ? 1.7 : 1);
    };
    const leave = () => {
      opacity.set(0);
      untilt();
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y, sx, sy, scale, opacity]);

  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy, scale: ss, opacity }} className="pointer-events-none fixed top-0 left-0 z-50 -mt-4 -ml-4 size-8 rounded-full border border-green" />
  );
}
