"use client";

import { Bot, TrendingUp, Users } from "lucide-react";

export function WhatIDo() {
  const areas = [
    {
      icon: Bot,
      title: "AI Automation",
      description: "Build end-to-end AI workflow systems: lead generation pipelines, multi-channel outreach sequences, LLM-powered agents, and custom integrations with n8n, Make, Zapier, and Python/JS APIs.",
    },
    {
      icon: TrendingUp,
      title: "GTM & Growth",
      description: "Design and run go-to-market systems: outbound prospecting, qualification frameworks, multi-touch sequences, CRM setup, and pipeline management. Drive revenue from first contact to close.",
    },
    {
      icon: Users,
      title: "Community & Partnerships",
      description: "Build communities from zero, run brand partnerships, manage events, and create warm-outreach networks. Lead of weareWeb3Mumbai (4,000+ members).",
    },
  ];

  return (
    <section id="what-i-do" className="py-20 md:py-32 px-6 md:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
          What I Do
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {areas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-indigo-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {area.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
