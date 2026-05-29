export type JourneyStepData = {
  id: string;
  era: string;
  title: string;
  text: string;
  visual: "circuit" | "seo" | "chain" | "solana";
};

export const journeySteps: JourneyStepData[] = [
  {
    id: "foundation",
    era: "2022–2023",
    title: "The Foundation",
    text: "Started as a Full-Stack Developer. Learned to build things from scratch — React, Node, databases. This is where the obsession began.",
    visual: "circuit",
  },
  {
    id: "detour",
    era: "2023",
    title: "The Detour",
    text: "Brief stop as an SEO Intern. Learned how the world finds things. Useful. But not enough.",
    visual: "seo",
  },
  {
    id: "pivot",
    era: "2024",
    title: "The Pivot",
    text: "Discovered Web3. Smart contracts, decentralization, trustless systems. This was it. Junior Blockchain Developer.",
    visual: "chain",
  },
  {
    id: "present",
    era: "2025–2026",
    title: "The Present",
    text: "Graduated B.Tech in AI/ML Engineering. Building on Solana with Rust. The chain doesn't stop.",
    visual: "solana",
  },
];
