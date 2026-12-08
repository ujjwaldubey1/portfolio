import { ArrowUpRight } from "lucide-react";
import { featuredProjects, web3Builds } from "@/lib/site";

export function Projects() {
  return (
    <section id="projects" className="section-shell section-pad">
      <p className="eyebrow">My Works</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Selected projects
      </h2>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col rounded-3xl border border-line bg-soft p-6 transition hover:border-ink/20"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold tracking-tight text-ink">
                {project.name}
              </h3>
              <ArrowUpRight
                size={18}
                className="mt-1 shrink-0 text-muted transition group-hover:text-ink"
                aria-hidden
              />
            </div>
            <p className="mt-3 text-sm font-medium leading-relaxed text-muted">
              {project.outcome}
            </p>
          </a>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-line p-6 sm:p-8">
        <p className="text-base font-bold text-ink">Web3 builds</p>
        <p className="mt-1 text-sm font-medium text-muted">
          Earlier protocol and product work.
        </p>
        <ul className="mt-6 divide-y divide-line border-t border-line">
          {web3Builds.map((project) => (
            <li key={project.name}>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <span className="font-bold text-ink group-hover:text-accent">
                  {project.name}
                </span>
                <span className="flex items-center gap-2 text-sm font-medium text-muted">
                  {project.outcome}
                  <ArrowUpRight size={14} className="shrink-0 opacity-60" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
