"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

let visited = false;

/** Fades between pages. The very first page is shown at once, so it never waits for JavaScript. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    visited = true;
  }, []);
  return (
    <motion.div initial={visited && !reduced ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
