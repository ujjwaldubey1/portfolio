"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { getProjectsForSkill, scrollToCase } from "@/lib/skill-project-map";
import {
  categoryColors,
  skillNodes,
  type SkillNode,
} from "@/lib/skills-data";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SkillsBackground } from "./SkillsBackground";

function nodeDelay(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash += id.charCodeAt(i);
  return (hash % 10) * 0.15;
}

function isEdgeActive(
  nodeA: SkillNode,
  nodeB: SkillNode,
  activeId: string | null
) {
  if (!activeId) return false;
  return nodeA.id === activeId || nodeB.id === activeId;
}

export function SkillGraph() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const selected = useMemo(
    () => skillNodes.find((node) => node.id === activeNode) ?? null,
    [activeNode]
  );

  const linkedProjects = useMemo(
    () => (selected ? getProjectsForSkill(selected.id) : []),
    [selected]
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30 p-4 md:p-6">
        <SkillsBackground />
        <svg viewBox="0 0 100 100" className="relative z-10 h-[420px] w-full">
          {skillNodes.flatMap((node) =>
            node.related
              .filter((id) => id > node.id)
              .map((id) => {
                const target = skillNodes.find((n) => n.id === id);
                if (!target) return null;
                const active = isEdgeActive(node, target, activeNode);
                const strokeColor = active
                  ? categoryColors[node.category]
                  : "#5a5a5a";
                return (
                  <line
                    key={`${node.id}-${id}`}
                    x1={node.x}
                    y1={node.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={strokeColor}
                    strokeOpacity={active ? 0.75 : 0.3}
                    strokeWidth={active ? 0.5 : 0.35}
                    strokeDasharray={active && !reducedMotion ? "2 2" : undefined}
                    className={active && !reducedMotion ? "skills-edge-flow" : ""}
                  />
                );
              })
          )}

          {skillNodes.map((node) => {
            const isActive = activeNode === node.id;
            const color = categoryColors[node.category];
            const delay = nodeDelay(node.id);

            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 3.2 : 2.4}
                  fill={color}
                  stroke={isActive ? "#f5c97a" : color}
                  strokeWidth={isActive ? 0.4 : 0.2}
                  className="cursor-pointer outline-none"
                  style={{
                    filter: isActive
                      ? `drop-shadow(0 0 6px ${color})`
                      : `drop-shadow(0 0 2px ${color}88)`,
                  }}
                  animate={
                    reducedMotion
                      ? {}
                      : {
                          scale: [1, 1.12, 1],
                          opacity: [0.85, 1, 0.85],
                        }
                  }
                  transition={
                    reducedMotion
                      ? {}
                      : {
                          duration: 2.8 + delay,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay,
                        }
                  }
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  onFocus={() => setActiveNode(node.id)}
                  onBlur={() => setActiveNode(null)}
                  tabIndex={0}
                />
                <text
                  x={node.x + 2.6}
                  y={node.y + 0.8}
                  fill="#f0ede8"
                  fontSize="2.2"
                  fontFamily="var(--font-jetbrains-mono)"
                  opacity={isActive || !activeNode ? 1 : 0.55}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <motion.aside
        layout
        className="rounded-xl border border-[#e05c2a]/30 bg-black/40 p-5 font-mono"
      >
        {selected ? (
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#f5c97a]">
              {selected.category}
            </p>
            <h4 className="text-2xl text-[#f0ede8]">{selected.label}</h4>
            <div>
              <p className="mb-2 text-xs uppercase text-[#f0ede8]/70">
                Proficiency
              </p>
              <div className="h-2 w-full rounded bg-[#1e1e1e]">
                <div
                  className="h-full rounded transition-all"
                  style={{
                    width: `${selected.proficiency}%`,
                    backgroundColor: categoryColors[selected.category],
                  }}
                />
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase text-[#f0ede8]/70">
                Related
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.related.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[#5a5a5a] px-2 py-1 text-xs text-[#f0ede8]/80"
                  >
                    {skillNodes.find((n) => n.id === tag)?.label ?? tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase text-[#f0ede8]/70">
                Used in projects
              </p>
              {linkedProjects.length > 0 ? (
                <ul className="space-y-2">
                  {linkedProjects.map((project) => (
                    <li key={project.id}>
                      <button
                        type="button"
                        onClick={() => scrollToCase(project.id)}
                        className="w-full rounded border border-[#e05c2a]/40 px-2 py-2 text-left text-xs text-[#f0ede8]/90 transition hover:border-[#f5c97a] hover:text-[#f5c97a]"
                      >
                        <span className="text-[#f5c97a]">{project.code}</span>
                        <span className="ml-2">{project.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[#f0ede8]/60">
                  No mapped case files for this skill yet.
                </p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#f0ede8]/70">
            Hover or focus a node to inspect the skill link map and linked case
            files.
          </p>
        )}
      </motion.aside>
    </div>
  );
}
