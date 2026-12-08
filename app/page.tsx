"use client";

import { Hero } from "@/components/hero/Hero";
import { Results } from "@/components/results/Results";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { WhatIDo } from "@/components/what-i-do/WhatIDo";
import { Experience } from "@/components/experience/Experience";
import { Projects } from "@/components/projects/Projects";
import { Skills } from "@/components/skills/Skills";
import { Education } from "@/components/education/Education";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Results />
      <CaseStudy />
      <WhatIDo />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
  );
}
