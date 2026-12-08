"use client";

import { Mail, Linkedin, FileDown } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 md:px-12 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl w-full text-center space-y-8 py-20">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900">
            Ujjwal Dubey
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            I build AI automation systems and the go-to-market engines that use them.
          </p>
          <p className="text-base text-gray-500">
            Mumbai, India
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center pt-6">
          <a
            href="/Ujjwal_Dubey.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            <FileDown size={18} />
            Download Resume
          </a>
          <a
            href="mailto:ujjwal07dubey@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            <Mail size={18} />
            Email Me
          </a>
          <a
            href="https://linkedin.com/in/ujjwal-dubey-667909255"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
