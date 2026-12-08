"use client";

import { Mail, Linkedin, Github, Twitter, MessageSquare, FileDown } from "lucide-react";

export function Contact() {
  const links = [
    {
      icon: Mail,
      label: "Email",
      href: "mailto:ujjwal07dubey@gmail.com",
      display: "ujjwal07dubey@gmail.com",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/ujjwal-dubey-667909255",
      display: "linkedin.com/in/ujjwal-dubey-667909255",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/ujjwaldubey1",
      display: "github.com/ujjwaldubey1",
    },
    {
      icon: Twitter,
      label: "X (Twitter)",
      href: "https://x.com/ujjwal07dubey",
      display: "x.com/ujjwal07dubey",
    },
    {
      icon: MessageSquare,
      label: "Discord",
      href: "#",
      display: "ujjwal_43859",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Get in Touch
        </h2>
        <p className="text-xl text-gray-600 mb-12">
          Building AI automation and GTM systems. Open to opportunities in AI automation, 
          applied AI, solutions engineering, and growth roles.
        </p>

        <div className="space-y-4 mb-12">
          {links.map((link, idx) => {
            const Icon = link.icon;
            return (
              <a
                key={idx}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center justify-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-indigo-300 hover:bg-gray-50 transition-all group"
              >
                <Icon className="text-gray-600 group-hover:text-indigo-600 transition-colors" size={20} />
                <span className="text-gray-700 group-hover:text-gray-900">{link.display}</span>
              </a>
            );
          })}
        </div>

        <a
          href="/Ujjwal_Dubey.pdf"
          download
          className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-lg"
        >
          <FileDown size={20} />
          Download Full Resume
        </a>

        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            © 2026 Ujjwal Dubey. Built with Next.js and TypeScript.
          </p>
        </div>
      </div>
    </section>
  );
}
