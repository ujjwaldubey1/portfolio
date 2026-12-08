"use client";

export function Experience() {
  const experiences = [
    {
      title: "Co-founder",
      company: "NxFlowAI",
      period: "Mar 2026 – Present",
      location: "Mumbai, India",
      website: "nxflowai.com",
      points: [
        "AI automation agency building custom AI workflow systems (audit sprint → custom build → monitoring)",
        "Independently acquired B2B clients and drove revenue",
        "Built end-to-end AI outreach systems with 20% email and 30-40% LinkedIn response rates",
      ],
    },
    {
      title: "Blockchain Developer & GTM Strategist",
      company: "Block Intelligence",
      period: "Jun 2025 – Present",
      points: [
        "Find clients for Web5 Audit (audit.web5.nexus), an AI smart contract scanner",
        "Manage user data for the audit application in Appwrite database",
        "Bridge clients and developers; delivered under tight deadlines, including a demo for a Qatar government project",
      ],
    },
    {
      title: "Lead",
      company: "weareWeb3Mumbai",
      period: "2024 – Present",
      points: [
        "Lead a Web3 builder community of 4,000+ members",
        "Run outreach to brands for collaborations and event partnerships",
        "Manage community events and X account",
      ],
    },
    {
      title: "Full-Stack Developer",
      company: "Mpower Energia",
      period: "Aug 2024 – Jan 2025",
      points: [
        "Built dashboards serving 50+ industrial clients",
        "Reduced average page-load time by 40% through optimization",
      ],
    },
    {
      title: "SEO Intern",
      company: "DigiMediaToday",
      period: "Jan 2025 – May 2025",
      points: [
        "Improved search visibility and organic reach through SEO and content optimization",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 md:py-32 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">
          Experience
        </h2>
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="border-l-2 border-indigo-200 pl-6">
              <div className="mb-3">
                <h3 className="text-xl font-semibold text-gray-900">
                  {exp.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-gray-600 mt-1">
                  <span className="font-medium">{exp.company}</span>
                  {exp.website && (
                    <>
                      <span>•</span>
                      <a
                        href={`https://${exp.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline"
                      >
                        {exp.website}
                      </a>
                    </>
                  )}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {exp.period}
                  {exp.location && ` • ${exp.location}`}
                </div>
              </div>
              <ul className="space-y-2">
                {exp.points.map((point, i) => (
                  <li key={i} className="text-gray-700 leading-relaxed flex gap-2">
                    <span className="text-indigo-600 mt-1.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
