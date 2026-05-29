export type ProjectCase = {
  id: string;
  code: string;
  name: string;
  tagline: string;
  about: string;
  whyNeeded: string;
  url: string;
  stack: string[];
  skillIds: string[];
};

export const projectCases: ProjectCase[] = [
  {
    id: "msv",
    code: "CASE_001",
    name: "MSV Protocol",
    tagline: "DeFi protocol design & Figma system for MSV ecosystem.",
    about:
      "MSV Protocol is a design and development initiative for a DeFi ecosystem — covering protocol UX flows, component systems, and stakeholder-facing interfaces. The work translates complex on-chain mechanics into navigable product surfaces that teams can ship against.",
    whyNeeded:
      "DeFi products fail when users cannot understand risk, flows, or state changes. A unified design system reduces ambiguity between design and engineering and keeps the protocol experience consistent as features scale.",
    url: "https://msvprotocol.com/figma-design",
    stack: ["Figma", "Web3", "DeFi"],
    skillIds: ["react", "web3js"],
  },
  {
    id: "netzero",
    code: "CASE_002",
    name: "Net Zero Agents",
    tagline: "AI agents platform driving net-zero sustainability goals.",
    about:
      "Net Zero Agents is an AI-powered platform that orchestrates sustainability workflows — aggregating data, recommending actions, and automating net-zero reporting paths. Built as a modern web app with agent-style task execution for climate and ESG use cases.",
    whyNeeded:
      "Manual carbon accounting and sustainability reporting are slow, error-prone, and hard to scale. Agent-driven automation lets organizations respond to emissions data faster and with fewer operational bottlenecks.",
    url: "https://net-zero-agents.vercel.app",
    stack: ["Next.js", "AI", "Vercel"],
    skillIds: ["react", "nodejs", "typescript", "python", "tensorflow"],
  },
  {
    id: "token-stream",
    code: "CASE_003",
    name: "Token Streaming Yield",
    tagline: "On-chain token streaming & yield mechanics on Solana.",
    about:
      "Token Streaming Yield implements programmable payment streams and yield logic on Solana — enabling continuous token distribution instead of one-off transfers. Smart contracts handle stream creation, release schedules, and yield accrual in a trustless environment.",
    whyNeeded:
      "Lump-sum payouts are rigid for payroll, vesting, subscriptions, and DAO treasuries. Streaming unlocks predictable, auditable cash flows on-chain without intermediaries holding funds.",
    url: "https://token-streaming-yield.vercel.app",
    stack: ["Solana", "Rust", "Web3"],
    skillIds: ["solana", "rust", "anchor"],
  },
  {
    id: "web5-audit",
    code: "CASE_004",
    name: "Web5 Audit",
    tagline: "Security audit tooling for decentralized Web5 applications.",
    about:
      "Web5 Audit is a security-focused surface for reviewing decentralized applications in the Web5 stack — surfacing contract risks, configuration issues, and common exploit patterns before deployment. It supports auditors and builders with structured findings and reproducible checks.",
    whyNeeded:
      "Smart contract bugs are irreversible once exploited on mainnet. Pre-deployment audit tooling reduces attack surface and gives teams confidence to ship without learning from costly incidents.",
    url: "https://audit.web5.nexus",
    stack: ["Security", "Web3", "Audit"],
    skillIds: ["ethereum", "solidity", "web3js"],
  },
  {
    id: "omisa",
    code: "CASE_005",
    name: "Omisa",
    tagline: "Full-stack Web3 product — design to deployment.",
    about:
      "Omisa is an end-to-end Web3 product spanning frontend, backend APIs, and wallet-connected flows. It demonstrates a cohesive full-stack delivery — from UI and state management to server logic and on-chain integration.",
    whyNeeded:
      "Fragmented tooling between frontend, backend, and chain layers slows product iteration. A unified stack lets one team own the full user journey and ship features without handoff friction.",
    url: "https://omisa.vercel.app",
    stack: ["React", "Node.js", "Web3"],
    skillIds: ["react", "nodejs", "typescript", "web3js"],
  },
];
