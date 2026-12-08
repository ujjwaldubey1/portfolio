"use client";

export function Skills() {
  const skillGroups = [
    {
      category: "AI & Automation",
      skills: [
        "LLM agents",
        "Prompt engineering",
        "MCP",
        "n8n / Make / Zapier",
        "Python / JS API integrations",
        "Cursor / Claude Code",
      ],
    },
    {
      category: "GTM & Growth",
      skills: [
        "Outbound systems",
        "Lead generation",
        "Multi-channel sequences",
        "CRM",
        "Community building",
        "Partnerships",
        "SEO",
      ],
    },
    {
      category: "Development",
      skills: [
        "Python",
        "JavaScript",
        "React",
        "Node.js",
        "Solana / Rust",
        "Smart contracts",
        "Appwrite",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">
          Skills
        </h2>
        <div className="space-y-10">
          {skillGroups.map((group, idx) => (
            <div key={idx}>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium border border-indigo-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
