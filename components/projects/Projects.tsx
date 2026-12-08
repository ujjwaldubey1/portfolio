"use client";

import { ExternalLink } from "lucide-react";

export function Projects() {
  const featured = [
    {
      title: "mumbaiblockchainmonth.com",
      description: "A comprehensive guide to Mumbai Blockchain Month: side events, places to visit, how to get there, and what to do.",
      link: "https://mumbaiblockchainmonth.com",
    },
    {
      title: "Web5 Audit",
      description: "AI-powered smart contract security scanner. Led client acquisition and business development.",
      link: "https://audit.web5.nexus",
    },
    {
      title: "Net Zero Agents",
      description: "AI agents platform for organizations working toward net-zero carbon goals.",
    },
  ];

  const web3Projects = [
    {
      title: "MSV Protocol",
      description: "Multi-signature vault protocol for secure asset management",
    },
    {
      title: "Token Streaming Yield",
      description: "Automated yield distribution system with streaming payments",
    },
    {
      title: "Omisa",
      description: "Decentralized marketplace infrastructure",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 px-6 md:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">
          Projects
        </h2>

        <div className="space-y-12">
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-700 flex-shrink-0"
                      aria-label={`Visit ${project.title}`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Web3 Builds
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {web3Projects.map((project, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-lg border border-gray-200"
                >
                  <h4 className="font-medium text-gray-900 mb-2">
                    {project.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
