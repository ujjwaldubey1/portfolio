import { SkillGraph } from "./SkillGraph";
import { categoryColors, categoryLabels } from "@/lib/skills-data";

export function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#f5c97a]/80">
          Tech Stack as a Living System
        </p>
        <h2 className="text-4xl font-semibold md:text-6xl">
          A constellation of execution.
        </h2>

        <ul className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-wider text-[#f0ede8]/70">
          {categoryLabels.map((category) => (
            <li key={category} className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: categoryColors[category] }}
              />
              {category}
            </li>
          ))}
        </ul>

        <SkillGraph />
      </div>
    </section>
  );
}
