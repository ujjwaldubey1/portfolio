export type SkillCategory =
  | "Blockchain"
  | "Languages"
  | "Frontend"
  | "AI/ML"
  | "Tools";

export type SkillNode = {
  id: string;
  label: string;
  category: SkillCategory;
  proficiency: number;
  related: string[];
  x: number;
  y: number;
};

export const categoryColors: Record<SkillCategory, string> = {
  Blockchain: "#e05c2a",
  Languages: "#f5c97a",
  Frontend: "#ff8f5a",
  "AI/ML": "#8b7ec8",
  Tools: "#6a9e7a",
};

export const categoryLabels: SkillCategory[] = [
  "Blockchain",
  "Languages",
  "Frontend",
  "AI/ML",
  "Tools",
];

export const skillNodes: SkillNode[] = [
  {
    id: "solana",
    label: "Solana",
    category: "Blockchain",
    proficiency: 85,
    related: ["rust", "anchor"],
    x: 50,
    y: 25,
  },
  {
    id: "rust",
    label: "Rust",
    category: "Languages",
    proficiency: 80,
    related: ["solana", "anchor"],
    x: 72,
    y: 38,
  },
  {
    id: "ethereum",
    label: "Ethereum",
    category: "Blockchain",
    proficiency: 75,
    related: ["solidity", "web3js"],
    x: 28,
    y: 35,
  },
  {
    id: "solidity",
    label: "Solidity",
    category: "Blockchain",
    proficiency: 72,
    related: ["ethereum", "web3js"],
    x: 18,
    y: 55,
  },
  {
    id: "anchor",
    label: "Anchor",
    category: "Blockchain",
    proficiency: 78,
    related: ["solana", "rust"],
    x: 62,
    y: 18,
  },
  {
    id: "web3js",
    label: "Web3.js",
    category: "Blockchain",
    proficiency: 70,
    related: ["ethereum", "react"],
    x: 35,
    y: 58,
  },
  {
    id: "react",
    label: "React",
    category: "Frontend",
    proficiency: 88,
    related: ["nodejs", "gsap", "web3js"],
    x: 45,
    y: 72,
  },
  {
    id: "nodejs",
    label: "Node.js",
    category: "Frontend",
    proficiency: 82,
    related: ["react", "typescript"],
    x: 65,
    y: 65,
  },
  {
    id: "typescript",
    label: "TypeScript",
    category: "Languages",
    proficiency: 85,
    related: ["react", "nodejs"],
    x: 78,
    y: 55,
  },
  {
    id: "python",
    label: "Python",
    category: "Languages",
    proficiency: 80,
    related: ["tensorflow"],
    x: 22,
    y: 78,
  },
  {
    id: "tensorflow",
    label: "TensorFlow",
    category: "AI/ML",
    proficiency: 68,
    related: ["python"],
    x: 12,
    y: 42,
  },
  {
    id: "gsap",
    label: "GSAP",
    category: "Frontend",
    proficiency: 75,
    related: ["react"],
    x: 55,
    y: 48,
  },
  {
    id: "docker",
    label: "Docker",
    category: "Tools",
    proficiency: 70,
    related: ["git"],
    x: 85,
    y: 42,
  },
  {
    id: "git",
    label: "Git",
    category: "Tools",
    proficiency: 88,
    related: ["docker"],
    x: 88,
    y: 72,
  },
];
