"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

export function SkillsBackground() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
    >
      <div
        className={`skills-grid-drift absolute inset-0 opacity-30 ${
          reducedMotion ? "" : ""
        }`}
      />
      <span
        className={`absolute -left-10 top-1/4 h-48 w-48 rounded-full bg-[#e05c2a]/20 blur-3xl ${
          reducedMotion ? "" : "skills-orb-drift-a"
        }`}
      />
      <span
        className={`absolute right-0 top-0 h-56 w-56 rounded-full bg-[#f5c97a]/15 blur-3xl ${
          reducedMotion ? "" : "skills-orb-drift-b"
        }`}
      />
      <span
        className={`absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-[#8b7ec8]/20 blur-3xl ${
          reducedMotion ? "" : "skills-orb-drift-c"
        }`}
      />
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
      >
        <path
          d="M20 150 Q120 80 200 150 T380 150"
          fill="none"
          stroke="#e05c2a"
          strokeWidth="0.5"
          strokeDasharray="4 8"
          className={reducedMotion ? "" : "skills-edge-flow"}
        />
        <path
          d="M0 80 Q100 120 200 60 T400 100"
          fill="none"
          stroke="#f5c97a"
          strokeWidth="0.5"
          strokeDasharray="4 8"
          className={reducedMotion ? "" : "skills-edge-flow"}
          style={{ animationDelay: "1.2s" }}
        />
      </svg>
    </div>
  );
}
