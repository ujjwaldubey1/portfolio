export const site = {
  name: "Ujjwal Dubey",
  firstName: "Ujjwal",
  location: "Mumbai, India",
  greeting: "👋 Hi! my name is Ujjwal Dubey & I am a",
  roleTitle: "AI Automation Builder",
  tagline:
    "I build AI automation systems and the go-to-market engines that use them.",
  ctaMicrocopy: "Based in Mumbai, India. Resume ready to download — no forms, just email.",
  email: "ujjwal07dubey@gmail.com",
  resumePath: "/Ujjwal_Dubey.pdf",
  heroImage: "/hero-illustration.jpg",
  places: ["NxFlowAI", "Block Intelligence", "weareWeb3Mumbai"],
  links: {
    email: "mailto:ujjwal07dubey@gmail.com",
    linkedin: "https://www.linkedin.com/in/ujjwal-dubey-667909255",
    github: "https://github.com/ujjwaldubey1",
    x: "https://x.com/ujjwal07dubey",
    discord: "ujjwal_43859",
  },
} as const;

export const results = [
  { label: "Email response rate", value: "20%" },
  { label: "Email meeting rate", value: "15%" },
  { label: "LinkedIn response rate", value: "30–40%" },
  { label: "LinkedIn meeting rate", value: "20–25%" },
  { label: "Image-based campaign response", value: "~40%" },
] as const;

export const caseStudy = {
  title: "AI outreach system at NxFlowAI",
  problem:
    "Outbound teams were spending hours hunting leads and sending one-off messages that rarely converted into conversations.",
  system:
    "An AI-led pipeline finds leads on Google and Google Maps, collects emails and phone numbers, sends a personalised first email, then runs a 5-day multi-channel sequence across LinkedIn and email.",
  results: [
    "Hundreds of emails and LinkedIn messages sent through the system",
    "Image-based campaign with custom visuals and a tailored message reached ~40% response",
  ],
  flow: [
    { day: "Day 0", title: "Discover & enrich", detail: "Find leads on Google / Maps, collect emails and phones" },
    { day: "Day 0", title: "First email", detail: "Personalised opening message" },
    { day: "Day 1–2", title: "LinkedIn connect", detail: "Connection request with context" },
    { day: "Day 3", title: "Follow-up email", detail: "Second touch with new angle" },
    { day: "Day 4–5", title: "More touchpoints", detail: "Continue multi-channel sequence through day 5" },
  ],
} as const;

export const whatIDo = [
  {
    title: "AI automation",
    body: "Design and ship LLM agents, workflow automations, and API integrations that remove repetitive GTM and ops work.",
  },
  {
    title: "GTM & growth",
    body: "Build outbound systems, lead generation pipelines, and multi-channel sequences that turn outreach into meetings.",
  },
  {
    title: "Community & partnerships",
    body: "Grow communities, run brand outreach, and set up collaborations and event partnerships that expand distribution.",
  },
] as const;

export const experience = [
  {
    role: "Co-founder",
    org: "NxFlowAI",
    orgUrl: "https://nxflowai.com",
    period: "Present",
    points: [
      "Mumbai AI automation agency building custom AI workflow systems — audit sprint, then custom build, then monitoring.",
      "Independently acquired B2B clients and drove revenue.",
    ],
  },
  {
    role: "Blockchain Developer & GTM Strategist",
    org: "Block Intelligence",
    orgUrl: undefined,
    period: "Jun 2025–present",
    points: [
      "Client acquisition for Web5 Audit (audit.web5.nexus), an AI smart contract scanner.",
      "Manage user data for the audit app in an Appwrite database.",
      "Bridge between clients and developers.",
      "Delivered under tight deadlines, including a demo for a Qatar government project.",
    ],
  },
  {
    role: "Lead",
    org: "weareWeb3Mumbai",
    orgUrl: undefined,
    period: "Ongoing",
    points: [
      "Web3 builder community of 4,000+ members.",
      "Brand outreach for collaborations and event partnerships, community events, and ran the X account.",
    ],
  },
  {
    role: "Earlier roles",
    org: "Full-Stack & SEO",
    orgUrl: undefined,
    period: "Earlier",
    points: [
      "Full-Stack Developer building with React, Node, and databases.",
      "Brief SEO internship.",
    ],
  },
] as const;

export const featuredProjects = [
  {
    name: "Mumbai Blockchain Month",
    outcome:
      "Guide to Mumbai Blockchain Month: side events, places to visit, and how to get there.",
    url: "https://mumbaiblockchainmonth.com",
  },
  {
    name: "Web5 Audit",
    outcome:
      "AI smart contract scanner helping teams catch risks before deployment.",
    url: "https://audit.web5.nexus",
  },
  {
    name: "Net Zero Agents",
    outcome: "AI agents platform driving net-zero sustainability goals.",
    url: "https://net-zero-agents.vercel.app",
  },
] as const;

export const web3Builds = [
  {
    name: "MSV Protocol",
    outcome: "DeFi protocol design & Figma system for the MSV ecosystem.",
    url: "https://msvprotocol.com/figma-design",
  },
  {
    name: "Token Streaming Yield",
    outcome: "On-chain token streaming & yield mechanics on Solana.",
    url: "https://token-streaming-yield.vercel.app",
  },
  {
    name: "Omisa",
    outcome: "Full-stack Web3 product — design to deployment.",
    url: "https://omisa.vercel.app",
  },
] as const;

export const skillGroups = [
  {
    title: "AI & automation",
    tags: [
      "LLM agents",
      "Prompt engineering",
      "MCP",
      "n8n / Make / Zapier",
      "Python / JS API integrations",
      "Cursor / Claude Code",
    ],
  },
  {
    title: "GTM & growth",
    tags: [
      "Outbound systems",
      "Lead generation",
      "Multi-channel sequences",
      "CRM",
      "Community building",
      "Partnerships",
      "SEO basics",
    ],
  },
  {
    title: "Dev",
    tags: [
      "Python",
      "JavaScript",
      "React",
      "Node",
      "Solana / Rust",
      "Smart contracts",
      "Appwrite",
    ],
  },
] as const;

export const education = {
  degree: "B.E. in AI & ML",
  school: "Universal College of Engineering",
  period: "2022–2026",
} as const;

export const navItems = [
  { id: "top", label: "Home" },
  { id: "projects", label: "My Works" },
  { id: "case-study", label: "Case Studies" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
