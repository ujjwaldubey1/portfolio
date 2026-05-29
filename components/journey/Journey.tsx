"use client";

import { useEffect, useRef, useState } from "react";
import { JourneyStep } from "./JourneyStep";
import { TimelineRail } from "./TimelineRail";
import { journeySteps } from "@/lib/journey-data";
import { registerGSAP, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function Journey() {
  const wrapperRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    registerGSAP();
    const wrapper = wrapperRef.current;
    const panel = panelRef.current;
    if (!wrapper || !panel) return;

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "+=300%",
      pin: panel,
      scrub: 1,
      snap: { snapTo: 1 / 3, duration: 0.35 },
      onUpdate: (self) => {
        setActiveStep(Math.min(3, Math.max(0, Math.round(self.progress * 3))));
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  return (
    <section id="journey" ref={wrapperRef} className={reducedMotion ? "section-pad" : "min-h-[400vh]"}>
      <div
        ref={panelRef}
        className={`${
          reducedMotion ? "relative h-auto" : "sticky top-0 h-screen"
        } border-y border-white/10 bg-[#0c0c0c]/70 backdrop-blur-sm`}
      >
        <div className="section-pad mx-auto grid h-full w-full max-w-6xl gap-10 md:grid-cols-[280px_1fr] md:items-center">
          <TimelineRail activeStep={activeStep} />
          <div className={`relative ${reducedMotion ? "space-y-16" : "h-[420px]"}`}>
            {journeySteps.map((step, index) =>
              reducedMotion ? (
                <div key={step.id} className="relative">
                  <JourneyStep step={step} active />
                </div>
              ) : (
                <JourneyStep key={step.id} step={step} active={index === activeStep} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
