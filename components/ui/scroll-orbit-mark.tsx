"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { OrbitMark } from "@/components/ui/orbit-mark";

const RADIUS = 20.5;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ScrollOrbitMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    if (!root || !ring) return;

    let frame = 0;

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      ring.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : null;
    observer?.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, []);

  return (
    <span
      ref={rootRef}
      className={`relative inline-grid shrink-0 place-items-center ${className}`}
      style={{ "--scroll-progress": 0 } as CSSProperties}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-aqua blur-md"
        style={{ opacity: "calc(var(--scroll-progress, 0) * 0.55)" }}
      />
      <OrbitMark className="h-full w-full transition-colors duration-300 group-hover:border-aqua/50" />
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="scroll-orbit-ring pointer-events-none absolute -inset-[3px] h-[calc(100%+6px)] w-[calc(100%+6px)] -rotate-90 overflow-visible"
      >
        <circle
          cx="22"
          cy="22"
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="2"
        />
        <circle
          ref={ringRef}
          cx="22"
          cy="22"
          r={RADIUS}
          fill="none"
          stroke="#8ceaef"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>
    </span>
  );
}
