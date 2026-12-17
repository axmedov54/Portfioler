"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n";
import type { StackScene } from "@/components/three/stack-scene";
import { StackPoster } from "@/components/three/stack-poster";

type Props = { story: Dictionary["story"]; children: React.ReactNode };

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Scroll ranges in which each step is readable. The last one stays until the stage scrolls away. */
const windows = [[0.16, 0.33], [0.37, 0.53], [0.57, 0.72], [0.76, 2]] as const;
const FADE = 0.035;

/**
 * The hero and the scroll story share one sticky stage and one 3D model.
 * Scrolling is native: progress is only read, never driven.
 */
export function HeroStory({ story, children }: Props) {
  const outer = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  const ticks = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const section = outer.current;
    const canvasHost = host.current;
    if (!section || !canvasHost) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let scene: StackScene | null = null;
    let cancelled = false;
    let queued = 0;

    const apply = () => {
      queued = 0;
      const still = reduced.matches;
      const rect = section.getBoundingClientRect();
      const p = still ? 0 : clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));

      if (hero.current) {
        const out = still ? 0 : clamp((p - 0.05) / 0.08);
        hero.current.style.opacity = String(1 - out);
        hero.current.style.transform = out ? `translateY(${-out * 48}px)` : "";
        hero.current.style.visibility = out === 1 ? "hidden" : "visible";
      }
      steps.current.forEach((step, i) => {
        if (!step) return;
        if (still) return step.removeAttribute("style");
        const [start, end] = windows[i];
        const enter = clamp((p - start) / FADE);
        const leave = clamp((p - end) / FADE);
        const opacity = enter * (1 - leave);
        step.style.opacity = String(opacity);
        step.style.visibility = opacity > 0 ? "visible" : "hidden";
        step.style.transform = `translateY(${(1 - enter) * 36 - leave * 36}px)`;
      });
      if (ticks.current) {
        ticks.current.style.opacity = still ? "0" : String(clamp((p - 0.14) / 0.04));
        Array.from(ticks.current.children).forEach((tick, i) => {
          const start = windows[i][0];
          const end = windows[i + 1]?.[0] ?? 1;
          (tick as HTMLElement).style.setProperty("--fill", String(clamp((p - start) / (end - start))));
        });
      }
      if (rect.bottom > 0) scene?.setProgress(p);
    };

    const schedule = () => {
      if (!queued) queued = requestAnimationFrame(apply);
    };
    const onPointer = (event: PointerEvent) => {
      if (reduced.matches || !finePointer.matches || section.getBoundingClientRect().bottom < 0) return;
      scene?.setPointer((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    };
    const currentTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
    const themeObserver = new MutationObserver(() => scene?.setTheme(currentTheme()));
    const resizeObserver = new ResizeObserver(() => {
      scene?.resize();
      schedule();
    });

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    reduced.addEventListener("change", schedule);
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    resizeObserver.observe(canvasHost);

    import("@/components/three/stack-scene")
      .then(({ createStackScene }) => {
        if (cancelled) return;
        scene = createStackScene(canvasHost, () => setStatus("ready"));
        scene.setTheme(currentTheme());
        scene.resize();
        if (!reduced.matches && window.scrollY < window.innerHeight * 0.3) scene.playIntro();
        apply();
      })
      // No WebGL or a failed download: the drawn poster simply stays.
      .catch(() => !cancelled && setStatus("failed"));

    return () => {
      cancelled = true;
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onPointer);
      reduced.removeEventListener("change", schedule);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={outer} id="home" className="story relative">
      <div className="stage">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-svh">
          <div className="girih absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_55%,transparent,var(--bg)_72%)]" aria-hidden="true" />
          <div ref={host} role="img" aria-label={story.visual} className={`absolute inset-0 transition-opacity duration-500 ${status === "ready" ? "opacity-100" : "opacity-0"}`} />
          <div className={`transition-opacity duration-500 ${status === "ready" ? "opacity-0" : "opacity-100"}`}><StackPoster /></div>
        </div>

        <div ref={hero} className="shell relative flex min-h-svh flex-col justify-start pt-28 pb-10 short:pt-20 short:pb-4 wide:justify-center wide:pt-20">
          {children}
        </div>

        <div className="story-steps shell pointer-events-none inset-0 motion-safe:absolute motion-reduce:pb-16">
          <h2 className="sr-only motion-reduce:not-sr-only motion-reduce:mb-8 motion-reduce:text-3xl motion-reduce:font-semibold">{story.heading}</h2>
          <ol className="motion-reduce:grid motion-reduce:gap-6 sm:motion-reduce:grid-cols-2">
            {story.steps.map((step, i) => (
              <li
                key={step.name}
                ref={(node) => { steps.current[i] = node; }}
                className="step inset-x-0 bottom-16 wide:inset-x-auto wide:top-1/2 wide:bottom-auto motion-safe:wide:max-w-[30rem] motion-safe:wide:-mt-32 motion-safe:wide:short:-mt-24 motion-safe:wide:w-[46%]"
              >
                <p className="mb-3 font-medium text-green">{step.name}</p>
                <h3 className="display text-[clamp(1.9rem,4vw,3.4rem)]">{step.title}</h3>
                <p className="mt-4 max-w-[26rem] text-lg text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <div ref={ticks} aria-hidden="true" className="absolute inset-x-0 bottom-7 flex max-w-56 gap-2 opacity-0">
            {story.steps.map((step) => (
              <span key={step.name} className="h-0.5 flex-1 overflow-hidden rounded-full bg-line">
                <span className="block h-full origin-left scale-x-(--fill) bg-green" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
