"use client";

import { useEffect, useRef } from "react";

const FRAME_MS = 1000 / 30;

/** A few slow points of light behind the page. Stops while the tab is hidden, still with reduced motion. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dots: { x: number; y: number; r: number; speed: number; green: boolean }[] = [];
    let frame = 0;
    let last = 0;
    let colors = { green: "", blue: "" };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const dot of dots) {
        ctx.globalAlpha = 0.18 + dot.r * 0.16;
        ctx.fillStyle = dot.green ? colors.green : colors.blue;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      for (const dot of dots) {
        dot.y -= dot.speed;
        if (dot.y < -4) {
          dot.y = canvas.height + 4;
          dot.x = Math.random() * canvas.width;
        }
      }
      draw();
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      const style = getComputedStyle(document.documentElement);
      colors = { green: style.getPropertyValue("--green"), blue: style.getPropertyValue("--blue") };
      draw();
      if (!document.hidden && !reduced.matches) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      if (canvas.width === window.innerWidth && Math.abs(canvas.height - window.innerHeight) < 120) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(46, Math.round(canvas.width / 26));
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: 0.6 + Math.random() * 1.3, speed: 0.08 + Math.random() * 0.25, green: i % 4 === 0,
      }));
      restart();
    };

    const themeObserver = new MutationObserver(restart);
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", restart);
    reduced.addEventListener("change", restart);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", restart);
      reduced.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}
