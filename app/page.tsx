"use client";

import { useEffect, useMemo, useState } from "react";

import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { Journey } from "@/components/journey/Journey";
import { Projects } from "@/components/projects/Projects";
import { Skills } from "@/components/skills/Skills";

const sections = [
  { id: "hero", label: "hero" },
  { id: "journey", label: "journey" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "signal", label: "signal" },
];

export default function Home() {
  const [active, setActive] = useState("hero");
  const observerOptions = useMemo(
    () => ({ rootMargin: "-40% 0px -40% 0px", threshold: 0 }),
    []
  );

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [observerOptions]);

  return (
    <main className="relative">
      <nav className="fixed left-0 top-0 z-40 w-full border-b border-white/10 bg-[#0c0c0c]/60 px-6 py-3 backdrop-blur-md md:px-12">
        <ul className="mx-auto flex w-full max-w-6xl items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#f0ede8]/70 md:text-sm">
          {sections.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className={`font-mono transition ${
                  active === item.id
                    ? "text-[#e05c2a] drop-shadow-[0_0_10px_rgba(224,92,42,0.45)]"
                    : "hover:text-[#f0ede8]"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <Hero />
      <Journey />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
