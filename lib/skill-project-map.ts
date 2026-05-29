import { projectCases } from "./projects-data";
import { skillNodes } from "./skills-data";

export function getProjectsForSkill(skillId: string) {
  return projectCases.filter((project) => project.skillIds.includes(skillId));
}

export function getSkillLabel(skillId: string): string {
  return skillNodes.find((node) => node.id === skillId)?.label ?? skillId;
}

export function highlightCaseFile(projectId: string) {
  const el = document.getElementById(`case-${projectId}`);
  if (!el) return;
  el.classList.add("case-highlight");
  window.setTimeout(() => el.classList.remove("case-highlight"), 2000);
}

export function scrollToCase(projectId: string) {
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => {
    document
      .getElementById(`case-${projectId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    highlightCaseFile(projectId);
  }, 400);
}
