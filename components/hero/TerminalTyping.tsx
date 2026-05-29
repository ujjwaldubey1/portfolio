"use client";

import { useEffect, useState } from "react";

const lines = [
  "> Ujjwal Dubey",
  "> Jr. Blockchain Developer",
  "> Solana. Rust. Web3.",
];

export function TerminalTyping() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = lines[lineIndex];
    const speed = deleting ? 30 : 55;

    const timeout = window.setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setCharIndex((prev) => prev + 1);
        return;
      }
      if (!deleting && charIndex === current.length) {
        setDeleting(true);
        return;
      }
      if (deleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
        return;
      }
      setDeleting(false);
      setLineIndex((prev) => (prev + 1) % lines.length);
    }, deleting && charIndex === current.length ? 900 : speed);

    return () => window.clearTimeout(timeout);
  }, [lineIndex, charIndex, deleting]);

  return (
    <div className="rounded-lg border border-[#e05c2a]/40 bg-black/40 p-4 font-mono text-sm text-[#f0ede8] shadow-glow md:text-base">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e05c2a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#f5c97a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5a5a5a]" />
      </div>
      <p className="cursor-blink min-h-6">{lines[lineIndex].slice(0, charIndex)}</p>
    </div>
  );
}
