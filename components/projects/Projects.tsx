import { CaseFile } from "./CaseFile";
import { projectCases } from "@/lib/projects-data";

export function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#f5c97a]/80">
          Case Files
        </p>
        <h2 className="text-4xl font-semibold md:text-6xl">
          Classified builds from the field.
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {projectCases.map((project) => (
            <CaseFile key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
