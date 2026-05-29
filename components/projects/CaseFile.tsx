"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { ProjectCase } from "@/lib/projects-data";
import { getSkillLabel } from "@/lib/skill-project-map";

type Props = { project: ProjectCase };

export function CaseFile({ project }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      id={`case-${project.id}`}
      layout
      className="rounded-xl border border-[#5a5a5a]/50 bg-black/35 transition-colors duration-500"
      transition={{ duration: 0.35 }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full p-5 text-left"
        aria-expanded={open}
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c97a]">
          {project.code}
        </p>
        <h3 className="mt-2 text-2xl text-[#f0ede8]">{project.name}</h3>
        <p className="mt-2 text-[#f0ede8]/70">{project.tagline}</p>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden border-t border-white/10"
          >
            <div className="space-y-5 p-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e05c2a]">
                  ▸ About
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#f0ede8]/80">
                  {project.about}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e05c2a]">
                  ▸ Why it&apos;s needed
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#f0ede8]/80">
                  {project.whyNeeded}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e05c2a]">
                  ▸ Tech stack
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#e05c2a]/50 px-2 py-1 font-mono text-xs text-[#f0ede8]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e05c2a]">
                  ▸ Skills deployed
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.skillIds.map((skillId) => (
                    <span
                      key={skillId}
                      className="rounded border border-[#5a5a5a] px-2 py-1 font-mono text-xs text-[#f5c97a]"
                    >
                      {getSkillLabel(skillId)}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm text-[#e05c2a] hover:text-[#f5c97a]"
              >
                Open case <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
